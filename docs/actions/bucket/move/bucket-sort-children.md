# Sort the children of a bucket

Object: bucket, intent: move. Back to the [move actions](README.md).

## What it does

The user sorts the children of one bucket by a key.

## Human way

Verdict: yes.

- Sort menu with a key, a direction and a checkbox that applies it to every descendant. Disabled with a reason when there are fewer than two children. [menu-sort](../../../ui-mocks/dialogs/menu-sort/), [PRD §9.5 Sorting](../../../PRD.md#sorting).

## Program way

Verdict: yes.

- `sortChildren(id, key, dir)`. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.5 Sorting](../../../PRD.md#sorting): ties are stable. Sorting twice by one key does nothing.
- [PRD §9.5 Sorting](../../../PRD.md#sorting): the filter is ignored.
- [PRD §9.5 Sorting](../../../PRD.md#sorting): the checkbox sorts every descendant in one undo entry.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable as one step ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). A move is undone by a new move back, and only if the bucket's edge is still the one this person wrote ([PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people)).

## Open points

- §11 gives no argument for the descendants checkbox.
- The list of keys is not in §11. The sort menu mock shows them.
