---
id: T11
title: Open the link
sprint: 3
owner: Swiss
screens: 6
rice: 8, 3, 80, 1
files: week-planner/index.html
waits-for: T10
---

Someone opens the link in their phone's browser, sees the week, and can tap "I'll do it", which makes a fresh link to send back.

- [ ] Opening a link with `#plan=` shows that week, with "Made ... by ..." at the top
- [ ] It doesn't change the plan saved on that phone
- [ ] "I'll do it" on a lift makes a fresh link to send back

Gets: the packed plan from the link (T9)
Gives: a fresh link from `planLink()` with the new name on the lift
