# Fit the whole board in view

Object: view. Back to the [view actions](README.md).

## What it does

The user zooms and pans so the whole board is visible.

## Human way

Verdict: yes.

- `Fit` in the canvas toolbar. It also fades in by itself when the user is lost. [bar-canvas-navigation](../../ui-mocks/canvas/bar-canvas-navigation/), [notice-canvas-empty-states](../../ui-mocks/canvas/notice-canvas-empty-states/), [PRD §9.2 The canvas](../../PRD.md#92--the-canvas).

## Program way

Verdict: yes.

- `fitView`. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.2 The canvas](../../PRD.md#92--the-canvas): fit insets by 48px and does nothing when the canvas measures zero.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../PRD.md#81--shape), [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

None found in the PRD.
