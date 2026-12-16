---
id: T1
title: Log a coffee
sprint: 1
owner: Sam
screens: 1
board: e54, e49
rice: 10, 3, 100, 1
files: js/home.js, css/home.css
waits-for: T0
---

Home shows how many coffees are left, and Had a coffee takes one off.

- [ ] Home shows coffees left as one big number, 0 the first time
- [ ] Tapping Had a coffee takes off 1, and the number changes straight away
- [ ] After reloading the page, the number is still there

Gets: `CAD.data.credits`
Gives: `CAD.data.credits` minus 1, a log entry `{ type: "coffee", n: -1, at }`, and `CAD.data.undo` holding what it was before
