---
name: speak-easy-ui
description: Use when the text inside an app or website sounds AI-generated, wordy or vibe-coded and should be fixed where it lives. Covers “clean up the UI copy”, “purge the slop from my app”, “the app is too chatty”, “my app keeps explaining itself”, screens that repeat the prompt behind them, made-up reviews and leftover template text. Includes buttons, headings, empty states, errors, toasts, onboarding, emails and screen reader labels. Skip messages, docs, READMEs, code comments, visual redesigns and checking a single draft.
---

# Speak Easy UI

The words in an app are for the person using it. An AI-built app often talks to the person who ordered it. It repeats the brief, defends the design and describes its own screens. It also makes things up, from happy customers to features nobody built. Take all that out, then say what's left in as few words as the screen needs.

If they asked for a review only, list what you'd change and edit nothing.

If they pasted copy without a project, the whole reply is the clean copy. Skip the passes and the claim check, and leave out any notes on what changed. “Welcome to Your Invoicing Haven! Here you can manage all your invoices. Rated 4.9 by 300 studios. Button: Let's get you paid. Free for up to 5 clients.” gets this reply.

```text
Invoices
Rated 4.9 by 300 studios
Button: New invoice
Free for up to 5 clients
```

## Work in this order

One read always misses some. Make four passes, each from a different side, and track them in an index file.

**No index and no printed screens, no edits.** Being able to see the whole app at once doesn't replace a pass, and neither does writing a clean version first time. Skip them only when there are no project files to edit, such as copy pasted into a chat.

### 1. Set up

List the project's files and read the brief. Then write two temporary files outside the project, before you change anything.

**The print script** shows the text of every screen. It renders each page with sample data, including the empty, error and first-use states, and strips the tags. Create it with your file tool, because a shell can refuse the code. Run it now and read the screens as a user would. If a script can't render the pages, open the app instead.

**The index** tracks what's done.

```text
Files:   [ ] layout  [ ] invoices  [ ] settings  [ ] reminder email
Words:   [ ] focused  [ ] freelancers  [ ] SQLite  [ ] fake  [ ] welcome
Claims:  [ ] backed up hourly (server)  [ ] rated 4.9 stars (no source)  [ ] 90 days (code ok)
Names:   [ ] client, customer, contact  [ ] delete, bin
Screens: [ ] invoices  [ ] invoices, empty  [ ] settings
Kept:
```

- **Files** are all the places that can put words in front of someone. Include the layout, navigation, footer, page metadata, app manifest, error lists, component defaults, emails, notifications and every translation.
- **Words** come from the brief, meaning how the app was described in the chat, README, project instructions or product docs. Take its adjectives, complaints, audience, technical choices and corrections. “Build a focused, no-nonsense invoicing app for freelancers who hate accounting software. Use SQLite. Stop showing fake clients” gives focused, no-nonsense, freelancers, accounting software, SQLite and fake. With no brief, use any adjective or audience that turns up on several screens. Add filler such as welcome, simply, easily, just, seamless, oops, let's and journey.
- **Claims** are anything the app could get wrong, such as a number, a time, a guarantee, a feature or a review. Note what backs each one.
- **Names** are things that go by more than one word.

### 2. Make four passes

Finish one before you start the next. Don't fold two into one command.

1. **Files.** Open each file and apply the rules below. A short file isn't a clean file. If the app is too big to open in one go, work in batches. After each batch, tick its files in the index and add its claims, its second names and anything you kept on purpose. A ticked file is settled, so don't open it again.
2. **Words.** Search the saved project for each word, its close relatives and its translations. Fix what turns up, unless it's under Kept. Then settle each row under Names and search for the words you dropped.
3. **Claims.** Find the code behind each one and follow the table in “Check what the app claims”.
4. **Screens.** Run the print script again, on its own and with nothing cut off, and read every screen top to bottom. Reading the source doesn't count. This is where you catch two lines saying the same thing. Run it once more after you fix something.

