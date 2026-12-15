# Clear the colour of buckets

Object: meaning, intent: apply to buckets. Back to the [apply to buckets actions](README.md).

## What it does

The user removes the colour from the selected buckets.

## Human way

Verdict: yes.

- Key `0`, or `None` in the colour menu. [menu-colour](../../../ui-mocks/colours/menu-colour/), [PRD §9.1 The colour picker](../../../PRD.md#the-colour-picker), [PRD §9.11 Keyboard](../../../PRD.md#911--keyboard).

## Program way

Verdict: yes.

- `update(id, {render: {color: null}})`. [PRD §8.6 The field schema](../../../PRD.md#86--the-field-schema).

## Rules

- [PRD §8.6 The field schema](../../../PRD.md#86--the-field-schema): `null` clears that one field. Other render fields survive.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: it changes what a save writes to the board, so it enters the undo stack ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). In a live session, undo reverts a field only if it still holds what you wrote ([PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people)).

## Open points

- A program clears one field or all fields with `update`: see [bucket-clear-render-field](../../bucket/look-and-layout/bucket-clear-render-field.md).

