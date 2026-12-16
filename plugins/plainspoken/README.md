# Plainspoken

Plainspoken helps an assistant answer in a natural voice. It cuts canned reactions and rhetorical contrasts. A list gets as many items as the facts call for.

**Ask for a message**

> I’m so mad. I took a day off for a delivery and they cancelled again. Help me ask for a guaranteed time.

**Result**

> I took a day off for this delivery, and you cancelled again. Before I arrange more time off, can you confirm a delivery date and time you can guarantee?

**Rewrite an existing draft**

> Make this sound less scripted. “It’s not just a tweak. It’s a revolution. Fast. Fluid. Flawless. You can now reopen the last closed tab.”

**Result**

> You can now reopen the last tab you closed.

## Use it for everyday replies

[Copy the text block](skills/plainspoken/SKILL.md#writing-instructions) or [download plainspoken.txt](https://github.com/kimpfajardo/monokim-skills/releases/download/plainspoken--v1.0.0/plainspoken.txt). Paste it into your assistant’s custom instructions to make it your default. For a single chat, paste it before your request.

- In [ChatGPT](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions), use Custom Instructions.
- In [Codex](https://developers.openai.com/codex/guides/agents-md), append it to `~/.codex/AGENTS.md`.
- In [Claude Code](https://code.claude.com/docs/en/memory), append it to `~/.claude/CLAUDE.md`.

Keep your existing instructions. Remove the added text to switch back. A pasted copy stays at that version until you replace it.

## Install the skill

Use this option for natural replies or edits on demand. The skill includes the same instructions and a few editing examples. Your assistant can select it for matching requests. Installing it alone won’t apply the style to every reply.

**[Download plainspoken.zip](https://github.com/kimpfajardo/monokim-skills/releases/download/plainspoken--v1.0.0/plainspoken.zip)** for [Claude’s custom skill uploader](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills) or another client that accepts a zipped Agent Skill. For a folder-based client, copy [`plainspoken/`](skills/plainspoken/) into its skills directory.

For a CLI install, use a version of your client with plugin support. Run the commands below in a terminal and start a new session.

**Codex**

```sh
codex plugin marketplace add kimpfajardo/monokim-skills
codex plugin add plainspoken@monokim-skills
```

Type `$` and select Plainspoken. Try `Rewrite the last reply in a more natural voice.`

**Claude Code**

```sh
claude plugin marketplace add kimpfajardo/monokim-skills
claude plugin install plainspoken@monokim-skills
```

Try `/plainspoken:plainspoken Explain why the invite failed. It expired at noon.`

## What runs

Plainspoken is text only. It needs no special permissions and runs no hooks. Your client downloads the package from GitHub and stores its settings and installed files locally for CLI installs. The skill makes no network requests and saves no drafts. Your assistant’s normal data policies still apply.

These instructions guide the model. Review important edits for changes to meaning or scope.