If you lose track or your context gets cut, read the index and carry on from the first box that isn't ticked. Never show it in the chat.

### 3. Finish

You're done when the word search finds nothing new, every claim is settled and the last printed screens needed no changes. If a pass hasn't happened yet, do it now.

When a line goes, its element goes too, along with anything that pointed at it, such as `aria-describedby` or an unused variable. Change every language together. Update tests that expect the old wording and run the project's checks.

If you cleaned a whole app, stop the old habits coming back. A single screen or an app that needed no changes doesn't get this. Add the text below to the file that holds the project's instructions for AI tools, such as `AGENTS.md` or `CLAUDE.md`. Create `AGENTS.md` if there's no such file. Skip this if the file already covers it. End with the names this app uses.

```text
## Interface text

- Write for the person using the app. Leave out what was asked for, who the app is for, why it looks this way and how it's built.
- Use a name, or a verb and an object. Add a sentence only for a limit, a consequence or a fix.
- Claim only what the code does. Never invent reviews, numbers or people.
- Use one word per thing: invoice, client, delete.
```

Last, delete the index and the print script and forget them. Then reply. The diff shows the edits, so keep the reply this short. Say where you cleaned and where the rule went, then list what the owner has to do.

```text
Cleaned the text on every screen, in the reminder email and in both languages. New text now has a rule in `AGENTS.md`.

**Needs you**
- Put these back if they're real: the 4.9 star rating and the quote from Priya N.
- Confirm the limit is 8 clients. The text said 10, but the code stops at 8.
- Check on the server that invoices are backed up hourly.
- Send me the company name for the footer.
- Ask a German speaker to check the reminder email.
```

Every line is a job for the owner and starts with its verb. Group similar ones. A failed check or a pass you couldn't finish gets a line too. What you kept, renamed or tidied isn't a job, so it stays out. With nothing to do, leave out “Needs you”.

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

## Check what the app claims

This needs the project's code, so skip it for pasted copy.

| What you find | What to do |
| --- | --- |
| Code that does it | Keep it. |
| Code that does something else. The text says 10 clients and the limit is 8. | Use the code's number and report it. |
| A feature or guarantee nothing could deliver. The app says clients get a receipt by email, but no code sends email or calls a service. | Delete it and report it. |
| A limit, price, date or deletion rule with no code behind it | Keep it and report it. |
| A server or service you can't see that might do it | Keep it and report it. |
| A button or setting with no code behind it | Keep the control and report it. Only its text is yours to change. |
| A review, rating, award, customer count or client logo | Search the whole project for its source, docs included. Keep it if there is one. If not, delete it and report it, so they can put it back if it's real. |

## Use one name for each thing

If a client is also a customer and a contact, pick one. Go with the word that saved values and most screens already use, then change every label, message and email to match. Do the same with verbs. If the button says “Delete”, the message says “Invoice deleted”. A different action keeps its own verb, so taking someone off a project is still “Remove”. Change only what's shown, never the brand name, routes, keys or event names.

## Clear out leftovers

- **Template text.** “My App”, “Acme Inc”, lorem ipsum and sample people such as `jane.smith@example.com`. Use the app's real name, or a neutral sample such as `name@example.com`. If only the owner knows the answer, take the line out and ask for it.
- **Text no screen shows.** Delete it in every language. Search for its key first, including keys built from parts such as `t("plan." + name)`.
- **Old years and versions.** Take them from the code or leave them out.

## Keep what people rely on

- **Facts.** Limits, prices, dates, formats, privacy, data loss, what can't be undone and how to recover from an error. Slop is often wrapped around one, so take the fact out before you delete the line. Add no new facts, benefits or promises.
- **Legal and consent text.** Leave it word for word. If the code contradicts it, report that.
- **Text the code uses.** Before changing a string, check if it's saved, compared or sent somewhere. Keep saved values, keys, event names and placeholders such as `{count}`.
- **Labels.** Every field and icon button still needs one.
- **Other people's words.** Leave anything a user typed.
- **A written style guide.** It beats the tables above.
