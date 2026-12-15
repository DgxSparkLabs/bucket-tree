# Reset the view

Object: view. Back to the [view actions](README.md).

## What it does

The user returns the canvas to zoom 1 at its starting position.

## Human way

Verdict: yes.

- `Reset view` in the canvas toolbar. [bar-canvas-navigation](../../ui-mocks/canvas/bar-canvas-navigation/), [PRD §9.2 The canvas](../../PRD.md#92--the-canvas).

## Program way

Verdict: yes.

- `resetView`. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.2 The canvas](../../PRD.md#92--the-canvas): reset means zoom 1 at pan 24,24, not the origin.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../PRD.md#81--shape), [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

None found in the PRD.
