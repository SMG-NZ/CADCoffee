---
id: T7
title: Week grid
sprint: 2
owner: Swiss
screens: 4
rice: 10, 3, 80, 1
files: week-planner/index.html
waits-for: T6
---

Next week's lifts by day, each red until someone takes it, with "I'll do it" and "Pick who".

- [ ] The Week tab shows each day with its lifts
- [ ] A lift is red until someone is on it, then shows their name in teal
- [ ] "Pick who" lists only the people free for that lift; "I'll do it" asks who you are once
- [ ] It's saved on this phone

Gets: `lifts()` and `whoFree(lift)` from T6
Gives: who's taken each lift, in `data.taken[lift.key] = name`, and who's using this phone in `data.me`
