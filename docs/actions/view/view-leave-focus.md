# Go back to the whole board

Object: view. Back to the [view actions](README.md).

## What it does

The user ends the focus of a canvas panel.

## Human way

Verdict: yes.

- Click a crumb, or the board name (the first crumb), or `⋮ › Focus › Whole board`. [header-canvas](../../ui-mocks/canvas/header-canvas/), [PRD §9.2 Scoping a canvas](../../PRD.md#scoping-a-canvas-to-a-subtree).

## Program way

Verdict: no.

None yet — gap. `focusNode` is listed under VIEW with no signature, so §11 does not say whether it can end a panel focus. [PRD §11 The API](../../PRD.md#11--the-api)

## Rules

- [PRD §9.2 Scoping a canvas](../../PRD.md#scoping-a-canvas-to-a-subtree): crumbs are the way back. There is no Back control.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../PRD.md#81--shape), [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

- No API member is stated to clear a panel focus. `focusNode` has no signature in §11.
