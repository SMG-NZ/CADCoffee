---
id: T5
title: Undo
sprint: 1
owner: Sam
screens: 1
board: e54, e49
rice: 10, 1, 100, 1
files: js/home.js, css/home.css
waits-for: T1
---

Undo puts back the last coffee or top-up.

- [ ] After Had a coffee, Undo puts the number back and removes it from the history
- [ ] After a top-up, Undo takes it off again
- [ ] Undo is greyed out when there's nothing to undo

Gets: `CAD.data.undo`
