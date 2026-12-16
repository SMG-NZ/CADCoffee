---
id: T6
title: Clash finder
sprint: 2
owner: Swiss
screens: 4
rice: 10, 3, 80, 1
files: week-planner/index.html
waits-for: T4, T5
---

For each lift next week, work out who's free, and show in red the ones nobody can do.

- [ ] A Week tab lists next week's lifts (regular and one-off activities), day by day
- [ ] Under each lift, the grown-ups who are free at that time
- [ ] A lift nobody can do is red, and says "Nobody free"

Rule: a parent is busy if the lift's time is inside that day's roster times (from Usual times). A day with no roster, or no times, counts as free. Mia and Nana count as free for now (they have no roster yet). Kids never do lifts.

Gets: `data.roster`, `data.people[].types`, `data.activities`, `data.oneoffs`
Gives: `lifts()` (next week's lifts, each `{key, iso, day, time, who, what}`) and `whoFree(lift)` (names)
