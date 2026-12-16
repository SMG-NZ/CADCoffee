---
id: T8
title: Top up now opens your bank
sprint: 1
owner: Sam
screens: 1
board: e54, e49
rice: 6, 2, 50, 1
files: js/bank.js, js/home.js
waits-for: T2
---

In arrears, Top up now opens your bank app or website.

- [ ] The Top up now tile is red and works only when you're in arrears
- [ ] On an iPhone it runs the Shortcut named in Settings ("Open bank")
- [ ] On Android it opens the bank website chosen in Settings

Gets: `CAD.data.shortcut`, `CAD.data.bank`
