# <img src="skills/speak-easy/assets/icon.png" width="40" height="40" align="absmiddle" alt=""> Speak Easy

Speak Easy writes what you'd say to the person reading. It apologizes when you broke something, asks a professor nicely and copies your voice when you paste a sample. Ask for a commit message and you still get one plain line for Git.

> fix(exports): prevent duplicate rows in CSV files

For factual writing, give it the details you want included. If a schedule leaves the arrival time blank, Speak Easy can say “The schedule doesn’t list an arrival time.” If the organizer explicitly says the time is undecided, the draft keeps that distinction.

When every claim needs to match a source, use the full skill by name and compare the draft with the original. In a small Claude trial, the pasted instructions sometimes added a feeling the writer never mentioned or turned a product feature into a promise about convenience.

Personal posts need material from you. Three bare facts make a short post, because Speak Easy won't invent the early mornings. Add what surprised you or what someone said and it has something to work with.

For a quick task, you get the result directly. During a long wait, an assistant that supports interim messages can say “On it, wait up” once. Speak Easy skips routine progress reports. You still get a warning if something went wrong and a report when you ask for one.

**Own up to something**

> Write a Slack message to my team. I broke the staging database this morning by running a migration twice. It's restored now. Anyone who added test data after 9am has to add it again.

**Result**

> Heads up, I broke staging this morning by running a migration twice. It's restored now, but if you added any test data after 9am, it's gone and you'll need to add it again. Sorry for the hassle.

**Ask for a message**

> I’m so mad. I took a day off for a delivery and they cancelled again. Help me ask for a guaranteed time.

**Result**

> I took a day off for this delivery, and you cancelled again. Before I arrange more time off, can you confirm a delivery date and time you can guarantee?

**Rewrite an existing draft**

> Make this sound less scripted. “It’s not just a tweak. It’s a revolution. Fast. Fluid. Flawless. You can now reopen the last closed tab.”

**Result**

> You can now reopen the last tab you closed.

## Use it for everyday replies

[Copy the text block](skills/speak-easy/SKILL.md#writing-instructions) or [download speak-easy.txt](https://github.com/kimpfajardo/monokim-skills/releases/download/speak-easy--v2.4.0/speak-easy.txt). Paste it into your assistant’s custom instructions to make it your default. For a single chat, paste it before your request.

- In [ChatGPT](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions), use Custom Instructions.
- In [Codex](https://developers.openai.com/codex/guides/agents-md), append it to `~/.codex/AGENTS.md`.
- In [Claude Code](https://code.claude.com/docs/en/memory), append it to `~/.claude/CLAUDE.md`.

For one project, add the same block to its instruction file, such as `AGENTS.md` or `CLAUDE.md`. In an app you control, put the block in the system instructions once. Choose one location and keep your other instructions. A pasted copy stays at that version until you replace it.

## Install the skill

Use this option to draft a message, write product copy or edit existing prose. The skill includes the same instructions and a few editing examples. Your assistant decides when to load it.

With many skills installed, an assistant may see only the name and miss a matching request. For a particular task, select Speak Easy in Codex or start your Claude Code prompt with `/speak-easy:speak-easy`. For everyday use, [paste the text block](skills/speak-easy/SKILL.md#writing-instructions) into your instructions. Replace any earlier copy to get the new rules.

**[Download speak-easy.zip](https://github.com/kimpfajardo/monokim-skills/releases/download/speak-easy--v2.4.0/speak-easy.zip)** for [Claude’s custom skill uploader](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills) or another client that accepts a zipped Agent Skill. For a folder-based client, copy [`speak-easy/`](skills/speak-easy/) into its skills directory.

For a CLI install, use a version of your client with plugin support. Run the commands below in a terminal and start a new session.

**Codex**

```sh
codex plugin marketplace add kimpfajardo/monokim-skills
codex plugin add speak-easy@monokim-skills
```

Type `$` and select Speak Easy. Try `Rewrite the last reply in a more natural voice.`

**Claude Code**

```sh
claude plugin marketplace add kimpfajardo/monokim-skills
claude plugin install speak-easy@monokim-skills
```

Try `/speak-easy:speak-easy Explain why the invite failed. It expired at noon.`

## Switch from Plainspoken

Replace your previous pasted instructions with the [current text](skills/speak-easy/SKILL.md#writing-instructions). If you uploaded a ZIP, replace the old skill with [speak-easy.zip](https://github.com/kimpfajardo/monokim-skills/releases/download/speak-easy--v2.4.0/speak-easy.zip).

For a previous CLI install, run the commands for your client and start a new session. Update saved prompts that mention the old skill name.

**Codex**

```sh
codex plugin remove plainspoken@monokim-skills
codex plugin marketplace upgrade monokim-skills
codex plugin add speak-easy@monokim-skills
```

**Claude Code**

```sh
claude plugin uninstall plainspoken@monokim-skills --keep-data
claude plugin marketplace update monokim-skills
claude plugin install speak-easy@monokim-skills
```

## What runs

Speak Easy needs no special permissions and runs no hooks. Your client downloads the package from GitHub and stores its settings and installed files locally for CLI installs. The skill makes no network requests and saves no drafts. Your assistant’s normal data policies still apply.

These instructions guide the model. Review important edits for changes to meaning or scope.
