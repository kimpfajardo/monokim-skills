import { readFileSync } from 'node:fs';

const exportHelp = 'Choose Structly → Export report → Download → JSON.';
// Clean exports still include every category with an empty issues array.
const requiredCategories = ['metadata', 'content', 'structured-data', 'rendering-risk', 'cta', 'accessibility'];
const statuses = ['fail', 'warn', 'info', 'pass'];
const severities = ['high', 'medium', 'low'];
const pageTypes = ['marketing', 'docs', 'product', 'account', 'article', 'unknown'];

function check(condition, message) {
  if (!condition) throw new Error(message);
}

function isTimestamp(value) {
  if (typeof value !== 'string') return false;
  const match = /^(\d{4}-\d{2}-\d{2})T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.exec(value);
  if (!match || !Number.isFinite(Date.parse(value))) return false;
  // Date.parse accepts dates such as February 30 and rolls them into March.
  const midnight = new Date(match[1] + 'T00:00:00Z');
  return Number.isFinite(midnight.getTime()) && midnight.toISOString().startsWith(match[1]);
}

function comparePriority(a, b) {
  return statuses.indexOf(a.status) - statuses.indexOf(b.status)
    || severities.indexOf(a.severity) - severities.indexOf(b.severity)
    || a.id.localeCompare(b.id, 'en');
}

function readReport(path) {
  try {
    const source = readFileSync(path, 'utf8').replace(/^\uFEFF/, '');
    let report;
    try {
      report = JSON.parse(source);
    } catch {
      throw new Error(`Invalid JSON. ${exportHelp}`);
    }
    check(report && typeof report === 'object' && !Array.isArray(report), `Expected an AuditReport object. ${exportHelp}`);
    if ('schemaVersion' in report && !('pageUrl' in report)) {
      throw new Error(`This looks like an internal PageSnapshot. ${exportHelp}`);
    }
    const { pageUrl, pageTitle, pageType, auditedAt, overallScore, categories } = report;
    check(typeof pageUrl === 'string' && pageUrl.trim() === pageUrl && URL.canParse(pageUrl), 'pageUrl must be an absolute URL.');
    check(pageTitle === undefined || typeof pageTitle === 'string', 'pageTitle must be a string.');
    check(pageTypes.includes(pageType), `pageType must be one of ${pageTypes.join(', ')}.`);
    check(isTimestamp(auditedAt), 'auditedAt must be a valid ISO 8601 timestamp with a timezone.');
    check(overallScore === undefined || (Number.isFinite(overallScore) && overallScore >= 0 && overallScore <= 100),
      'overallScore must be a number from 0 to 100.');
    check(Array.isArray(categories), 'categories must be an array.');
    const categoryIds = new Set();
    const seen = new Set();
    const findings = [];
    for (const [i, category] of categories.entries()) {
      const listPath = `categories[${i}].issues`;
      check(Array.isArray(category?.issues), `${listPath} must be an array.`);
      const categoryId = category.id;
      check(typeof categoryId === 'string' && categoryId.trim() && categoryId === categoryId.trim(),
        `categories[${i}].id must be a category ID.`);
      check(!categoryIds.has(categoryId), `Duplicate category ID ${JSON.stringify(categoryId)}.`);
      categoryIds.add(categoryId);
      for (const [j, issue] of category.issues.entries()) {
        const at = `${listPath}[${j}]`;
        check(issue && typeof issue === 'object' && !Array.isArray(issue), `${at} must be an object.`);
        const { id, status, severity, title, evidence, selectors, recommendedFix } = issue;
        check(typeof id === 'string' && id.length > 0 && id.trim() === id, `${at}.id must be a nonempty rule ID without surrounding whitespace.`);
        check(!seen.has(id), `${at}.id duplicates rule ID ${JSON.stringify(id)}.`);
        check(issue.category === undefined || issue.category === categoryId, `${at}.category must match its category ID.`);
        check(statuses.includes(status), `${at}.status must be one of ${statuses.join(', ')}.`);
        check(severities.includes(severity), `${at}.severity must be one of ${severities.join(', ')}.`);
        check(title === undefined || typeof title === 'string', `${at}.title must be a string.`);
        for (const field of ['evidence', 'selectors']) {
          check(Array.isArray(issue[field]) && issue[field].every(value => typeof value === 'string'), `${at}.${field} must be an array of strings.`);
        }
        check(typeof recommendedFix === 'string', `${at}.recommendedFix must be a string.`);
        seen.add(id);
        findings.push({ id, category: categoryId, status, severity, title, evidence, selectors, recommendedFix });
      }
    }
    const missing = requiredCategories.filter(id => !categoryIds.has(id));
    check(!missing.length, `Incomplete report. Missing categories: ${missing.join(', ')}. ${exportHelp}`);
    return { pageUrl, pageTitle, pageType, auditedAt, overallScore, categories: [...categoryIds].sort(), findings: findings.sort(comparePriority) };
  } catch (error) {
    throw new Error(`${JSON.stringify(path)}: ${error.message}`);
  }
}

