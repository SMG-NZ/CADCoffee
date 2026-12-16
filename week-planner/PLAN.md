# Week planner: the plan

A learning prototype for a family with a shift-working parent. Copied from the team's Week planner whiteboard on 15 Dec 2026: https://claude.ai/artifact/SxtUJcRkB6nP14JXW9VBEG

Made-up family and data only: no real names, schools, addresses or rosters.

## 1. Brief (agreed by the team, 15 Dec 2026)

**In one line:** my user can now plan the family's week, see which lifts nobody can do, and share who's doing each one in one link.

**Intended use:** a learning prototype for a family with a shift-working parent, used on their phones, to plan the week: enter both parents' rosters and the family's activities, spot lifts nobody can do, share who's doing each one by a WhatsApp link, and handle last-minute "I can't make it" changes. It doesn't connect to calendars, email, school apps or WhatsApp, sends nothing by itself, and keeps data only on the phone that made it.

- **The problem:** shift rosters clash with the family's regular and one-off activities. Last-minute changes are the hardest part. The cost is frustration, not money.
- **Who uses it:** everyone: both parents, au pair, grandparents and babysitters. Kids appear in the plan but don't use the app.
- **The one job:** see the week, spot lifts nobody can do, decide who does each one, and tell everyone.
- **The best case:** Sunday evening, under five minutes on the phone: next week's plan link is in the family WhatsApp and nobody is left waiting.
- **How it feels:** painless.
- **Phone or laptop:** phone first. It's a web page that works like an app; nothing to install.

### In (version 1)
- Both parents' rosters: tap each day Normal, Late, On call or RDO
- Regular activities preloaded, editable
- One-off events added by hand, birthdays and holidays too
- Clashes: red until someone takes the lift
- "I'll do it" and "I can't make it"
- Share the week as a WhatsApp link
- This week and next week
- Sunday banner: plan next week

### Later
- Version 2 goal: everyone sees and edits one live plan (logins plus online database)
- Phone reminders
- Link to work timetable: import the Excel roster
- Gmail and Snapp term dates
- Calendar file to subscribe to
- Heja team calendar
- Quick checks: bike park open, wind and tides
- Birthdays and holidays from your calendar, as recurring events

### Out
- Reading or sending WhatsApp messages: you paste the link yourself
- AI inside the app
- Real names, schools or addresses: made-up family, first names only

- **How we'd know it helps:** next week is planned and sent in under five minutes on Sunday evening, and fewer lifts are missed.
- **What's pretend:** made-up family and activities. Nothing syncs: each link is a snapshot you paste into WhatsApp. Saved on the planner's phone only, and the app says so.
- **What could go wrong:** someone opens an old link and thinks a lift is covered, so a child is left waiting. Guard: every plan shows "Made ... by ...", and messages say "Use the newest link".

### The steps
1. Open the app on your phone. On Sunday a banner says: plan next week.
2. Tap each parent's days: Normal, Late, On call or RDO.
3. Check the activities, and add any one-offs.
4. See next week as a grid. Red lifts need someone.
5. Tap "I'll do it", or pick who does each lift.
6. Share the week's link to WhatsApp.
7. Others open the link and tap "I'll do it". A fresh link goes back to the chat.
8. If plans change this week: tap the event, then "I can't make it", and share the message.

## 2. Style (agreed: A, Calm)

Quiet and tidy, like a good roster. Navy header (#1B2A41), off-white background (#F6F7F9), white cards, teal for actions and names (#0F766E, tint #E6F4F1). Red (#D92D20) only for lifts nobody has taken, so clashes stand out. System font. A dark mode can come later.

## 3. Journey (screens)

**Planning next week (the planner's phone)**
1. **This week:** Sunday banner with "Plan next week"; red days need someone. Everything is saved on this phone only.
2. **Rosters:** tap each day for each parent (Normal, Late, On call, RDO). No repeating pattern. Each type uses that person's usual times; hold a day to change just that day's times, the default stays.
3. **Activities:** regular ones come back every week and can be edited; one-offs only appear in their week.
4. **Next week:** lifts by day; a lift is red until someone is on it. "I'll do it" or "Pick who" (lists who's free).
5. **Share:** the whole week is packed into the link, so no server is needed. Open WhatsApp or copy the link. Nothing is sent until you send it.

**Everyone else, and when plans change**
6. **Opened from the link:** in the phone's browser. Tapping makes a fresh link; when the planner opens it, the app asks "Update your plan?" first.
7. **Lift details:** "I can't make it" takes the name off and turns the lift red again.
8. **Ask for help:** a ready-made message with a fresh link; you choose who to send it to.

**Set up once**
9. **Usual times:** each person has day types with a start and finish time, set once as their default. Kids have two: School or Holiday. Example: Alex's Normal is 8am to 5pm, On call 8am to 6pm.

## 4. Roadmap (agreed; the whole team owns every ticket)

1. **Set up (built):** 1 Made-up family · 2 Usual times · 3 Save on this phone
2. **Plan the week (next):** 4 Rosters · 5 Activities · 6 Clash finder · 7 Week grid · 8 Sunday banner
3. **Share:** 9 Week in a link · 10 Share screen · 11 Open the link · 12 Update your plan?
4. **Plans change, then test:** 13 I can't make it · 14 Ask for help · 15 Sunday test (plan and send a made-up week in under five minutes)
5. **After version 1:** 16 Excel roster import (built with a made-up roster), then version 2: one live plan everyone can edit.

## 5. Build status

- **Works (stage 1):** made-up family and three weekly activities; usual times for each person (add, rename or remove day types); saves on this phone only, with "Start again" to restore the made-up family. See `index.html`.
- **Next (stage 2):** tickets 4 to 8.
- **Open:** times for Late shifts, Mia and Nana are blank.
