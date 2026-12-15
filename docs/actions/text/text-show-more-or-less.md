# Show more or less of one card body

Object: text. Back to the [text actions](README.md).

## What it does

The user expands or folds one card body with a link under the text.

## Human way

Verdict: yes.

- The `more` and `less` link under the body. It switches between three lines and full only. [card-bucket](../../ui-mocks/cards/card-bucket/), [PRD §9.1 Text state](../../PRD.md#text-state).

## Program way

Verdict: yes.

- `update(id, {render: {text}})`. [PRD §8.6 The field schema](../../PRD.md#86--the-field-schema).

## Rules

- [PRD §9.1 Text state](../../PRD.md#text-state): the link cannot reach `none`.
- [PRD §9.1 Text state](../../PRD.md#text-state): expanding a nested card inside a clamped parent leaves it expanded.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: it changes what a save writes to the board, so it enters the undo stack ([PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). In a live session, undo reverts a field only if it still holds what you wrote ([PRD §10 Undo with several people](../../PRD.md#undo-with-several-people)).
- [PRD §9.1 Text state](../../PRD.md#text-state): someone else's change never clamps a field you have open.

## Open points

None found in the PRD.
