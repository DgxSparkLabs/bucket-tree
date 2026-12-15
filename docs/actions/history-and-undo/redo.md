# Redo

Group: History and undo. Back to the [action list](./README.md).

## What it does

The user brings back a change they undid.

## Human way

Verdict: yes.

- `Ctrl+Shift+Z`. [PRD §9.11 Keyboard](../../PRD.md#911--keyboard).

## Program way

Verdict: yes.

- `redo()`. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §10 Undo with several people](../../PRD.md#undo-with-several-people): redo applies only where the value still equals what undo wrote.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- [PRD §10 Undo with several people](../../PRD.md#undo-with-several-people): same rules as undo.

## Open points

None found in the PRD.
