# Restore buckets from Trash

Group: Trash and archive. Back to the [action list](README.md).

## What it does

The user brings a bucket back from Trash to where it came from.

## Human way

Verdict: yes.

- Drag it out of the Trash rail or panel. A toast offers to bring back unwrapped children. [restore-from-trash](../../ui-mocks/dialogs/restore-from-trash/), [trash-and-archive-panels](../../ui-mocks/outline/trash-and-archive-panels/), [PRD §9.5 Restoring from Trash](../../PRD.md#restoring-from-trash).
- Restore dialog for a bucket that had children, with *empty* or *with its former children*. [restore-from-trash](../../ui-mocks/dialogs/restore-from-trash/).

See also [follow-reference-chip](../references/follow-reference-chip.md): a chip to a trashed bucket offers `Restore`.

## Program way

Verdict: yes.

- `restore(id)`. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.3 Trash, Archive and Checkpoints panels](../../PRD.md#the-trash-archive-and-checkpoints-panels): it returns to the original parent if it exists. Otherwise it goes to the primary root with a toast.
- [PRD §8.4 Removing things](../../PRD.md#84--removing-things): the index is clamped if the parent shrank.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable as one step ([PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). A move is undone by a new move back, and only if the bucket's edge is still the one this person wrote ([PRD §10 Undo with several people](../../PRD.md#undo-with-several-people)).

## Open points

- The PRD shows both a dialog and a drag toast for children. The restore-from-trash mock shows both.
