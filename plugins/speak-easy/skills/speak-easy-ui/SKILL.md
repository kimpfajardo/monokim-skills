---
name: speak-easy-ui
description: Use when the text inside an app or website sounds AI-generated, wordy or vibe-coded and should be fixed where it lives. Covers “clean up the UI copy”, “purge the slop from my app”, “the app is too chatty”, “my app keeps explaining itself” and screens that repeat the prompt behind them. Includes buttons, headings, empty states, errors, toasts, onboarding, emails and screen reader labels. Skip messages, docs, READMEs, code comments, visual redesigns and checking a single draft.
---

# Speak Easy UI

The words in an app are for the person using it. An AI-built app often talks to the person who ordered it. It repeats the brief, defends the design and describes its own screens. Take that out, then say what's left in as few words as the screen needs.

If they asked for a review only, list what you'd change and edit nothing. If they pasted copy without code, return only the clean copy in the same layout, with no notes on what you cut.

## Work in this order

One read always misses some. Make three passes, each from a different side, and track them in an index file.

**No index file, no edits.** Being able to see the whole app at once doesn't replace a pass, and neither does writing a clean version first time. Skip the index only when there are no project files to edit, such as copy pasted into a chat.

### 1. Write the index file

List the project's files, read the brief, then save this as a temporary file outside the project. It's the first file you write.

```text
Files:   [ ] layout  [ ] invoices  [ ] settings  [ ] reminder email
Words:   [ ] focused  [ ] freelancers  [ ] SQLite  [ ] fake  [ ] welcome
Screens: [ ] invoices  [ ] invoices, empty  [ ] settings
Kept:
```

- **Files** are all the places that can put words in front of someone. Include the layout, navigation, footer, page metadata, app manifest, error lists, component defaults, emails, notifications and every translation.
- **Words** come from the brief, meaning how the app was described in the chat, README, project instructions or product docs. Take its adjectives, complaints, audience, technical choices and corrections. “Build a focused, no-nonsense invoicing app for freelancers who hate accounting software. Use SQLite. Stop showing fake clients” gives focused, no-nonsense, freelancers, accounting software, SQLite and fake. With no brief, use any adjective or audience that turns up on several screens. Add filler such as welcome, simply, easily, just, seamless, oops, let's and journey.
- **Screens** include the empty, error and first-use states.

### 2. Make three passes

Finish one before you start the next. Don't fold two into one command.

1. **Files.** Open each file and apply the rules below. A short file isn't a clean file. If the app is too big to open in one go, work in batches. After each batch, tick its files in the index and add anything you kept on purpose under Kept. A ticked file is settled, so don't open it again.
2. **Words.** Search the saved project for each word, its close relatives and its translations. Fix what turns up, unless it's under Kept.
3. **Screens.** Print the visible text of every screen and read each one top to bottom. Open the app, or write a short script outside the project that renders each page with sample data and strips the tags. Reading the source again doesn't count. This is where you catch two lines saying the same thing. Print a screen again after you fix it.

If you lose track or your context gets cut, read the index and carry on from the first box that isn't ticked. Never show it in the chat.

### 3. Finish

You're done when the word search finds nothing new and the last printed screens needed no changes. Delete the index and any script you wrote, then forget them.

When a line goes, its element goes too, along with anything that pointed at it, such as `aria-describedby` or an unused variable. Change every language together. Update tests that expect the old wording and run the project's checks.

The diff shows the edits, so the reply is this and nothing more.

```text
One sentence on where the copy was cleaned.

**Needs you**
- A claim you couldn't confirm, a translation to check, a check that failed or a pass you couldn't finish.
```

Leave out “Needs you” when it's empty.

## Cut copy about the app

Read each line as someone who came to get something done and never saw the brief. If it doesn't help them do it, it goes.

| The line repeats | Example | Put there instead |
| --- | --- | --- |
| The brief | “Your focused invoicing workspace” | “Invoices” |
| The audience | “Built for freelancers like you” | Nothing |
| The reason for a design | “We kept this page short on purpose” | Nothing |
| What it isn't | “No bloat. Not another accounting tool.” | Nothing |
| A correction the maker asked for | “Your actual clients, no sample data” | “Clients” |
| How it was built | “Stored in SQLite, so there's no cloud” | What it means for them. “Saved on this computer only.” |
| The screen itself | “Here you can view all of your invoices” | Nothing |

This covers tab titles, link previews and app descriptions too. Those say what the app does. “Send invoices and track who has paid.”

## Say less

Delete first. Shorten what you can't delete. Reword last. Most screens need names, not sentences.

| Place | What a production app puts there |
| --- | --- |
| Page title | The thing on the page. “Invoices” |
| Under the title | Nothing |
| Button or link | Verb and object. “Send invoice” |
| Field label | A noun. “Due date” |
| Help text | A limit, a format or a consequence. “PDF, up to 10 MB” |
| Placeholder | A sample value, or nothing |
| Setting | Its name. Add only what the name can't say. “Sent on the 1st” |
| Empty state | What's empty, then the button. “No invoices yet” |
| Success message | What happened. “Invoice sent” |
| Error | What failed and the fix. “Couldn't send. Check the email address.” |
| Delete prompt | What's lost and if it can come back. “Delete 3 invoices? This can't be undone.” |
| Screen reader label | Action and item. “Delete invoice 204” |
| Greeting, joke, cheer or pep talk | Nothing. An email keeps its “Hi {name},” |

Say each thing once per screen. “Overdue reminders” followed by “Get a reminder when an invoice is overdue” is one line, and so is “No results” followed by “Nothing matches your search”. Keep the shorter one.

## Keep what people rely on

- **Facts.** Limits, prices, dates, formats, privacy, data loss, what can't be undone and how to recover from an error. Slop is often wrapped around one, so take the fact out before you delete the line. Add no new facts, benefits or promises.
- **Legal and consent text.** Leave it word for word.
- **Text the code uses.** Before changing a string, check if it's saved, compared or sent somewhere. Keep saved values, keys, event names and placeholders such as `{count}`.
- **Labels.** Every field and icon button still needs one.
- **Other people's words.** Leave anything a user typed. Leave a review, a customer count or another claim you can't confirm, and report it.
- **A written style guide.** It beats the tables above.
