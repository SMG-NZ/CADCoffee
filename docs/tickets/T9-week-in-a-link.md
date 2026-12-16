---
id: T9
title: Week in a link
sprint: 3
owner: Swiss
screens: 5
rice: 10, 3, 80, 1
files: week-planner/index.html
waits-for: -
---

Pack next week's plan into one link, with "Made ... by ..." on it, so no server is needed.

- [ ] On the Week tab, "Make the week's link" makes a link with the whole plan packed in
- [ ] It shows "Made <day and time> by <name>", and the link itself
- [ ] Making it again makes a fresh link with a new time

Gets: `data` (people, roster, activities, oneoffs, taken) and `data.me`
Gives: `planLink()` returns the link; the packed plan is in the link after `#plan=`, with `made` (time) and `by` (name)
