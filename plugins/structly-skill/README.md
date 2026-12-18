# <img src="skills/structly-skill/assets/icon.png" width="40" height="40" align="absmiddle" alt=""> Structly

Use a Structly audit to find the website code behind a reported issue. Ask for a repair when you want an edit. Compare a second export to see which findings changed.

> Both checkout audits scored 90. Compare `reports/before.json` and `reports/after.json`. What changed?

In the [sample reports](../../tests/structly-skill/fixtures/), the unlabeled field finding disappears and an unnamed icon button appears. The total stays the same.

## Install

Use Node.js 22 or newer and a coding agent that can read local files and run Node.js. To install from a local checkout, run the commands for your client from the `monokim-skills` root. Register the marketplace once.

**Codex**

```sh
codex plugin marketplace add "$PWD"
codex plugin add structly-skill@monokim-skills
```

**Claude Code**

```sh
claude plugin marketplace add "$PWD"
claude plugin install structly-skill@monokim-skills
```

For a client that loads skills from a folder, copy the entire [structly-skill folder](skills/structly-skill/), including `scripts/report.mjs`. If you installed an earlier standalone copy, keep just one copy active.

To remove the plugin, run `codex plugin remove structly-skill@monokim-skills` or `claude plugin uninstall structly-skill@monokim-skills`. To switch to an updated local checkout, reinstall from that checkout and start a new session.

## Use it in your website project

1. Audit the page in the [Structly Chrome extension](https://github.com/kimpfajardo/structly). Choose **Export report → Download → JSON**. The file can stay in Downloads.
2. Start a fresh agent session in your website checkout. In Codex, type `$` and select Structly. In Claude Code, invoke `/structly-skill:structly-skill`. Supply the report path and the task.

   > Read my Structly export at `~/Downloads/newsletter.json`. Which component owns the unlabeled email field? Cite the file and line.

3. Ask for the repair. If several components fit, identify the page state or visible action that distinguishes them.

   > Label the newsletter email field and run the relevant source check.

4. Open the updated page in the same state, select **Recheck page**, and download another JSON report. Ask the agent to compare the two files. Include the login state, page step, and deployed revision when they matter.

Source tests and browser observations answer different questions. A rule can cover several elements. If the recheck loses access to the initial HTML, rendering fixes stay **unverified** even when the score rises.

## Permissions and data

The [reader](skills/structly-skill/scripts/report.mjs) uses Node.js built-ins to read the named files and print JSON. It makes no network calls and stores no reports. Your agent needs source access for investigation and write access for requested repairs. A hosted agent may send URLs, page text, and other evidence to its provider. Share only the relevant export or excerpt.

## Check a local build

From the collection root, run the sample comparison and tests.

```sh
node plugins/structly-skill/skills/structly-skill/scripts/report.mjs compare tests/structly-skill/fixtures/before.json tests/structly-skill/fixtures/after.json
node --test tests/structly-skill/report.test.mjs
```
