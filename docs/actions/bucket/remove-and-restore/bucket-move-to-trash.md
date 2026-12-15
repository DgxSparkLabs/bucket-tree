# Move buckets to Trash

Object: bucket, intent: remove and restore. Back to the [remove and restore actions](README.md).

## What it does

The user removes buckets from the board. They go to Trash and can come back.

## Human way

Verdict: yes.

- `Delete`, or card menu `Move to Trash` with the count, or the delete button in the card header. [menu-card](../../../ui-mocks/cards/menu-card/), [dialog-destructive](../../../ui-mocks/dialogs/dialog-destructive/), [PRD §9.11 Keyboard](../../../PRD.md#911--keyboard).
- Drag onto the Trash rail. [diagram-root-rails-and-panels](../../../ui-mocks/screen-structure/diagram-root-rails-and-panels/), [PRD §8.3 What roots change](../../../PRD.md#83--what-roots-change).

## Program way

Verdict: yes.

- `remove(id)`. `trash(id)` is also listed under ROOTS. `clear(root)` moves a whole root's children. [PRD §11 The API](../../../PRD.md#11--the-api), [PRD §8.4 Removing things](../../../PRD.md#84--removing-things).

## Rules

- [PRD §8.4 Removing things](../../../PRD.md#84--removing-things): every removal is a move. Nothing is hard-deleted except by `emptyTrash` and `deleteBoard`.
- [PRD §8.4 Removing things](../../../PRD.md#84--removing-things): `render.trashedFrom` records parent, index and time, so restore returns the bucket.
- [PRD §9.5 Destructive actions](../../../PRD.md#destructive-actions): a small removal is a toast with Undo. A large one asks first.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable as one step ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). A move is undone by a new move back, and only if the bucket's edge is still the one this person wrote ([PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people)).
- [PRD §10 Conflicts people can see](../../../PRD.md#conflicts-people-can-see): someone can edit a bucket you trashed. Look for *Trash under an editor*.

## Open points

- The PRD does not say what `trash(id)` does that `remove(id)` does not.
