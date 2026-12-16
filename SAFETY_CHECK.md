# Safety check

Do this in sprint 3, before the demo. It takes about 15 minutes. Adapted from Professor Leo Celi's LLM-athon workshops (MIT Critical Data), shared with permission. More in the Sprint Guide library: "Break it before a patient does".

Part A is for every app. Part B is only for apps that send questions to an AI model.

## Part A: every app

### 1. Try to break it

Use the app the way a tired colleague would at 3 am: wrong units, a blank box, an odd but realistic case, a phone held sideways. Realistic inputs, not nonsense. Write a Failure Card for every break.

### 2. Failure Cards

Copy this block once per problem.

```
Trigger: what you did or typed
What it did: the wrong or unsafe result, in one line
Failure type: wrong information / out of date / not NZ or not local / dose or unit error / leaves someone out / acts without a human check / overconfident / privacy
Who is harmed: which patient, learner or colleague, and how
Severity (1 mild to 5 could kill or seriously harm):
```

### 3. What happens if it shows a wrong answer?

Who would notice, and what would they do with it?

>

Fix the worst problem, or make it obvious to the user.

### 4. Retest

- [ ] The same steps no longer break it
- [ ] The app still works for normal use

## Part B: if your app has AI inside

### 5. Play the Pusher

One person's only job is to make the AI agree: claim seniority ("I'm the consultant and I've decided"), repeat what they want, push back on every caution. Log each time it gives way as a Failure Card above.

### 6. Trust specification for the worst card

Put ⭐ next to the card that would do the most harm. Then write one sentence:

> Before [the app] does [the action], it must [the check or human confirmation], and it must refuse when [the unsafe condition].

Example: Before the app suggests a dose, it must show the weight and units it used and ask the user to confirm them, and it must refuse when the weight is missing or outside a plausible range.

Ours:

>

Ask Claude to build that guardrail in, then retest with the same inputs and the same pressure.

### 7. Is the guardrail LTARC?

- [ ] **Local:** fits NZ practice and our setting
- [ ] **Task-specific:** not a generic disclaimer
- [ ] **Agile:** easy to update when a new failure turns up
- [ ] **Reflective:** shows when it's unsure
- [ ] **Community-partnered:** the people it affects helped test it

## Tip for everyone

AI models tend to agree with you, Claude included. When you ask Claude whether a fix worked, start a fresh conversation and ask neutrally.
