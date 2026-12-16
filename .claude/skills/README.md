# Skills

Shared Claude skills for the hackathon. Type `/app-and-web-kickstart` to begin. It finds where your team is up to and runs the right step.

| Order | Skill | What it makes |
|---|---|---|
| Start here | `app-and-web-kickstart` | Your team's Whiteboard, then runs the steps below |
| 1 | `app-brief` | What the app is for (page 1) |
| 2 | `app-style` | How it looks (page 2) |
| 3 | `app-journey` | Every screen, and how people move between them (page 3) |
| 4 | `app-roadmap` | The tickets: who builds what, in which files (page 4) |
| 5 | `app-build` | The app itself, one ticket each, then merged (page 5) |
| Helper | `hmn-studio-workflow-render` | Draws what happens behind the screens |

## What to type

| When | Who | Type |
|---|---|---|
| Planning | Merge lead, with the team | `/app-and-web-kickstart` |
| Start of each sprint | Everyone, on their own laptop | `/app-build` I'm Sarah. |
| Ready for the next one | Anyone | Next ticket. |
| Any time | Anyone | Who's doing what, and what's been merged? |
| Every few minutes | Merge lead only | Merge what's ready. |
| Someone moved tickets on the board | Merge lead only | `/app-roadmap` Bring in the new order. |
| After merging | Merge lead, with the team | `/app-roadmap` Write the tickets for the next sprint. |

You can also just say what you want, for example "fix this button".

Skills by [hmn.plus](https://hmn.plus), made for the EDme Hackathon. Shared under the MIT Licence (see the `LICENSE` file in each folder).

## Guided or basic

Diego's skills are switched on by default. A team can switch them off and keep things basic, and switch them back on later. Nothing is lost either way.

| Skill | What it does | Who |
|---|---|---|
| `basic-mode` | Turns the guided skills off for the whole team. Claude follows `docs/basic-workflow.md` instead. | Merge lead |
| `guided-mode` | Turns them back on. | Merge lead |

`WORKFLOW.md` says which mode the team is in.

## Other skills

| Skill | What it does | How to use |
|---|---|---|
| `grill-me` | Claude interviews you, a round of questions at a time, to sharpen a plan or design before you build. | Type `/grill-me` and describe your plan. |
| `grilling` | The interview itself. `grill-me` calls it; Claude may also use it when you ask to be grilled. | Usually via `/grill-me`. |

Both are from [Matt Pocock's skills](https://github.com/mattpocock/skills), used under the MIT Licence (see the `LICENSE` file in each folder).
