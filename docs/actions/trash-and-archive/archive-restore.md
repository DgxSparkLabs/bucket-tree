# Restore buckets from Archive

Group: Trash and archive. Back to the [action list](README.md).

## What it does

The user brings an archived bucket back to the board.

## Human way

Verdict: yes.

- Drag it out of the Archive rail or panel. [panel-trash-and-archive](../../ui-mocks/outline/panel-trash-and-archive/), [PRD §9.3 Trash, Archive and Checkpoints panels](../../PRD.md#the-trash-archive-and-checkpoints-panels).

## Program way

Verdict: yes.

- `restore(id)`. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §8.3 Archive is not Trash](../../PRD.md#archive-is-not-trash): restore uses the same mechanism as Trash.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable as one step ([PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). A move is undone by a new move back, and only if the bucket's edge is still the one this person wrote ([PRD §10 Undo with several people](../../PRD.md#undo-with-several-people)).

## Open points

None found in the PRD.
