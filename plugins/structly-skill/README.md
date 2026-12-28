# <img src="skills/structly-skill/assets/icon.png" width="40" height="40" align="absmiddle" alt=""> Structly

Start with a Structly JSON export and your website checkout. Find the code responsible for a finding, ask for a fix, or compare audits after deployment.

## Choose a skill

- **Structly** inspects one report, traces findings to the relevant source files and can repair them on request.
- **Structly Sweep** finds which pages share a fix without editing files.
- **Structly Recheck** compares two audits and flags missing evidence.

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

Keep all three skills together. They share the local report reader. For clients that load only individual skills, copy the [Structly folder](skills/structly-skill/). It includes the reader and all three commands. Remove older standalone copies before enabling the plugin.

To remove the plugin, run `codex plugin remove structly-skill@monokim-skills` or `claude plugin uninstall structly-skill@monokim-skills`. Start a new session after installation.

## Use it in your website project

1. Audit the page using the [Structly Chrome extension](https://github.com/kimpfajardo/structly). Choose **Export report → Download → JSON**. Keep the original file for comparison.
2. Open the site checkout in your agent. Supply the paths to your reports and describe the task. In Codex, type `$` and select the skill. In Claude Code use `/structly-skill:structly-skill`, `/structly-skill:structly-sweep` or `/structly-skill:structly-recheck`.
3. For Sweep, use one capture per distinct URL from the same origin and revision. Reach counts only the URLs you supplied. Multiple URLs can refer to the same route.
4. After a repair, deploy the change to the site you are testing. Return to the same login, page and step. Choose **Recheck page**, download a new JSON file, then compare both reports. Include the deployed revision and any expected title change.

Recheck compares the URL, page type, capture order and category coverage. It flags a title change because the second audit might have reached a login screen. If server HTML became unavailable, rendering repairs stay **unverified** even at 100. A rule can cover several elements. A clean source test and an absent rule alone cannot prove which element changed in the browser.

## Permissions and data

The local reader uses only Node.js built-ins. It reads the files you name, prints JSON, makes no network calls and stores no reports. Your agent needs source access for attribution and write access for requested repairs. Hosted agents may send URLs, page text and other evidence to their provider. Share only the reports or excerpts you need.
