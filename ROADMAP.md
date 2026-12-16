# Roadmap

_The plan is made on the Roadmap page of the team's board (the link is in `BOARD.md`). This file is a copy, filled in by the `app-roadmap` skill. Change the board first, then copy the change here._

The work is split into tickets, kept in `docs/tickets/`. Each ticket has **one owner and its own files**. Sam is the only builder and the merge lead.

## Intended use (copied from the Brief page)

> A personal tracker for one staff member to count their own prepaid credits for the work coffee machine, on their own phone. It is a record only: it takes no payments, holds no bank details and shares nothing with anyone. Learning prototype, not medical.

**Goal for the day:** our user can now log every coffee, top up, and always know how many coffees they have or what they owe.

## Sprint 0: The shell

| Ticket | Feature | Owner | Files / folder |
|--------|---------|-------|----------------|
| T0 | The shell: four screens click through as plain boxes; data saved on this phone | Sam | `index.html`, `css/style.css`, `js/app.js`, `js/data.js`, `js/home.js`, `js/topup.js`, `js/history.js`, `js/settings.js`, `js/bank.js` |

## Sprint 1: Get it working

In the order from the board (score in brackets).

| Ticket | Feature | Owner | Files / folder | When |
|--------|---------|-------|----------------|------|
| T1 | Log a coffee (30) | Sam | `js/home.js`, `css/home.css` | Now |
| T3 | Top up (24) | Sam | `js/topup.js`, `css/topup.css` | Next |
| T2 | Status strip and arrears (20) | Sam | `js/home.js`, `css/home.css` | Next |
| T4 | Top up with a wrong number (20) | Sam | `js/topup.js`, `css/topup.css` | Later |
| T5 | Undo (10) | Sam | `js/home.js`, `css/home.css` | Later |
| T6 | History (8) | Sam | `js/history.js`, `css/history.css` | Later |
| T7 | Price and pack size (6) | Sam | `js/settings.js`, `css/settings.css` | Later |
| T8 | Top up now opens your bank (6) | Sam | `js/bank.js`, `js/home.js` | Later |
| T9 | Choose your bank in Settings (4.8) | Sam | `js/settings.js`, `css/settings.css` | Later |

## Sprint 2: Watch someone try it

Tickets come from what testers get stuck on. Not written yet.

## Sprint 3: Polish and present

| Ticket | Feature | Owner | Files / folder |
|--------|---------|-------|----------------|
| T10 | Safety check and demo | Sam | `SAFETY_CHECK.md`, `PROJECT_STATE.md` |

## Not today

- Coffees per week, saving a copy of the history (Later list in the Brief)
- One shared count across phones, logins, payments, notifications (need a server or bank details)
