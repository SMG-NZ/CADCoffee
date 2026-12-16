# Project state

Updated by the merge lead at the end of each sprint, after merging.

**Last updated:** 16 Dec 2026, after sprint 1 was built (T0 to T9), not yet merged into `main`

The app is **CADCoffee**: a personal tracker for prepaid coffee credits at the work machine. Learning prototype. Board link in `BOARD.md`.

## What works (checked in Chrome at phone size)

- Home: coffees left as a big number; Had a coffee takes off 1; saved on this phone after reloading
- Status strip: green All good, amber Running low (or "Top up to get started" the first time), red "You owe $6 (2 coffees)"
- Top up: filled in with the usual pack; a wrong number (0, blank, over 50) is caught; in arrears it explains what's paid off first
- Undo: puts back the last coffees or top-ups, up to 10 steps
- History: last 10, newest first; "No coffees yet" when empty
- Settings: price and pack size, with errors for silly numbers; iPhone Shortcut name and guide; Android bank list or own link (add `#android` to the link to try it)

## Not checked yet

- On a real iPhone: that Top up now runs the "Open bank" Shortcut
- On a real Android phone: that Top up now opens the bank website
- Times in History on a phone in NZ time (the test computer runs on UTC)

## Next steps

- Merge into `main`, then open the live link on your phone and add it to the home screen
- Sprint 2: use it for a few days and note where it gets in the way
- Sprint 3: T10 Safety check and demo

## Sprint log

| Sprint | Merged by | Summary |
|--------|-----------|---------|
| 1      |           | Stage 1: made-up family, usual times, save on this phone (PR 2) |
| 2      | Swiss     | Stage 2: rosters, activities, clash finder, week grid, Sunday banner (PRs 3 to 11, with Greg's 8 and 9) |
| 3      |           |         |
