# Centre the view on a bucket

Object: selection. Back to the [selection actions](README.md).

## What it does

The user brings a bucket to the middle of the canvas.

## Human way

Verdict: yes.

- Key `F`. Click an Outline row. `centre on card` in the References panel. [PRD §9.11 Keyboard](../../PRD.md#911--keyboard), [PRD §9.3 The Outline panel](../../PRD.md#93--the-outline-panel), [panel-references](../../ui-mocks/references/panel-references/).

## Program way

Verdict: partly (via `focusNode`).

- `focusNode(id)`. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.3 The Outline panel](../../PRD.md#93--the-outline-panel): clicking a row selects the bucket and moves the canvas to it.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../PRD.md#81--shape), [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

- §11 lists `focusNode` and does not say whether it centres or scopes a canvas.
