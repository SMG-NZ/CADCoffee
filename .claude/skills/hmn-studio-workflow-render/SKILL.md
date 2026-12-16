---
name: hmn-studio-workflow-render
description: Draw a process as an hmn.plus Studio workflow map for the Whiteboard - one lane per person, AI or system, with steps, decisions and approvals. Used by app-journey to show what happens behind the screens.
---

# Studio workflow map

Draws a process the way hmn.plus Studio shows it: one lane for each person, AI or system, cards for steps, diamonds for decisions, and an APPROVE chip wherever a person has to say yes.

## 1. Agree the process in words

Ask only for what's missing:
- What starts it?
- Who or what does each step: a person, an AI, or a system?
- Where is there a decision, and what is each answer called?
- Where does a person have to approve something, and how are they told?

Don't invent apps, people or steps. List anything you had to assume, and mark it Suggested. If an AI does something that affects a person, ask who checks it.

## 2. Write it as a file

Save it as `docs/design/workflow.json`:

```json
{
  "name": "Shift swap",
  "actors": [
    {"id": "reg", "type": "human", "name": "Registrar"},
    {"id": "lead", "type": "human", "name": "Rota lead"},
    {"id": "ai", "type": "ai_agent", "name": "Swap checker"},
    {"id": "sys", "type": "system_app", "name": "Rota system"}
  ],
  "nodes": [
    {"id": "s", "type": "start_event", "name": "Swap requested", "lane": "reg"},
    {"id": "c", "type": "task", "task_kind": "ai", "name": "Check hours and rest rules", "lane": "ai"},
    {"id": "g", "type": "gateway", "name": "Swap allowed?", "lane": "sys"},
    {"id": "a", "type": "task", "task_kind": "human", "name": "Approve the swap", "lane": "lead",
     "hitl": {"kind": "approval", "channel": "email", "recipient": "Rota lead"}},
    {"id": "n", "type": "end_event", "name": "Told why not", "lane": "reg"},
    {"id": "u", "type": "task", "task_kind": "system", "name": "Update the rota", "lane": "sys"},
    {"id": "e", "type": "end_event", "name": "Both people told", "lane": "sys"}
  ],
  "flows": [
    {"from": "s", "to": "c"}, {"from": "c", "to": "g"},
    {"from": "g", "to": "a", "label": "Yes"}, {"from": "g", "to": "n", "label": "No"},
    {"from": "a", "to": "u", "label": "Approved"}, {"from": "u", "to": "e"}
  ]
}
```

- **actors** are the lanes. `type` is `human`, `ai_agent`, `system_app` or `service`.
- **nodes** are the steps. `type` is `start_event`, `task`, `gateway` (a decision) or `end_event`. Every one needs a `lane`. A task also has a `task_kind`: `human`, `ai` or `system`.
- **hitl** is for a step where the process waits for a person. `kind` is `approval`, `send` or `receive`.
- **flows** are the arrows. Use `label` for the answer to a decision, and `"loopBack": true` for an arrow that goes back.

Keep it to about ten steps. Split a longer process into two maps.

## 3. Draw it and put it on the board

```
node .claude/skills/hmn-studio-workflow-render/studio_map.mjs docs/design/workflow.json > /tmp/map.html
```

It prints the size, and the width and height to use. If it says there's a problem in the file, fix that and run it again. Then add the contents of `/tmp/map.html` to the Journey page as a live page (an `html` element) at that width and height, exactly as they are.

Check that every step sits in the lane of whoever does it, and that every arrow ends at a step.

To change the map, edit `workflow.json` and draw it again. Never edit the drawing.

The map style is from hmn.plus Studio. Please don't recolour it.
