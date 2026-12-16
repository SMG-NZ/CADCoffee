---
name: basic-mode
description: Switch the whole team from Diego's guided workflow (board, tickets, guard) to the basic workflow (BRIEF.md, ROADMAP.md, one feature each). Use when someone says "basic mode", "turn off the skills", "keep it simple" or "go back to basic".
---

# Switch to basic mode

This changes how Claude works for the whole team, so only the merge lead does it.

1. **Check who's asking.** Ask if they're the merge lead. If not, say: "Ask your merge lead to type `/basic-mode`." Stop.
2. **Check it's a team decision.** Say in one or two sentences what changes: no board steps, no tickets or ticket tool, and Claude no longer blocks edits to other people's files. Everyone owns one feature per sprint instead, listed in `ROADMAP.md`. The board, tickets and app files all stay. Ask: "Is the team happy to switch?" Go on only after a clear yes.
3. **If it already says `Mode: basic`** in `WORKFLOW.md` on `main`, say so and stop.
4. **Make the change on its own branch:** update from `main`, then make a branch called `workflow-basic`. Change the first line of `WORKFLOW.md` to `Mode: basic`. Change nothing else in that file.
5. **Carry the plan over.** If `docs/tickets/` has tickets, make sure `ROADMAP.md` lists, for the current sprint, each person's feature and the files they own, taken from their tickets. If there's no `BRIEF.md` and the board has a Brief page, copy the brief into `BRIEF.md`.
6. **Commit, push, open a pull request into `main` and merge it.** Keep the message short: "Switch to basic mode".
7. **Tell the team** what to do next, word for word:
   > We're in basic mode now. Everyone: ask Claude to "update my branch from main", then use the start-of-sprint prompt from the Sprint Guide.

Anyone whose branch isn't updated from `main` is still in guided mode, so check that everyone has done it.
