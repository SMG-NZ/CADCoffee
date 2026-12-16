---
id: T2
title: Status strip and arrears
sprint: 1
owner: Sam
screens: 1
board: e54, e49
rice: 10, 2, 100, 1
files: js/home.js, css/home.css
waits-for: T1
---

The status card says All good, Running low or what you owe, in words and colour.

- [ ] Above 2 coffees: green strip with a tick and "All good"
- [ ] 2 or fewer: amber strip, "Running low: top up soon" (at 0 the first time: "Top up to get started")
- [ ] Below 0: red strip, "You owe $6 (2 coffees)", using the current price

Gets: `CAD.data.credits`, `CAD.data.price`
