---
name: app-journey
description: Turn the brief and style into screens joined by arrows, plus a map of what happens behind them, on the board's Journey page. Step 3 of app-and-web-kickstart. Use for mockups, screens or user flow.
---

# App journey

Page 3 shows every screen and how people move between them. It's where the team should spend the most time, because what's on this page is exactly what gets built. Read the Brief and Style pages first. If either isn't agreed, go back to it.

## 1. Agree the steps in words

Turn the Brief's numbered steps into a list of screens. Aim for three to five. For each one, write:
- what the person sees, and the one main thing they do
- the words on the main button, and where it goes
- what could go wrong here: nothing to show yet, something left out, or a wrong entry

Show the list in chat and ask: "What's missing, and what could we drop?" Draw nothing until they're happy with it.

## 2. Draw the screens

Build one small live page per screen, using `css/style.css` and the parts from the Style page. Use realistic, made-up names and numbers.

- **Use one size,** the phone or laptop the Brief chose. Phone frames are 260 wide and 540 high. Laptop frames are 512 wide and 380 high.
- **Put them in a row, left to right,** 164 apart, each with a short numbered title above it.
- **Join them with arrows** labelled with the button people tap. Arrows can't attach to a live page, so put a plain white rectangle of the same size and position behind each screen, and join those.
- **Show choices as diamonds** with a question, and an arrow for each answer. Use a dashed arrow for going back.
- **Include what happens when it goes wrong,** at least once: the empty screen, or the error message.
- **Every screen after the first has a way back.**
- Each screen holds at most about 16,000 characters. Put in only the styles it uses.

## 3. Draw what happens behind the screens

Below the screens, add the process map: the steps that people, AI and systems would do behind the app. Load **hmn-studio-workflow-render** and follow it.

Label it "How this would run for real". In the prototype these steps are pretend, so add a short note saying which ones.

Skip the map if nothing happens behind the screens, as in most games.

## 4. Go through it together

Put one screen in the chat, then ask the team to open the board and walk through it as the person in the Brief. Ask:
1. "Where would a tired person get stuck?"
2. "What would you take away?"
3. "Is every word something you'd really say?"

Make the changes on the board. Keep going until they stop finding things.

## 5. Save it for the build

Save each agreed screen as `docs/design/<number>-<name>.html`. The build starts from these files, so the app matches the board.

## 6. Finish

Ask whether the whole team agrees with the page. After a yes, record it in `BOARD.md` and go on to app-roadmap.
