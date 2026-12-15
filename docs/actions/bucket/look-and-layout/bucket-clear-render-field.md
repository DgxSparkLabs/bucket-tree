# Clear one render field, or all of them

Object: bucket, intent: look and layout. Back to the [look and layout actions](README.md).

## What it does

A program clears one display field of a bucket, or the whole display object.

## Human way

Verdict: no.

- For one field, the colour: see [meaning-clear-from-buckets](../../meaning/apply-to-buckets/meaning-clear-from-buckets.md). No gesture clears the whole object.

## Program way

Verdict: yes.

- `update(id, {render: {color: null}})` clears one field and leaves the others. `update(id, {render: null})` clears the whole object. [PRD §8.6 The field schema](../../../PRD.md#86--the-field-schema)

## Rules

- [PRD §8.6 The field schema](../../../PRD.md#86--the-field-schema): the render patch is a merge. A value sets a field, null clears it, absent leaves it alone, `render: null` clears them all.
- [PRD §8.6 The field schema](../../../PRD.md#86--the-field-schema): no user gesture clears the whole object. `render: null` exists for the API and for import repair.
- [PRD §8.6 The field schema](../../../PRD.md#86--the-field-schema): at the top level, `title: null` and `body: null` mean leave it alone. An empty string clears them.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: it changes what a save writes to the board, so it enters the undo stack ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). In a live session, undo reverts a field only if it still holds what you wrote ([PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people)).

## Open points

None found in the PRD.
