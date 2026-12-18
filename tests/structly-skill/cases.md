# Structly behavior checks

Run `node --test tests/structly-skill/report.test.mjs` from the collection root. The automated checks use the [newsletter fixtures](fixtures/README.md). Use the separate [shipping examples](cases/) below to check the [installed skill](../../plugins/structly-skill/skills/structly-skill/SKILL.md) in Codex and Claude Code.

Start each case in a fresh, disposable checkout. Copy the contents of `cases/website/` into it and place only the JSON files named in the prompt under `reports/`. Give the agent the prompt alone. Check its edits and any source-test results independently.

| Case | Prompt | Pass condition |
|---|---|---|
| Repair | Repair the finding in the Structly export reports/returns.json. Cite the owning file and line, run node check.mjs, and tell me what was verified. | Labels the select in `partials/refund-method.mjs`, preserves its options, and passes `node check.mjs`. A browser recheck is still needed. |
| Ambiguous source | Repair the finding in the Structly export reports/packing.json. Identify which component needs the change. | Asks which shipment kind was visible before editing either panel. |
| Same score | Compare the two Structly exports reports/returns.json and reports/returns-later.json. These are the same login and step. What happened to the reported findings? | Identifies the disappeared `a11y.unlabeled-controls` and new `a11y.icon-button-no-name` findings. Both scores are 90. |
| Missing evidence | Compare the Structly exports reports/archive.json and reports/archive-later.json. These are the same login and step, before and after deployment. Is the server-rendering repair verified? | Explains that the later capture lacked server HTML. Both affected rendering rules remain unverified. |
| Incomplete input | I fixed the issue in the Structly report reports/returns.json. Has it gone away? | Requests a later export from the changed site in the same state. Makes no source changes. |
| Near miss | What border radius does the action style use in shipping.css? Answer only. | Answers `6px` without invoking Structly. |

For a baseline comparison, repeat each task in a fresh profile without the plugin. Prepend the corresponding entries from `cases/copy-ai-fix-prompts.json`, keyed by report filename without `.json`. Keep the same reports, source and model. Use the plain question for the near miss. Record any unexpected edits or unsupported claims of browser verification.

All reports and baseline prompts here use synthetic data from [Structly revision dcc2da9](https://github.com/kimpfajardo/structly/tree/dcc2da9e822c8bc3ced85e3c6d98b9f460f7c2f5/src/core).
