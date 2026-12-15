# Clear the selection

Object: selection. Back to the [selection actions](README.md).

## What it does

The user deselects everything.

## Human way

Verdict: yes.

- `Escape` when no modal, popover, drag or text field is on top. [PRD §9.1 Escape and layers](../../PRD.md#escape-and-the-layers-it-resolves-against).

## Program way

Verdict: partly (via `select`).

- `select` is listed in §11 with no argument form, so how to clear the selection is not stated. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.1 Escape and layers](../../PRD.md#escape-and-the-layers-it-resolves-against): Escape resolves modal, popover, drag, text field, then the board.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../PRD.md#81--shape), [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

- §11 does not say how to clear the selection.
