---
id: T4
title: Rosters
sprint: 2
owner: Swiss
screens: 2
rice: 10, 3, 100, 1
files: week-planner/index.html
waits-for: -
---

Tap each parent's days through Normal, Late, On call and RDO for next week.

- [ ] A Rosters tab shows next week, Mon to Sun, for Alex and Jo
- [ ] Tapping a day cycles that person's day types, and shows its usual times
- [ ] It's saved on this phone, and still there after reloading

Gets: each parent's day types and usual times, from `data.people[].types`
Gives: next week's roster, in `data.roster[personId][weekday] = typeId`