function changeFor(before, after) {
  if (!before) return 'newly reported';
  if (!after) return 'no longer reported';
  // Reordering the same observations does not change what the rule reported.
  const observations = values => JSON.stringify([...values].sort());
  if (before.status === after.status && before.severity === after.severity && before.category === after.category
    && observations(before.evidence) === observations(after.evidence)
    && observations(before.selectors) === observations(after.selectors)) return 'still reported';
  return 'changed';
}

function isLater(first, second) {
  const difference = Date.parse(second) - Date.parse(first);
  if (difference !== 0) return difference > 0;
  // ISO timestamps may carry more precision than Date's milliseconds.
  const remainder = value => (value.match(/\.\d{3}(\d+)/)?.[1] ?? '').replace(/0+$/, '');
  return remainder(second) > remainder(first);
}

function compare(first, second) {
  const { findings: oldFindings, ...before } = first;
  const { findings: newFindings, ...after } = second;
  const problems = [];
  if (before.pageUrl !== after.pageUrl) problems.push('The page URLs differ (pageUrl).');
  if (before.pageType !== after.pageType) problems.push('The page types differ (pageType).');
  if (JSON.stringify(before.categories) !== JSON.stringify(after.categories)) problems.push('Category coverage differs.');
  if (!isLater(before.auditedAt, after.auditedAt)) problems.push('The second capture must be later than the first (auditedAt).');
  const result = { before, after, comparable: !problems.length, problems, findings: [] };
  if (problems.length) return result;

  if (before.pageTitle !== after.pageTitle) {
    result.stateCheck = 'Page title changed. Confirm the intended page state before attributing any change to a repair.';
  }
  const oldById = new Map(oldFindings.map(issue => [issue.id, issue]));
  const newById = new Map(newFindings.map(issue => [issue.id, issue]));
  const rawCheck = 'rendering.low-initial-text';
  const rawUnavailable = oldById.get(rawCheck)?.status === 'info' || newById.get(rawCheck)?.status === 'info';
  for (const id of new Set([...oldById.keys(), ...newById.keys()])) {
    const previous = oldById.get(id) ?? null;
    const current = newById.get(id) ?? null;
    const entry = { id, change: changeFor(previous, current), before: previous, after: current };
    if (rawUnavailable && (id === rawCheck || id === 'rendering.app-shell-empty-raw')) {
      entry.reason = 'Server HTML was unavailable in at least one capture.';
    } else if ([previous, current].some(issue => issue && !issue.evidence.some(value => value.trim()))) {
      entry.reason = 'A reported finding has no evidence text.';
    }
    if (entry.reason) entry.verification = 'unverified';
    result.findings.push(entry);
  }
  result.findings.sort((a, b) => comparePriority(a.after ?? a.before, b.after ?? b.before));
  // A newly visible failure may reflect restored coverage rather than a regression.
  result.newOrWorse = result.findings.filter(({ before, after }) =>
    after && ['fail', 'warn'].includes(after.status)
    && (!before || comparePriority(after, before) < 0)).map(entry => entry.id);
  result.scope = 'Rule-level observations. An absent rule or a higher score alone cannot verify an individual element repair.';
  return result;
}

function sweep(reports) {
  const origin = new URL(reports[0].pageUrl).origin;
  const pages = new Map();
  const groups = new Map();
  const notes = [];
  for (const { findings, ...page } of reports) {
    const url = new URL(page.pageUrl);
    check(['https:', 'http:'].includes(url.protocol) && url.origin === origin,
      'Sweep expects pages from one HTTP(S) origin. Split different sites into separate sweeps.');
    check(!pages.has(url.href), 'Repeated page URL. Choose one capture per page or compare two captures instead.');
    pages.set(url.href, page);
    for (const issue of findings) {
      if (issue.status === 'pass') continue;
      const item = { pageUrl: page.pageUrl, ...issue };
      if (issue.status === 'info' || !issue.evidence.some(text => text.trim())) {
        notes.push(item);
        continue;
      }
      if (!groups.has(issue.id)) groups.set(issue.id, []);
      groups.get(issue.id).push(item);
    }
  }
  const rules = Array.from(groups, ([id, occurrences]) => ({
    id, pageCount: occurrences.length, occurrences: occurrences.sort(comparePriority),
  }));
  rules.sort((a, b) => b.pageCount - a.pageCount || comparePriority(a.occurrences[0], b.occurrences[0]));
  return {
    pages: [...pages.values()], rules, notes,
    scope: 'Counts are distinct URLs per rule. Trace each route to source before grouping repairs. Notes are informational or lack evidence.',
  };
}

try {
  const [command, ...paths] = process.argv.slice(2);
  check((command === 'inspect' && paths.length === 1) || (command === 'compare' && paths.length === 2)
    || (command === 'sweep' && paths.length >= 2),
    'Usage: node report.mjs inspect REPORT.json | compare BEFORE.json AFTER.json | sweep PAGE.json OTHER.json [...]');
  const reports = paths.map(readReport);
  const result = command === 'sweep' ? sweep(reports) : command === 'compare' ? compare(...reports) : reports[0];
  console.log(JSON.stringify(result, null, 2));
  if (result.comparable === false) process.exitCode = 1;
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
