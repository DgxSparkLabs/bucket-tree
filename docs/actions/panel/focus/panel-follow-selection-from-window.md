# Follow the selection from a popped-out window

Object: panel, intent: focus. Back to the [focus actions](README.md).

## What it does

The user chooses whether selecting a bucket in a popped-out panel moves the canvas of the main window to it.

## Human way

Verdict: yes.

- The PRD paragraph names the toggle `follow selection` and no place for it. The mock README names it too. A per-window toggle, `follow selection`. [bar-popped-out-window](../../../ui-mocks/live-session/bar-popped-out-window/), [PRD §10, bold paragraph *Within one origin, one window writes at a time*, line 3481 under *After a merge*](../../../PRD.md#after-a-merge-the-user-is-told-what-it-cost).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §10, bold paragraph *Within one origin, one window writes at a time*, line 3481 under *After a merge*](../../../PRD.md#after-a-merge-the-user-is-told-what-it-cost): selecting in a popped-out panel moves the main canvas only if the toggle is on.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: it is view state.

## Open points

- The place of the toggle is open: the PRD names it and does not draw it (mock README).
