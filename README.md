# monokim skills

[Choose your assistant and install a skill](https://kimpfajardo.github.io/monokim-skills/)

Speak Easy and Structly work independently. Both use the [Agent Skills format](https://agentskills.io/specification). Choose one installation method per tool. If you have the plugin, skip the shared copy.

## Quick install

For Grok Build Terminal, GitHub Copilot CLI, OpenCode, Pi, goose, Qwen Code, Cline CLI, Kimi Code 2.x, OpenClaw and Mistral Vibe, run **one line per tool** with Node.js 22+ and npm. The [skills CLI](https://github.com/vercel-labs/skills) copies the folders to `~/.agents/skills/`, where several local clients can find them. Review the selected skills before confirming.

```sh
npx skills@1.12.2 add kimpfajardo/monokim-skills -g -a universal -s "speak-easy*" --copy
npx skills@1.12.2 add kimpfajardo/monokim-skills -g -a universal -s "structly-*" --copy
```

For a manual install, unzip [Speak Easy](https://github.com/kimpfajardo/monokim-skills/releases/download/speak-easy--v2.8.0/speak-easy-skills.zip) or [Structly](https://github.com/kimpfajardo/monokim-skills/releases/download/structly-skill--v1.1.0/structly-skills.zip). Copy the individual folders into your client's skills directory. For example, `~/.agents/skills/speak-easy/SKILL.md` should exist directly under the skill name. Restart the client. A remote workspace needs its own installation.

| Assistant | Setup and verification |
| --- | --- |
| Codex and Claude Code | Use the plugin commands below. Check the installed plugins and review hooks separately. |
| [Cursor / Grok Build](https://docs.grok.com/build/agents-window/skills) | In the Agents Window, choose **Customize → From GitHub Repository**, enter `https://github.com/kimpfajardo/monokim-skills`, install either plugin, then check **Customize → Skills**. |
| Grok Build Terminal | Use the shared folders and check `grok inspect`. Skip the copy if Grok already finds your Claude installation. |
| [Gemini CLI](https://geminicli.com/docs/cli/using-agent-skills/) | Run the relevant command below, then `gemini skills list`. |
| [Antigravity](https://antigravity.google/docs/cli/plugins/) | Extract the [Speak Easy](https://github.com/kimpfajardo/monokim-skills/releases/download/speak-easy--v2.8.0/speak-easy-agent-plugin.zip) or [Structly](https://github.com/kimpfajardo/monokim-skills/releases/download/structly-skill--v1.1.0/structly-agent-plugin.zip) Agent Plugin. In the folder containing `plugin.json`, run `agy plugin install .` and `agy plugin list`. |
| GitHub Copilot CLI, OpenCode, goose | After the shared install, run `copilot skill list`, `opencode debug skill` or `goose skills list`. |
| Pi and Kimi Code 2.x | Start a fresh session. Try `/skill:speak-easy` or `/skill:structly-skill`. |
| OpenClaw and Mistral Vibe | Run `openclaw skills list --eligible` or enter `/skills` in Vibe. |
| Qwen Code and Cline CLI | Check `/skills` in Qwen. Try `/speak-easy` or `/structly-skill` in Cline. |
| [Gemini web](https://support.google.com/gemini/answer/18977944), ChatGPT and Claude chat | [Use the writing instructions](plugins/speak-easy/#without-hooks). Gemini Skills accepts individual `SKILL.md` uploads where available. Structly requires a local agent with Node.js and file access. |

**Gemini CLI** — choose either or both commands.

```sh
gemini skills install https://github.com/kimpfajardo/monokim-skills.git --path plugins/speak-easy/skills
gemini skills install https://github.com/kimpfajardo/monokim-skills.git --path plugins/structly-skill/skills
```

## <img src="plugins/speak-easy/skills/speak-easy/assets/icon.png" width="32" height="32" align="absmiddle" alt=""> [Speak Easy](plugins/speak-easy/) 2.8.0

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

## <img src="plugins/structly-skill/skills/structly-skill/assets/icon.png" width="32" height="32" align="absmiddle" alt=""> [Structly](plugins/structly-skill/) 1.1.0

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

## More clients

The [GitHub CLI](https://cli.github.com/manual/gh_skill_install) can also install both tools together. Sign in to GitHub and replace `universal` with the target below. Check for existing skills first. Back up any edits, and avoid duplicate installations.

```sh
gh skill install kimpfajardo/monokim-skills --agent universal --scope user --all
gh skill list --agent universal --scope user
```

For a single tool, copy the folders from its ZIP into the directory in the last column. The table shows where GitHub CLI 2.108.0 placed the files in clean macOS profiles. Client support for automatic replies, local scripts and updates varies. See the [installation guide](https://kimpfajardo.github.io/monokim-skills/) for the checks performed in each client.

<details>
<summary>GitHub CLI targets and personal skills directories</summary>

| Client | Target | Installation directory |
| --- | --- | --- |
| AdaL | `adal` | `~/.adal/skills/` |
| Amp | `amp` | `~/.config/agents/skills/` |
| Antigravity | `antigravity` | `~/.gemini/antigravity/skills/` |
| Antigravity 2.0 | `antigravity2.0` | `~/.gemini/config/skills/` |
| Antigravity CLI | `antigravity-cli` | `~/.gemini/antigravity-cli/skills/` |
| Augment | `augment` | `~/.augment/skills/` |
| Claude Code | `claude-code` | `~/.claude/skills/` |
| Cline | `cline` | `~/.agents/skills/` |
| CodeBuddy | `codebuddy` | `~/.codebuddy/skills/` |
| Codex | `codex` | `~/.agents/skills/` |
| Command Code | `command-code` | `~/.commandcode/skills/` |
| Continue | `continue` | `~/.continue/skills/` |
| Cortex Code | `cortex` | `~/.snowflake/cortex/skills/` |
| Crush | `crush` | `~/.config/crush/skills/` |
| Cursor | `cursor` | `~/.cursor/skills/` |
| Deep Agents | `deepagents` | `~/.deepagents/agent/skills/` |
| Devin | `devin` | `~/.devin/skills/` |
| Droid | `droid` | `~/.factory/skills/` |
| Firebender | `firebender` | `~/.firebender/skills/` |
| Gemini CLI | `gemini-cli` | `~/.gemini/skills/` |
| GitHub Copilot | `github-copilot` | `~/.copilot/skills/` |
| Goose | `goose` | `~/.config/goose/skills/` |
| Grok | `grok` | `~/.grok/skills/` |
| IBM Bob | `bob` | `~/.bob/skills/` |
| iFlow CLI | `iflow-cli` | `~/.iflow/skills/` |
| Junie | `junie` | `~/.junie/skills/` |
| Kilo Code | `kilo` | `~/.kilocode/skills/` |
| Kimi Code CLI | `kimi-cli` | `~/.config/agents/skills/` |
| Kiro CLI | `kiro-cli` | `~/.kiro/skills/` |
| Kode | `kode` | `~/.kode/skills/` |
| MCPJam | `mcpjam` | `~/.mcpjam/skills/` |
| Mistral Vibe | `mistral-vibe` | `~/.vibe/skills/` |
| Mux | `mux` | `~/.mux/skills/` |
| Neovate | `neovate` | `~/.neovate/skills/` |
| OpenClaw | `openclaw` | `~/.openclaw/skills/` |
| OpenCode | `opencode` | `~/.config/opencode/skills/` |
| OpenHands | `openhands` | `~/.openhands/skills/` |
| Pi | `pi` | `~/.pi/agent/skills/` |
| Pochi | `pochi` | `~/.pochi/skills/` |
| Qoder | `qoder` | `~/.qoder/skills/` |
| Qwen Code | `qwen-code` | `~/.qwen/skills/` |
| Replit | `replit` | `~/.config/agents/skills/` |
| Roo Code | `roo` | `~/.roo/skills/` |
| Trae | `trae` | `~/.trae/skills/` |
| Trae CN | `trae-cn` | `~/.trae-cn/skills/` |
| Universal | `universal` | `~/.agents/skills/` |
| Warp | `warp` | `~/.agents/skills/` |
| WordPress Studio | `wp-studio` | `~/.studio/skills/` |
| Zencoder | `zencoder` | `~/.zencoder/skills/` |

</details>

[MIT License](LICENSE)
