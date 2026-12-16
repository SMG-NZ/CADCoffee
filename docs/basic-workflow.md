# Basic workflow

Used when `WORKFLOW.md` says `Mode: basic`. Everything in `AGENTS.md` under "Who you're working with", "How to build", "How the app is published", "Planning and safety", "PROJECT_STATE.md" and "Safety" still applies. This file replaces the board, tickets and ticket tool.

## In basic mode

- Don't use the `app-` skills or `hmn-studio-workflow-render`, and don't run `tickets.mjs`, unless the person asks for them by name.
- The plan lives in `BRIEF.md` (what we're building and for whom) and `ROADMAP.md` (features, owners and files each sprint). Read both before starting work. If the board was used earlier, its copies in `docs/design/` are still useful.
- If `BRIEF.md` is missing, help the team write a one-page brief: the one-line idea, the user, the one feature ("My user can now ___"), what they'll cut, and one thing to show at demos.
- Before building, make sure `ROADMAP.md` or `BRIEF.md` has an intended use statement.

## Who owns what

- Each person owns one feature per sprint, listed in `ROADMAP.md` with its files or folder.
- Only change files this person owns. If a change needs someone else's file, say so first and suggest they ask its owner. For a shared file (`index.html`, `css/style.css`, `js/app.js`, `js/data.js`), ask the merge lead.
- The merge lead fills in `ROADMAP.md` at the start, builds the shared files first if needed, and merges.

## Git

- Each person works on their own branch, named `sprint<N>-<name>` (e.g. `sprint1-sarah`). Never commit directly to `main`.
- Commit often, with short messages that say what changed. Push to keep your work safe. Branches aren't published; the live link updates once your work is merged into `main`.
- In the last 10 minutes of each sprint, open a pull request into `main` with a two-line summary. The merge lead merges them one at a time.
- Before starting a new sprint, update your branch from `main`.
- If there's a merge conflict, stop and explain it plainly before changing anything.

## Start-of-sprint prompt (from the Sprint Guide)

> Read CLAUDE.md, BRIEF.md, ROADMAP.md and PROJECT_STATE.md. I'm [name] and this sprint I own [feature]. Update from main, then make my branch sprint[number]-[name]. Tell me your plan in three short steps before you start.
