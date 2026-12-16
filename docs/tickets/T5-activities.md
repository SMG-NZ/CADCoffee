---
id: T5
title: Activities
sprint: 2
owner: Swiss
screens: 3
rice: 10, 2, 100, 1
files: week-planner/index.html
waits-for: -
---

Check the regular activities and add one-offs for next week.

- [ ] An Activities tab lists the regular activities, and each can be edited or removed
- [ ] "+ Add" makes a regular activity (day, time, who, what)
- [ ] A one-off has a date, and only shows in that week
- [ ] It's saved on this phone, and still there after reloading

Gets: the family, from `data.people`
Gives: regular activities in `data.activities[] = {day, time, who, what}`; one-offs in `data.oneoffs[] = {date: 'YYYY-MM-DD', time, who, what}`
