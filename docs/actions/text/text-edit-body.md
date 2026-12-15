# Edit a bucket body

Object: text. Back to the [text actions](README.md).

## What it does

The user changes the body text of a bucket. A body can hold references to other buckets.

## Human way

Verdict: yes.

- `Shift+Enter` on the selected bucket, or click the body. While editing, the body shows the raw text. [card-bucket](../../ui-mocks/cards/card-bucket/), [PRD §9.11 Keyboard](../../PRD.md#911--keyboard), [PRD §9.9 References](../../PRD.md#99--references).

## Program way

Verdict: yes.

- `setBody(id, text)`, or `update(id, {body})`. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch): one undo entry on blur.
- [PRD §9.9 References](../../PRD.md#99--references): references are stored as text in the body.
- [PRD §8.6 The field schema](../../PRD.md#86--the-field-schema): `body: null` means leave it alone. An empty string clears it.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: it changes what a save writes to the board, so it enters the undo stack ([PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). In a live session, undo reverts a field only if it still holds what you wrote ([PRD §10 Undo with several people](../../PRD.md#undo-with-several-people)).
- Two people typing in one body: [PRD §10 Text typed by two people](../../PRD.md#text-typed-by-two-people-at-once-in-one-field).

## Open points

None found in the PRD.
