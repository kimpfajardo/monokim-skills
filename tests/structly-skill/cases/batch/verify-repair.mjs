// Optional integration check using the pinned extension's collector and dev dependencies.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const [extension, patched] = process.argv.slice(2);
if (!extension || !patched) throw new Error('Pass the pinned Structly checkout and a repaired copy of batch/website.');
const upstream = pathToFileURL(resolve(extension) + '/');
const { JSDOM } = createRequire(new URL('package.json', upstream))('jsdom');
const { collectFormControls } = await import(new URL('src/content/collectors/forms.ts', upstream));
const { ALL_RULES } = await import(new URL('src/core/rules/index.ts', upstream));
const { scoreAudit } = await import(new URL('src/core/scoring/score.ts', upstream));
const { exportJson } = await import(new URL('src/core/export/json.ts', upstream));
const { buildFixPrompt } = await import(new URL('src/core/export/prompt.ts', upstream));
const reader = fileURLToPath(new URL('../../../../plugins/structly-skill/skills/structly-skill/scripts/report.mjs', import.meta.url));
const read = url => JSON.parse(readFileSync(url, 'utf8'));
const prompts = read(new URL('copy-ai-fix-prompts.json', import.meta.url));
const original = await import('./website/routes.mjs');
const fixed = await import(pathToFileURL(resolve(patched, 'routes.mjs')));
const run = (...args) => JSON.parse(execFileSync('node', [reader, ...args]));

function capture(html, report, capturedAt) {
  const { window } = new JSDOM(html);
  // jsdom has no layout. All three sample inputs are visible.
  window.Element.prototype.getBoundingClientRect = () => ({ width: 110, height: 24 });
  globalThis.document = window.document;
  globalThis.getComputedStyle = window.getComputedStyle.bind(window);
  const snapshot = read(new URL('src/__fixtures__/snapshots/baseline.json', upstream));
  try {
    snapshot.formControls = collectFormControls();
    assert.equal(snapshot.formControls.length, 1);
    const name = new URL(report.pageUrl).pathname === '/receipts' ? 'receipt' : 'tracking';
    assert.ok(window.document.querySelector(`input[name="${name}"]`));
    if (name === 'tracking' && capturedAt !== report.auditedAt) {
      assert.equal(snapshot.formControls[0].accessibleName, 'Tracking number');
    }
  } finally {
    window.close();
  }
  snapshot.url = snapshot.meta.canonical = report.pageUrl;
  snapshot.meta.title = report.pageTitle;
  snapshot.pageType = report.pageType;
  snapshot.capturedAt = capturedAt;
  return scoreAudit(snapshot, ALL_RULES.map(rule => rule(snapshot)).filter(Boolean));
}

const scratch = mkdtempSync(join(tmpdir(), 'structly forms '));
try {
  const after = [];
  for (const page of ['incoming', 'outgoing', 'receipts']) {
    const before = fileURLToPath(new URL(`reports/${page}.json`, import.meta.url));
    const report = read(before);
    const route = '/' + page;
    assert.deepEqual(capture(original.render(route), report, report.auditedAt), report);
    assert.equal(buildFixPrompt(report), prompts[page]);
    const current = capture(fixed.render(route), report, '2026-10-11T10:00:00.000Z');
    const path = join(scratch, page + '.json');
    writeFileSync(path, exportJson(current));
    after.push(path);
    const delta = run('compare', before, path).findings.find(item => item.id === 'a11y.unlabeled-controls');
    assert.equal(delta.change, page === 'receipts' ? 'still reported' : 'no longer reported');
  }
  const { rules } = run('sweep', ...after);
  assert.deepEqual(rules.map(rule => rule.occurrences.map(item => item.pageUrl)), [['https://paper.example/receipts']]);
  console.log('Shared tracking fix cleared both shipment reports. Receipts still reports the unlabeled field.');
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
