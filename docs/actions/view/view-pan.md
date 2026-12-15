# Pan the canvas

Object: view. Back to the [view actions](README.md).

## What it does

The user moves the view across the canvas.

## Human way

Verdict: yes.

- Wheel pans vertically. `Shift` with wheel pans sideways. Middle button drag, or left button on empty background. [bar-canvas-navigation](../../ui-mocks/canvas/bar-canvas-navigation/), [PRD §9.2 The canvas](../../PRD.md#92--the-canvas).

## Program way

Verdict: yes.

- `pan`. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.2 The canvas](../../PRD.md#92--the-canvas): pan is unclamped. A `Fit` button fades in when no card is in view.
- [PRD §9.2 The canvas](../../PRD.md#92--the-canvas): panning never changes the selection.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../PRD.md#81--shape), [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

None found in the PRD.
