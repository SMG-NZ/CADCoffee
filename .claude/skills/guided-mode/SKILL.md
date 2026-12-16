---
name: guided-mode
description: Switch the whole team back to Diego's guided workflow (board, tickets, guard) after using basic mode. Use when someone says "guided mode", "turn the skills back on" or "use Diego's workflow".
---

# Switch to guided mode

This changes how Claude works for the whole team, so only the merge lead does it.

1. **Check who's asking.** Ask if they're the merge lead. If not, say: "Ask your merge lead to type `/guided-mode`." Stop.
2. **Check it's a team decision.** Say in one or two sentences what changes: Claude follows the board, hands out tickets with the ticket tool, and blocks edits to files your ticket doesn't own. Ask: "Is the team happy to switch?" Go on only after a clear yes.
3. **If it already says `Mode: guided`** in `WORKFLOW.md` on `main`, say so and stop.
4. **Make the change on its own branch:** update from `main`, then make a branch called `workflow-guided`. Change the first line of `WORKFLOW.md` to `Mode: guided`. Change nothing else in that file.
5. **Commit, push, open a pull request into `main` and merge it.** Keep the message short: "Switch to guided mode".
6. **Check the plan fits.** If `docs/tickets/` has no tickets for the current sprint, or what's been built since doesn't match them, say so and run `app-roadmap` to write tickets for the rest of the sprint.
7. **Tell the team** what to do next, word for word:
   > We're in guided mode now. Everyone: ask Claude to "update my branch from main", then type `/app-build` and your name.
