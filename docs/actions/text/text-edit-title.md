# Edit a bucket title

Object: text. Back to the [text actions](README.md).

## What it does

The user changes the title of a bucket.

## Human way

Verdict: yes.

- Click the title, or press `Enter` on the selected bucket. `Escape` commits and leaves, `Tab` moves to the body. [card-bucket](../../ui-mocks/cards/card-bucket/), [PRD §9.11 Keyboard](../../PRD.md#911--keyboard).

## Program way

Verdict: yes.

- `setTitle(id, text)`, or `update(id, {title})`. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch): typing pushes one undo entry on blur, not one per keystroke.
- [PRD §8.6 The field schema](../../PRD.md#86--the-field-schema): `title: null` means leave it alone. An empty string clears it.
- [PRD §9.8 Boards](../../PRD.md#98--boards): a board's title is its root bucket's title.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: it changes what a save writes to the board, so it enters the undo stack ([PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). In a live session, undo reverts a field only if it still holds what you wrote ([PRD §10 Undo with several people](../../PRD.md#undo-with-several-people)).
- Two people typing in one field: [PRD §10 Text typed by two people](../../PRD.md#text-typed-by-two-people-at-once-in-one-field).
- Two people editing one title: one edit is discarded and the merge says what it replaced ([PRD §10 Merging](../../PRD.md#10--merging)).

## Open points

- The PRD does not say whether `update(id, {title})` and `setTitle` differ.
