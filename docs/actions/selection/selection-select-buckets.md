# Select buckets

Object: selection. Back to the [selection actions](README.md).

## What it does

The user selects one bucket, adds to the selection, or selects a range.

## Human way

Verdict: yes.

- Click a bucket. Toggle-click adds or removes one. Range-click selects everything between the anchor and the click. [indicator-canvas-selection](../../ui-mocks/canvas/indicator-canvas-selection/), [PRD §9.2 Selection and moving](../../PRD.md#building-a-selection-and-moving-it).
- Click an Outline row. It selects the bucket and moves the canvas to it. [panel-outline](../../ui-mocks/outline/panel-outline/), [PRD §9.3 The Outline panel](../../PRD.md#93--the-outline-panel).

## Program way

Verdict: yes.

- `select(id)`, `selected()`. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.2 Selection and moving](../../PRD.md#building-a-selection-and-moving-it): range order is the flattened visible order. A range across a collapsed container takes the container only.
- [PRD §9.2 Selection and moving](../../PRD.md#building-a-selection-and-moving-it): there is one selection, shared by every panel.
- [PRD §9.2 The canvas](../../PRD.md#92--the-canvas): panning never changes the selection.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../PRD.md#81--shape), [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).
- Each person's selection is shown to others as presence, never merged ([PRD §10 Presence](../../PRD.md#presence)).

## Open points

- §11 gives no argument form for toggle or range selection.
