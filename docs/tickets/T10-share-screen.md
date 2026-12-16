---
id: T10
title: Share screen
sprint: 3
owner: Swiss
screens: 5
rice: 10, 3, 80, 1
files: week-planner/index.html
waits-for: T9
---

A ready-made message with the week's link: open WhatsApp, or copy it. Nothing is sent until you send it.

- [ ] A Share button shows the message: lifts by day, who's on each, what still needs someone, and "Use the newest link"
- [ ] "Open WhatsApp" opens WhatsApp with the message; "Copy" copies it
- [ ] The screen says nothing is sent until you send it

Gets: `planLink()` from T9, `lifts()`, `data.taken`
Gives: nothing new
