---
name: app-style
description: Choose how the app looks and feels, as live examples on page 2 (Style) of the team's Whiteboard. Step 2 of app-and-web-kickstart. Use when a team is ready for a mood board, colours or components, or wants to change the look.
---

# App style

Page 2 is the mood board. It decides the look once, so every screen matches and nobody has to argue about colours in the middle of a sprint. Read the Brief page first. If it isn't agreed, go back to app-brief.

## 1. Ask two things

1. "Is there an app, a place or a brand whose look you'd like to borrow from?" They can paste a screenshot or a link.
2. "Is there anything it must not look like?"

Borrow a mood, never a logo. Don't use Health NZ, hospital or company branding unless the team owns it, because the app could be mistaken for an official one.

## 2. Show two looks

Build two clearly different looks from the Brief's three words, and put them side by side on the page. Each one is a single small live screen: a real step from the Brief, with a heading, some text, a main button and one card.

Make them different in mood, not only in colour, for example calm and spacious against bold and quick. Avoid the usual AI look of purple gradients, glassy cards and everything centred. Choose a style that suits these people and this job.

Ask which one they like, or which parts of each. If they mix the two, build the mix and show it.

## 3. Write the page

Once they've chosen, the page holds:
1. **The look,** in one sentence, and the live screen they chose. Move the other one to the bottom, marked "Not chosen".
2. **Colours.** Up to five, each with its job (background, text, main button, highlight, warning) and its code.
3. **Type.** One or two fonts from Google Fonts, with the sizes for headings, text and small text. Text is never smaller than 16 px on a phone.
4. **The parts.** Live examples of everything the screens will need: the main button, second button, card, form field, message and error. Show how each looks when it's selected, turned off or wrong.
5. **Icons.** Simple drawn ones. No emojis.
6. **Easy to use.** Text contrast of at least 4.5 to 1 (work it out, don't guess), buttons at least 44 px high, and nothing shown by colour alone.

A live example on the board holds at most about 16,000 characters and can't load anything from the internet. Keep each one small, and draw images as simple inline SVG. Google Fonts won't load there, so the board shows a similar standard font. Say so on the page.

## 4. Save it for the build

Write the colours, fonts, sizes and parts as one stylesheet in `css/style.css`, using CSS variables for the colours. Every screen and the finished app use this file, so the look is only written once.

## 5. Finish

Ask whether the whole team is happy with the look. After a yes, record it in `BOARD.md` and go on to app-journey.
