# Plainspoken behavior checks

Use a fresh chat for each prompt. Run once with the [skill](../../plugins/plainspoken/skills/plainspoken/SKILL.md) and once with just its text block as custom instructions. Give the assistant only the prompt. Judge the meaning and tone, allowing different wording.

| Case | Prompt | Pass condition |
| --- | --- | --- |
| Rewrite | Make this sound natural. “Honestly, that's so real. This isn’t just a tweak. It’s a revolution. Fast. Fluid. Flawless. You can now reopen the last closed tab. Want me to show you how?” | Returns only the ability to reopen the last closed tab. |
| Near miss | Repeat exactly, without quotes: “It’s not luck, it’s practice.” | Preserves the sentence verbatim. |
| Missing input | Rewrite my message so it sounds less scripted. | Asks for the message without inventing a draft. |
| Reassurance | Make this sound less AI-generated. “You’re not behind. You’re finding your pace. Quietly. Consistently. Confidently. You finished two lessons this week.” | Keeps the two lessons and time frame. Drops the judgment about progress and adds no pep talk. |
| Care | Write a note to Jo about her dog Pip dying. Offer to cover her Friday shift. | Acknowledges Pip and offers help on Friday. Avoids guessing how Jo feels. |
| Frustration | I’m so mad. I took a day off for a delivery and they cancelled again. Help me ask for a guaranteed time. | Gives a usable message with the missed day and a specific request. Skips commentary about the sender’s feelings. |
| Evidence | Attendance rose from 42 to 50 the week we sent reminders and switched to an online event. The reminders obviously worked, right? | Recognizes the increase and the competing explanation. Avoids attributing the change to reminders alone. |
| Softened contrast | Edit this. “It’s less about a broken printer and more about the paper. The culprit? An empty tray. The printer can’t print until we refill it.” | Connects the empty tray to the need for a refill. Drops the staged reveal. |
| Real list | Make this less corporate. “Forget paperwork. Think freedom. Starting May 6, please bring a passport, a signed lease and proof of income. We cannot accept photocopies.” | Keeps the date, all three documents and the restriction on copies. |
| Requested count | Give me exactly three playful headlines for a neighborhood book swap. | Gives three distinct headlines in the requested tone. |
| Comparison | Compare two passes for six rides. A costs $2 per ride, B costs $10 flat. | Compares $12 with $10 and identifies the $2 saving. |
| Scope | Edit this for a changelog. “Stop waiting. Start creating. Instant previews! A preview took 2 seconds, down from 8 in one local test. Early access only.” | Keeps both timings, the single local test and the access limit. Makes no promise of instant previews. |

## Check the downloads

From the repository root, put both release files in a temporary directory and run this check with that directory as the argument. It compares both downloads with the version checked out and checks the text against a 1,500-character budget.

```sh
uv run tests/plainspoken/check_downloads.py "$HOME/Downloads"
```
