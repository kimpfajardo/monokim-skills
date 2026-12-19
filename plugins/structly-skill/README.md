# <img src="skills/structly-skill/assets/icon.png" width="40" height="40" align="absmiddle" alt=""> Structly

Start with a Structly JSON export and your website checkout. Find the code responsible for a finding, ask for a fix, or compare audits after deployment.

> Our incoming shipments, outgoing shipments and receipts pages all report an unlabeled field. Which fix covers the most pages?

In the sample site, `tracking.mjs:3–4` renders the same field on both shipment pages. Associate its visible “Tracking number” label with the input first. The receipts page gets its field from `receipt.mjs:3–4` and needs a separate change. All three reports have the same rule ID and score.

## Choose a task

| Skill | Example request | Result |
|---|---|---|
| Structly | Repair the unlabeled field in `reports/incoming.json`. Which routes need a recheck? | Locates the owning component and tests the edit. If several variants fit, asks which was visible before editing. |
| Structly Sweep | Review `reports/incoming.json`, `reports/outgoing.json` and `reports/receipts.json`. Which fix covers the most pages? | Traces each route and groups only confirmed shared fixes. Leaves the checkout unchanged. |
| Structly Recheck | Compare `reports/before.json` and `reports/after.json`. Both scored 90. What changed? | Reports that the field finding disappeared and an unnamed icon button appeared. Flags missing evidence. |

## Install from GitHub

Use Node.js 22+ and a coding agent that can read local files and run Node.js. Run the commands for your client. Skip the first command if you already registered the marketplace.

**Codex**

```sh
codex plugin marketplace add kimpfajardo/monokim-skills
codex plugin add structly-skill@monokim-skills
```

**Claude Code**

```sh
claude plugin marketplace add kimpfajardo/monokim-skills
claude plugin install structly-skill@monokim-skills
```

The [plugin ZIP](https://github.com/kimpfajardo/monokim-skills/releases/download/structly-skill--v1.0.0/structly-skill-plugin.zip) contains all three skills and one shared reader. Keep the plugin together. For a client that loads only individual skill folders, use the [standalone ZIP](https://github.com/kimpfajardo/monokim-skills/releases/download/structly-skill--v1.0.0/structly-skill.zip) or copy the full `skills/structly-skill/` folder. That version exposes all three reader commands through one skill. Remove older standalone copies before enabling the plugin.

To remove the plugin, run `codex plugin remove structly-skill@monokim-skills` or `claude plugin uninstall structly-skill@monokim-skills`. Start a new session after installation.

## Use it in your website project

1. Audit the page using the [Structly Chrome extension](https://github.com/kimpfajardo/structly). Choose **Export report → Download → JSON**. Keep the original file for comparison.
2. Open the site checkout in your agent. Supply the file paths and a request from the table. In Codex, type `$` and select the skill. In Claude Code use `/structly-skill:structly-skill`, `/structly-skill:structly-sweep` or `/structly-skill:structly-recheck`.
3. For Sweep, use one capture per distinct URL from the same origin and revision. Reach counts only the URLs you supplied. Multiple URLs can refer to the same route.
4. After a repair, deploy the change to the site you are testing. Return to the same login, page and step. Choose **Recheck page**, download a new JSON file, then compare both reports. Include the deployed revision and any expected title change.

Recheck compares the URL, page type, capture order and category coverage. It flags a title change because the second audit might have reached a login screen. If server HTML became unavailable, rendering repairs stay **unverified** even at 100. A rule can cover several elements. A clean source test and an absent rule alone cannot prove which element changed in the browser.

## Permissions and data

The local reader uses only Node.js built-ins. It reads the files you name, prints JSON, makes no network calls and stores no reports. Your agent needs source access for attribution and write access for requested repairs. Hosted agents may send URLs, page text and other evidence to their provider. Share only the reports or excerpts you need.

## Try the sample reports

Run from the collection root. For a local install in a separate test profile, replace `kimpfajardo/monokim-skills` in the marketplace command above with `"$PWD"`. These commands read synthetic reports and leave website files unchanged.

```sh
reader=plugins/structly-skill/skills/structly-skill/scripts/report.mjs
cases=tests/structly-skill/cases
node "$reader" inspect "$cases/batch/reports/incoming.json"
node "$reader" sweep "$cases/batch/reports/incoming.json" "$cases/batch/reports/outgoing.json" "$cases/batch/reports/receipts.json"
node "$reader" compare "$cases/returns.json" "$cases/returns-later.json"
node --test tests/structly-skill/report.test.mjs
```

The reader groups rule evidence. The agent uses your source to identify the actual owners. For the shared-fix example, open `tests/structly-skill/cases/batch/website/` and provide the three reports from `../reports/`.
