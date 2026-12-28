# monokim skills

A collection of [Agent Skills](https://agentskills.io/specification) for Codex, Claude Code, and other compatible tools. Each plugin installs independently and can include several related skills.

[Install Speak Easy or Structly](https://kimpfajardo.github.io/monokim-skills/)

## <img src="plugins/speak-easy/skills/speak-easy/assets/icon.png" width="32" height="32" align="absmiddle" alt=""> [Speak Easy](plugins/speak-easy/) 2.7.1

**Speak Easy** writes and rewrites. **Speak Easy Style** learns how you write for messages you send as yourself. **Speak Easy Check** flags unsupported claims and scripted lines. **Speak Easy UI** cleans up text in your app.

Use the [writing instructions](plugins/speak-easy/skills/speak-easy/SKILL.md#writing-instructions) in clients without local hooks.

### Install from GitHub

Already using Plainspoken? See [how to switch to Speak Easy](plugins/speak-easy/#switch-from-plainspoken).

Run the commands for your client, then start a new session. The hooks need `sh`, `awk` and `cat`. Already installed? [Update Speak Easy](plugins/speak-easy/#update).

**Codex**

```sh
codex plugin marketplace add kimpfajardo/monokim-skills
codex plugin add speak-easy@monokim-skills
```

Review and trust both Speak Easy hooks in `/hooks` or **Settings > Hooks**, then start a fresh chat.

**Claude Code**

```sh
claude plugin marketplace add kimpfajardo/monokim-skills
claude plugin install speak-easy@monokim-skills
```

## <img src="plugins/structly-skill/skills/structly-skill/assets/icon.png" width="32" height="32" align="absmiddle" alt=""> [Structly](plugins/structly-skill/) 1.0.1

**Structly** locates the code behind an audit finding. **Structly Sweep** groups findings that share a fix. **Structly Recheck** compares reports after deployment.

Requires Node.js 22+. See [setup and usage](plugins/structly-skill/).

To install from GitHub, run the commands for your client. Skip the first command if you already registered the marketplace.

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

[MIT License](LICENSE)
