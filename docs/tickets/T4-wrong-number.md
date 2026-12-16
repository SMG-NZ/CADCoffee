---
id: T4
title: Top up with a wrong number
sprint: 1
owner: Sam
screens: 2b
board: e56, e51
rice: 10, 1, 100, 0.5
files: js/topup.js, css/topup.css
waits-for: T3
---

A wrong number is caught before anything is added.

- [ ] 0, a blank or more than 50 shows "Enter a number from 1 to 50", with an icon, and adds nothing
- [ ] Cancel goes back to Home and changes nothing
