# Dock a popped-out panel back

Object: panel, intent: open and close. Back to the [open and close actions](README.md).

## What it does

The user brings a popped-out panel back into the main window.

## Human way

Verdict: yes.

- The control name `Dock back` comes from the mock README. The PRD paragraph names no control. `Dock back` on the strip of the popped-out window. [bar-popped-out-window](../../../ui-mocks/live-session/bar-popped-out-window/), [PRD §10, bold paragraph *Within one origin, one window writes at a time*, line 3481 under *After a merge*](../../../PRD.md#after-a-merge-the-user-is-told-what-it-cost).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §10, bold paragraph *Within one origin, one window writes at a time*, line 3481 under *After a merge*](../../../PRD.md#after-a-merge-the-user-is-told-what-it-cost): a popped-out panel is a view, not a replica.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: it changes the layout, which has its own undo ([PRD §9.4 Panels and layout](../../../PRD.md#94--panels-and-layout)).

## Open points

- None found in the PRD.
