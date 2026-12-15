# Move a bucket

Object: bucket, intent: move. Back to the [move actions](README.md).

## What it does

The user moves a bucket to a new parent, or to a new place among its siblings. Changing the order inside one parent is the same action with the same parent.

## Human way

Verdict: yes.

- On the canvas: drag from the card header. A drag starts after five pixels. The indicator shows the landing place before release. [indicator-canvas-drop](../../../ui-mocks/canvas/indicator-canvas-drop/), [PRD §9.2 The canvas](../../../PRD.md#92--the-canvas).
- In the Outline: drag a row. The drop lands between two rows. Depth comes from the horizontal position. A hint reads *"→ into Testing, position 2"*. [indicator-outline-drop](../../../ui-mocks/outline/indicator-outline-drop/), [PRD §9.3 Dragging between views](../../../PRD.md#dragging-between-views).
- To reorder siblings: drag a bucket to a new place inside the same parent, on the canvas or in the Outline. [PRD §9.2 The canvas](../../../PRD.md#92--the-canvas), [PRD §9.3 Dragging between views](../../../PRD.md#dragging-between-views).
- Drag a bucket onto another canvas panel's header to focus that panel on it. See [view-focus-on-bucket](../../view/view-focus-on-bucket.md). Cancel a drag with [bucket-cancel-drag](bucket-cancel-drag.md).

## Program way

Verdict: yes.

- `move(id, parentId, index?)` returns `{id, parent, index}`. `dropTargetAt(x, y, excludeId?)` answers what a drop would do. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.2 The canvas](../../../PRD.md#92--the-canvas): the drop index comes from the midpoint of each sibling. A drop into the dragged bucket's own subtree has no target.
- [PRD §9.2 The canvas](../../../PRD.md#92--the-canvas): within 60px of a viewport edge the board pans. Hovering a collapsed card for 600ms expands it.
- [PRD §9.2 The canvas](../../../PRD.md#92--the-canvas): a rejected move shows a toast with the thrown message.
- [PRD §9.3 Dragging between views](../../../PRD.md#dragging-between-views): the Outline model is indent-only. There is no drop onto a row. Hovering a folded row expands it.
- [PRD §8.3 What roots change](../../../PRD.md#83--what-roots-change): never drop into your own subtree, in any root.
- [PRD §8.1 Shape](../../../PRD.md#81--shape): the edge index is a fractional string, so order cannot be kept as an integer.
- [PRD §11 The API](../../../PRD.md#11--the-api): moving into a collapsed bucket expands it.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable as one step ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). A move is undone by a new move back, and only if the bucket's edge is still the one this person wrote ([PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people)).
- Two people moving one bucket: the later stamp wins and a toast offers *Move it back* ([PRD §10 Conflicts people can see](../../../PRD.md#conflicts-people-can-see)). See [bucket-move-back-after-conflict](bucket-move-back-after-conflict.md).

## Open points

- §11 names `reorder` and `detach` under MOVE and defines neither. `reorder` may duplicate `move(id, parentId, index)`. See GAPS (c).
