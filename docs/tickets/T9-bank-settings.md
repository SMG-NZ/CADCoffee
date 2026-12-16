---
id: T9
title: Choose your bank in Settings
sprint: 1
owner: Sam
screens: 4
board: e58, e53
rice: 6, 1, 80, 1
files: js/settings.js, css/settings.css
waits-for: T7
---

Settings shows the right way to set up Top up now for your phone.

- [ ] On an iPhone: the "Shortcut that opens your bank app" box and the 3-step guide
- [ ] On Android: no guide; pick Kiwibank, ANZ, ASB, BNZ or Westpac, or paste a link
- [ ] A pasted link that doesn't start with https:// shows an error

Gives: `CAD.data.shortcut`, `CAD.data.bank`
