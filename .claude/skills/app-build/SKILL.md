---
name: app-build
description: Build one small ticket in about five minutes on its owner's branch, then merge everyone's work safely. Step 5 of app-and-web-kickstart. Use for build, fix, change, merge, or who's doing what.
---

# App build

Each person has their own short list of tickets, their own files and their own branches. **A ticket takes about 5 minutes, and never more than 10.**

`T` below stands for `node .claude/skills/app-build/tickets.mjs`.

## Build a ticket

**1. Get it.** Ask "What's your name?", then run `T go <name>`. It picks their next ticket, in the order the team chose on the board, makes the branch and prints everything you need. **Never choose a ticket yourself,** by guessing from the conversation or from what looks useful. If it says there's nothing to build, pass that on.

**2. Look at the board.** Open the screen it names on the Journey page. If the ticket lists board elements, fetch only those. Don't read the whole board. Start from the saved screen in `docs/design/` if there is one.

**3. Build it.** Say what you're about to make in one sentence, then write the simplest code that does it. Don't write a plan or wait for approval, because the ticket is the plan.

**4. Check it in the browser.** One command does it, in a few seconds:

```
T look "Night shift" "Next" "Name=Sam"
```

It opens the app at phone and laptop size, taps each thing in order by the words on it, fills in fields written as `Label=value`, and lists any errors. Follow the ticket's checks, then look at the phone picture next to the board. Fix what's wrong, and look once more.

**5. Share it.** Run `T done "what you didn't check"`. It saves and opens the pull request. Branches aren't published, so the app goes live at the team's GitHub Pages link once the merge lead merges it. Say what to try on their phone then.

**6. Next.** Run `T go <name>` again. They don't have to wait for the merge.

Run `T save "what changed"` part-way through if there's already something worth seeing.

## What makes it slow, so don't do it

- **No automated tests.** No test files, test frameworks, linters or build tools. `T look` is the test.
- **No second opinions.** No reviewer, no extra agents, no going over finished code again.
- **No extras.** No refactoring, no tidying, no libraries, and no features that aren't in the ticket.
- **No installing things,** and no browser scripts of your own. Chrome is already there, and `T look` uses it.
- **No documents.** No summaries, plans or change logs. A few plain sentences in the chat is enough.

**At 10 minutes, stop.** Run `T done` with the part that works, and ask the merge lead for a new ticket for the rest. If nothing works yet, go back to the last version that did and try the simplest way you can think of. If that fails too, ask them to put their hand up.

## Stay in your own files

Edits to anyone else's files are blocked. If that happens, don't look for a way round it.
- **A teammate's file:** ask that person.
- **A shared file** (`index.html`, `css/style.css`, `js/app.js`, `js/data.js`): ask the merge lead.
- **Need a style?** Put it in your own CSS file, and start each class with the ticket number, such as `t3-card`.
- Use the names in the ticket's **Gets** and **Gives** exactly. Changing one breaks a teammate's screen.

**One chat, one ticket at a time.**

## When they ask for something else

| What they asked for | What to do |
|---|---|
| It's in this ticket | Build it |
| The app doesn't match the board | Fix the app |
| A small tidy-up in their own files | Do it |
| It's someone else's ticket | Tell that person. Don't build it |
| One of their own tickets, sooner | Drag it to Now on the Roadmap page, then ask the merge lead to bring the order in |
| A new screen, button or step | Show them on the Journey page, get a yes, then ask the merge lead for a ticket |
| A change to a finished ticket | Not merged yet: `T go <name> T3`. Merged: ask the merge lead for a new ticket |

## Always

- "Learning prototype" on screen where users will see it.
- No passwords, API keys or real patient data.
- Never say something works if you haven't looked at it.
- **Anything that shows a dose, a score, a calculation or clinical advice** is the one place to slow down. Work out three made-up examples by hand, including one at the edge of the normal range, and compare. Show on screen where the rule came from. If nobody in the team can confirm the source, the screen says "Example only".
- If Claude got it wrong, that's normal, and it isn't the person's fault. Ask what they expected to see.

## Who's doing what

Run `T status`. Nobody types the states in, because they come from the branches and pull requests.

| It says | It means |
|---|---|
| Not started | Ready for its owner |
| Waiting | A teammate's ticket has to be merged first |
| Building | Its owner is on it. It shows the minutes, and says when it's over time |
| Ready to merge | There's a pull request, and it fits with `main` |
| Needs a fix | It clashes with something already merged |
| Merged | It's in the team's app |

## Merging · merge lead only

Merge whenever something's ready. Don't save it all for the end. The last 10 minutes of the sprint is the final call.

1. Run `T merge`. It tries each ticket together with the team's app first, merges the ones that work, and leaves out any that break it, with the reason.
2. Open the team link and tap through from the first screen to the last.
3. **Left out, or "Needs a fix":** tell its owner to run `T go <name> <ticket>`. If it isn't sorted by the end of the sprint, leave it for the next one.
4. If anyone has moved tickets on the Roadmap page, bring the new order in (app-roadmap, "Choose the order together").
5. Update the Build page from `T status`. Only the merge lead does this, so nobody else has to stop for it.

**At the end of a sprint,** update `PROJECT_STATE.md`, then use app-roadmap for the next sprint's tickets. In Sprint 3, work through `SAFETY_CHECK.md` before the last merge. Nothing new goes in after that.

## The Build page · merge lead only

1. **The team link,** and one sentence on what works now.
2. **One card per ticket,** in a column for each person, with its number, title and state. Green is merged, yellow is being built or ready to merge, pink needs a fix or is over time, and plain is not started. Write the state as well.
3. **Not checked yet.** Keep this list honest, because the team will need it for the demo.

If the board and `T status` disagree, `T status` is right.
