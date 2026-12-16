---
name: app-roadmap
description: Turn the agreed screens into tickets with one owner each, and show them on the board as a sunrise people can reorder. Step 4 of app-and-web-kickstart. Use to plan a sprint, share out work or change the order.
---

# App roadmap

Page 4 turns the screens into **tickets**: small jobs that different people can build at the same time without stepping on each other's toes. Read the whole board first. If the Journey page isn't agreed, go back to it.

**One person runs this, on one laptop, with the team around it.** That's the merge lead. If two people write tickets at once, they'll clash before anyone has started.

The roadmap adds no new ideas. A new idea goes on the Brief or Journey page first.

## 1. Who's in the team

Ask for everyone's first name, and who the merge lead is. If two people share a name, add an initial.

## 2. Cut the screens into tickets

Go through every screen, button and message on the Journey page. Each one belongs to a ticket, or is marked "not today". A ticket:
- **is one thing someone can see or do:** "Pick a shift to swap", not "set up the data"
- **has one owner,** never two
- **has its own files,** which nobody else changes in that sprint
- **takes about 5 minutes to build.** That's one to three checks that anyone can do by tapping, in three files at most. If you're not sure, split it
- **can start straight away.** Nobody should wait for a teammate in the same sprint

**Each person owns one feature, cut into a short list of tickets.** For example, Tama owns "Choose a colleague": T2 shows the list, T6 highlights the one you tap, T7 says when nobody is free. All three use his files, so he can go from one to the next without waiting. The first one is the plainest version that works.

**Sprint 0 · the shell.** Ticket T0 belongs to the merge lead, and it's what lets everyone else start at once. It holds the shared files: `index.html`, `css/style.css`, `js/app.js` (moving between screens) and `js/data.js` (the made-up data). It also makes a file for each person's feature, already linked from `index.html`, which shows a plain box with the screen's name, its owner, and a Next button. The whole journey can then be clicked through before anyone has built a feature, and nobody else needs to touch `index.html`.

**Sprint 1 · get it working.** Three or four tickets each. Everyone's first tickets together make one thin path from the first screen to the last. Plain is fine.

**Sprint 2 · watch someone try it.** Don't write these tickets yet. They come from what testers get stuck on.

**Sprint 3 · polish and present.** Write these after Sprint 2. One ticket is always "Safety check and demo".

Write two or three extra tickets for people who finish early, with `owner: spare` and files of their own. The merge lead puts a name on one when someone needs it.

## 3. Write the tickets

One file each, `docs/tickets/T3-choose-a-colleague.md`:

```markdown
---
id: T3
title: Choose a colleague
sprint: 1
owner: Tama
screens: 2
board: e31, e42
rice: 10, 3, 100, 1
files: js/choose.js, css/choose.css
waits-for: T0
---

Someone sees who could take their shift, and picks one person.

- [ ] Tap a name, and it's highlighted
- [ ] Tap Next, and the send screen shows that name
- [ ] If nobody is free, it says so

Gets: the chosen shift, from `data.shift`
Gives: the chosen person, in `data.person`
```

- **screens and board** say where to look: the screen's number on the Journey page, and the ids of its elements on the board. Fill these in now, while you have the board open, so that each builder fetches two elements and not the whole board. Name the saved screens in `docs/design/` by number too, such as `02-choose.html`.
- **rice** is your suggested score, in this order: how many of 10 users it reaches, its impact (0.25, 0.5, 1, 2 or 3), how sure you are (100, 80 or 50) and its effort (1 is a normal 5-minute ticket). Fill them all in yourself, quickly. Don't ask the team for each number. Give each person's first ticket their highest score, because it's their part of the path.
- **The first line under the front matter** shows on the board when someone taps the ticket. Keep it to one short sentence.
- **files** can be a whole folder if it ends in `/`, such as `js/choose/`.
- **Gets and Gives** say what passes between this screen and its neighbours. Agree the names now, because this is where pieces built separately fail to fit together.
- **The branch** is `sprint1-tama`, worked out from the sprint and the owner. A second ticket in the same sprint gets `sprint1-tama-t7`.

Then run the check, and fix anything it finds:

```
node .claude/skills/app-build/tickets.mjs plan
```

It stops the plan if two people own the same file, a ticket is too big or has no owner, or someone would have to wait for a teammate.

## 4. Write the page

1. **One sentence,** starting "Our user can now…", saying what will work by the end of the day.
2. **The sunrise.** This sprint's tickets, with the goal as the sun and one ray for each person. Each person's best ticket is Now, the next two are Next, and the rest are Later. A table beside it shows the same tickets with their scores. Below it, one line for each of the other sprints and its goal.
3. **While Claude builds.** Who's doing what else: the demo, the business case, the name and branding.
4. **Not today,** with a few words on why.

**Make the sunrise** with the tool. Don't draw your own:

```
node .claude/skills/app-build/tickets.mjs sun page=p4 goal="A nurse can swap a shift"
```

Use the Roadmap page's own id, and about five short words for the goal. The tool names two files, `block.json` and `logo.json`. Each is one finished board element, in EDme's colours. Write them to the board under the next two free `e` numbers. **If your tool can send a file, send the files.** Otherwise, copy them exactly as they are. Put the sentence above it, and everything else below it.

Copy the sprint tables into `ROADMAP.md` as well, so they can be read without the board.

### Choose the order together

Give this 3 minutes at most. On the board, the team can:
- **drag a circle or a row** to Now, Next or Later. It gets a dashed ring, to show a person moved it
- **change a number,** and everything reorders itself
- **tap "Agree with all"** when it looks right

Each person decides the order of their own tickets. To change who owns a ticket, ask the merge lead, because its files have to move too.

**Then bring the order in.** Read the block from the board, and save its `state` field to a file outside the repo, such as `/tmp/board.json`. Run `tickets.mjs sun /tmp/board.json`. It saves the order in `docs/design/roadmap.json`, and `go` hands out tickets in that order.

## 5. Share it out, then go

1. Read each person their ticket. Ask: "Are you happy to own this?" Swap until everyone is.
2. After a yes from the team, record it in `BOARD.md`.
3. Put the plan, the tickets and the T0 shell on the branch `sprint0-<merge lead's name>`. Check it with `node .claude/skills/app-build/tickets.mjs look "Next" "Next"`, run the same tool with `done`, then `merge`.
4. Tell everyone: "Get started. Open Claude, type `/app-build`, and say your name."

## Changing the plan during the day

**Only the order changed:** bring it in again, as above. It shares the new order with everyone in a few seconds, and nobody has to stop.

**A new sprint or new tickets:** once the tickets are merged, run `sun` with no file, then update the block's `state` from the `state.json` it names. Read the block first, because this replaces what people have chosen there. If they've moved anything since last time, bring that in before you start.

Only the merge lead's Claude adds tickets, swaps owners or moves files between people. Check the plan again, then merge the change straight away in a small pull request called "Plan: …", so everyone can get it. Don't start that title with a ticket number, because a ticket number on `main` means the ticket is finished.

**Sprint 2:** collect what the testers got stuck on and agree the biggest problem. Turn it into one ticket, plus small separate ones for anyone who's free. If they'd all touch the same file, that's one ticket for one person.
