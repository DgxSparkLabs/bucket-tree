# Set how children are laid out (row or column)

Object: bucket, intent: look and layout. Back to the [look and layout actions](README.md).

## What it does

The user chooses whether the children of a bucket sit in a row or in a column.

## Human way

Verdict: yes.

- The ribbon button reads `Flow: row` or `Flow: column`. [card-bucket](../../../ui-mocks/cards/card-bucket/), [PRD §9.1 The card](../../../PRD.md#91--the-card).

## Program way

Verdict: partly (via `setLayout`, `getLayout`, `toggleLayout`).

- `setLayout`, `getLayout`, `toggleLayout` are listed under VIEW in [PRD §11 The API](../../../PRD.md#11--the-api). §11 does not say what they set or which bucket they act on.

## Rules

- [PRD §8.1 Shape](../../../PRD.md#81--shape): `render.layout` is `row` or `column`.
- [PRD §11 The API](../../../PRD.md#11--the-api): an unknown argument throws.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: it changes what a save writes to the board, so it enters the undo stack ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). In a live session, undo reverts a field only if it still holds what you wrote ([PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people)).

## Open points

- §11 gives the three members no signature. Which field they set, and whether they act on one bucket, is not stated. [PRD §8.6 The field schema](../../../PRD.md#86--the-field-schema) names `setLayout` as a merge on the `render` fields.
- The PRD gives the ribbon control no mock of its own.
