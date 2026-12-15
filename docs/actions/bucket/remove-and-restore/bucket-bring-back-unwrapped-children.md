# Bring back the children of an unwrapped bucket

Object: bucket, intent: remove and restore. Back to the [remove and restore actions](README.md).

## What it does

The user puts the children of a restored bucket back inside it.

## Human way

Verdict: yes.

- Toast button `Bring them back`, or the *with its former children* choice in the restore dialog. [trash-restore](../../../ui-mocks/dialogs/dialog-restore-from-trash/), [PRD §9.5 Restoring from Trash](../../../PRD.md#restoring-from-trash).

## Program way

Verdict: partly (via `move` on each child).

`move(id, parentId)` once per child reaches the result. No §11 member does it in one step. The data is in `render.trashedFrom.promotedChildren`. [PRD §11 The API](../../../PRD.md#11--the-api)

## Rules

- [PRD §8.4 Removing things](../../../PRD.md#84--removing-things): `promotedChildren` records which children were lifted.
- [PRD §9.5 Restoring from Trash](../../../PRD.md#restoring-from-trash): `trashedFrom` is cleared when the offer is resolved or expires.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable as one step ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). A move is undone by a new move back, and only if the bucket's edge is still the one this person wrote ([PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people)).

## Open points

