# Move several buckets at once

Object: bucket, intent: move. Back to the [move actions](README.md).

## What it does

The user moves a whole selection to one place in a single drop.

## Human way

Verdict: yes.

- Select several buckets, then drag one of them. Or press the bulk button *Move 6 to…* (see [selection-move-to-bucket](../../selection/selection-move-to-bucket.md)). [indicator-canvas-selection](../../../ui-mocks/canvas/indicator-canvas-selection/), [indicator-canvas-drop](../../../ui-mocks/canvas/indicator-canvas-drop/), [PRD §9.2 Selection and moving](../../../PRD.md#building-a-selection-and-moving-it).

## Program way

Verdict: partly (via `move` on each id).

- `move(id, parentId, index?)` once per id reaches each bucket. §11 has no call for the whole selection as one step. [PRD §11 The API](../../../PRD.md#11--the-api)

## Rules

- [PRD §9.2 Selection and moving](../../../PRD.md#building-a-selection-and-moving-it): members whose ancestor is also selected are dropped from the move. The survivors keep document order.
- [PRD §9.2 Selection and moving](../../../PRD.md#building-a-selection-and-moving-it): the whole drop is refused if the target is inside a survivor's subtree.
- [PRD §9.2 Selection and moving](../../../PRD.md#building-a-selection-and-moving-it): one undo entry, and a toast *"Moved 6 buckets into Accepted [Undo]"*.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable as one step ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). A move is undone by a new move back, and only if the bucket's edge is still the one this person wrote ([PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people)).
- [PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people): each moved bucket is undone only if its edge is still yours.

## Open points

- `move` takes one id. The PRD defines no call that moves a selection as one step with one undo entry.
