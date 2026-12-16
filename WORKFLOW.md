Mode: guided

# Which workflow this team uses

- **guided** (the default): Diego's skills run the day. A shared Whiteboard, small tickets with one owner each, and a guard that stops Claude changing other people's files. Start with `/app-and-web-kickstart`.
- **basic**: no board, tickets or guard. One feature per person per sprint, planned in `BRIEF.md` and `ROADMAP.md`. Rules in `docs/basic-workflow.md`.

Only the merge lead changes the mode, with `/basic-mode` or `/guided-mode`. Claude reads the first line of this file, so keep it as `Mode: guided` or `Mode: basic`.
