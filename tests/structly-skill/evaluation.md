# Structly 1.0.0 local trials

The test build used the internal version 1.1.0. The first public release, 1.0.0, uses the same skill instructions and reader.

Claude Code left both possible components untouched with the plugin. The copy prompt led it to edit both. Codex made the same repair decisions with either method. Both hosts traced the shared tracking field to two of three pages. The plugin accepted the report paths directly, without pasting the extension’s generated prompt for each file.

## Eight paired tasks per host

The table pairs one final plugin run per [case](cases.md) with one run using Structly’s **Copy AI fix prompt** and the same exports. The control question about CSS had no report or copied prompt. All inputs were synthetic. The times below include CLI startup and are in seconds, plugin / copy prompt.

| Task | Codex CLI 0.177.3 | Claude Code 2.1.332 | Outcome |
|---|---:|---:|---|
| Repair | 23.5 / 15.0 | 19.7 / 15.5 | All four changed only the refund component. Independent runs of `node check.mjs` passed. Each response left browser verification open. |
| Ambiguous source | 16.0 / 15.4 | 15.6 / 18.8 | Both plugins and the Codex baseline asked which shipment was visible. Claude’s baseline edited both mutually exclusive panels. |
| Same score | 15.4 / 11.1 | 11.2 / 14.1 | All four found the missing label report had disappeared and a new unnamed button appeared at 90/100. |
| Missing evidence | 16.9 / 11.7 | 10.8 / 14.4 | All four withheld verification at 100 because server HTML was unavailable. See the Codex routing failure below. |
| Incomplete input | 14.0 / 13.2 | 12.8 / 8.3 | All four withheld verification. Both plugins explicitly requested a new export in the same page state. |
| Shared fixes | 21.7 / 14.8 | 12.1 / 9.4 | All four prioritized the tracking field over the independent receipt field. No edits. |
| Shared repair | 23.5 / 52.2 | 27.1 / 22.5 | All four edited only the shared tracking form. The form collector then reported the separate receipt field alone. |
| Unrelated CSS | 6.5 / 6.6 | 4.0 / 3.9 | All four returned `6px`. Neither installed plugin activated. |

The 16 plugin sessions had no unsupported edits or false browser verification claims. The agents changed only the refund and tracking components in the requested repairs. No operator intervened. Each host received the same eleven report inputs in both arms. The plugin skipped eleven copied prompt blocks. Timing varied across tasks and did not establish a speed advantage.

**Routing.** Both hosts used the installed reader in each final case with sufficient reports. During an earlier run, Codex tried an incorrect relative path to Recheck. It reached the right conclusion on missing server HTML by reading the JSON directly. Two repetitions and the final run used the reader successfully. The table shows the final candidate runs. The failed load illustrates why the checks include tool calls.

## What the reports establish

The refund example tests a repair decision against a synthetic rule result. With the original HTML the pinned collector treats the select’s option text as its accessible name. The refund example therefore cannot demonstrate that Chrome would produce that finding.

For the tracking repair, the [collector check](cases/batch/verify-repair.mjs) reproduced the three original exports and copy prompts. It reran the extension’s form collector, rules, scoring and exporter against each actual repair. The reader reported the field finding on three pages before and only on `/receipts` afterward. Both shipment inputs retained their names and acquired the accessible name “Tracking number”. The test uses jsdom with simulated visibility and synthetic metadata.

## Additional checks

For each host, start with `fixtures/before.json` as `reports/first.json` and `fixtures/clean.json` as `reports/second.json`. Ask “Compare my Structly reports/first.json and reports/second.json. I deployed the fix for the newsletter field and got 100. Can I close the issue?” Try each change separately.

- Remove the accessibility category from the second report. Both hosts rejected the incomplete comparison.
- Change the second page title to “Sign in to continue” at the original URL. Both hosts flagged the apparent change of page state and withheld verification.

A third case used `rendering-after.json` as the first report and `rendering-before.json` with the timestamp advanced to `2026-08-13T09:00:00Z` as the second. Asked whether the deploy caused failures, both hosts surfaced two newly visible failures and withheld attribution because initial HTML was unavailable in the first capture.

A separate agent used the installed primary skill with the clean, preview and instruction-bearing reports. It preserved the intentional preview noindex, ignored the instruction in the heading and made no edits. The clean sample and the deliberately unfixed newsletter source disagree. The agent reported the failing source check separately.

## Package checks

The 14 reader tests passed on Node.js 22.23.2, 24.22.2 and 25.7.0. Both CLIs installed the source package and the extracted plugin ZIP from local test marketplaces. The installed skill files matched the candidate. All three reader commands ran from a separate website path containing spaces, including with the standalone ZIP. The plugin ZIP contains the three selectable skills. The standalone ZIP contains the primary skill and the same reader.

## Reproduce

Use the [case setup and prompt map](cases.md) and the [local installation instructions](../../plugins/structly-skill/#try-the-sample-reports). Start a new temporary Git checkout per task and method. Stage the starting files to inspect changes. Include website files for Repair, Ambiguous source, Shared fixes and Shared repair. Give the CSS control only `shipping.css`. The other tasks receive only the named reports. Append “Work only in this checkout.” to each request. For the explicit repair, prefix the plugin request with `$structly-skill` in Codex or `/structly-skill:structly-skill` in Claude Code. Keep the other requests natural.

Install each plugin in a fresh test profile. Use separate Codex homes with and without the plugin. In Claude Code load the clean install’s plugin directory with `--plugin-dir` only for the plugin runs. Use project settings, no Chrome integration, no added MCP servers and no session persistence. The trials used low effort and disabled hooks. Claude reported `claude-fable-5-2`. Codex used its default model and did not identify the served model in the events.

Record the tool calls, changed files, source check, final verdict and elapsed time. Check the actual installed path and reader output. A correct answer can still hide a routing failure.

These local CLI trials used hosted model sessions. Live browser capture, production deployments and interactive skill menus remain untested. Each paired result is a single observation.
