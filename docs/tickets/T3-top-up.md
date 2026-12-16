---
id: T3
title: Top up
sprint: 1
owner: Sam
screens: 2
board: e55, e50
rice: 10, 3, 80, 1
files: js/topup.js, css/topup.css
waits-for: T0
---

Tap Top up, check the number of coffees, and add them.

- [ ] The box is filled in with your usual pack (10)
- [ ] Add coffees adds them and goes back to Home with the new count
- [ ] In arrears, a note says what's paid off first: "You owe 2 coffees. After a pack of 10 you'll have 8 left."

Gets: `CAD.data.pack`, `CAD.data.credits`
Gives: `CAD.data.credits` plus the number, a log entry `{ type: "topup", n, at }`, and `CAD.data.undo`
