---
id: T0
title: The shell
sprint: 0
owner: Sam
screens: 1, 2, 3, 4
board: e54, e55, e57, e58
files: index.html, css/style.css, js/app.js, js/data.js, js/home.js, js/topup.js, js/history.js, js/settings.js, js/bank.js
waits-for: -
---

The four screens can be clicked through as plain boxes, so every other ticket can start.

- [ ] Opening `index.html` shows Home as a plain box with its name, "Learning prototype" and a Next button
- [ ] Next steps through Home, Top up, History and Settings, and back to Home
- [ ] `js/data.js` loads and saves the data on this phone, starting at 0 coffees, $3 a coffee and a pack of 10

Gives: `CAD.data` = { credits, price: 3, pack: 10, shortcut: "Open bank", bank: "", log: [], undo: null }, `CAD.save()`, and `CAD.go("home" | "topup" | "history" | "settings")`
