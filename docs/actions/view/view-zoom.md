# Zoom the canvas

Object: view. Back to the [view actions](README.md).

## What it does

The user zooms in or out on a canvas.

## Human way

Verdict: yes.

- `Ctrl` or `Cmd` with the wheel zooms about the cursor. Toolbar zoom buttons disable at both limits. [bar-canvas-navigation](../../ui-mocks/canvas/bar-canvas-navigation/), [PRD §9.2 The canvas](../../PRD.md#92--the-canvas).

## Program way

Verdict: yes.

- `setZoom`, `zoomBy`. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.2 The canvas](../../PRD.md#92--the-canvas): zoom is clamped to 0.15 to 3 in every path.
- [PRD §11 The API](../../PRD.md#11--the-api): a non-numeric argument throws.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../PRD.md#81--shape), [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).
- [PRD §9.7 Where a sender's view lands](../../PRD.md#where-a-senders-view-lands-on-a-recipients-panels): the camera is a stored rectangle refitted to the recipient's viewport.

## Open points

None found in the PRD.
