# CADCoffee

> A personal tracker for your prepaid coffee credits at the work machine: tap once per coffee, see what's left, and see what you owe. Learning prototype.

## The problem

You buy credits for the work coffee machine, forget to top up, lose track, and end up owing.

## What it does

- One big number: coffees left (or in arrears, shown in dollars)
- Had a coffee takes off 1; Top up adds your usual pack; Undo puts back the last one
- In arrears, Top up now opens your bank (iPhone Shortcut, or a bank website on Android)
- History of the last 10, and Settings for price, pack size and bank
- Everything is saved on your phone only. No logins, no payments, no bank details

## How to see it

- **Live link:** https://smg-nz.github.io/CADCoffee/ (updates about a minute after each merge into `main`). On an iPhone, open it in Safari and choose Share → Add to Home Screen.
- **Your branch:** not published. Open `index.html` on your laptop to try it.
- **Android view on a laptop:** add `#android` to the end of the link.

**First time only:** in this repo go to Settings → Pages, and set Source to "GitHub Actions". On a free GitHub plan the repo must be public for the link to work.

## Team

| Name | Role | Branch |
|------|------|--------|
| Sam | Builder and merge lead | `claude/project-thread-j6cupj` |

## Key files

| File | What it's for |
|------|---------------|
| `BOARD.md` | The link to your team's Whiteboard, and which pages are agreed. |
| `AGENTS.md` | Rules Claude follows in this project. Read once. `CLAUDE.md` points to it. |
| `WORKFLOW.md` | Guided (Diego's skills, the default) or basic. The merge lead switches with `/basic-mode` or `/guided-mode`. |
| `docs/basic-workflow.md` | The rules Claude follows in basic mode. |
| `ROADMAP.md` | What we're building each sprint and who owns what. A copy of the board's Roadmap page. |
| `docs/tickets/` | One file per job: who owns it, which files it uses, and how to check it works. |
| `PROJECT_STATE.md` | What works, what's broken, what's next. Updated each sprint. |
| `.claude/skills/` | Shared Claude skills for the hackathon. |
| `.github/workflows/publish.yml` | Publishes the app to GitHub Pages when `main` changes. Don't edit. |
| `docs/health-nz-ai-guidance.md` | Summary of Health NZ guidance on using generative AI. Read before you start. |
| `ideas/` | Idea starters for teams, medical and non-medical. |
| `docs/building-a-good-tool.md` | Tips for scoping a useful, safe tool, and common pitfalls. |
| `docs/github-in-5-minutes.html` | Interactive 5-minute tutorial on GitHub teamwork (branch, commit, push, pull request, merge). Download it and double-click to open in your browser. |
| `docs/prototype-vs-product.md` | Why a working prototype isn't yet a safe clinical product. Read before your demo. |

Built at the EDme Hackathon, Christchurch.
