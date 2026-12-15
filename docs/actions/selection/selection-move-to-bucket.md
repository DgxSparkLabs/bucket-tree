# Move the selection to a chosen bucket from a button

Object: selection. Back to the [selection actions](README.md).

## What it does

The user moves every selected bucket into one bucket with the bulk button, without dragging.

## Human way

Verdict: yes.

- After a filter select (*Select all 6*), the bulk bar offers *Move 6 to…*. The mock README names it. The PRD text names only the drag. [button-select-matches](../../ui-mocks/outline/button-select-matches/), [menu-card](../../ui-mocks/cards/menu-card/), [PRD §9.3 Filtering](../../PRD.md#filtering).

## Program way

Verdict: partly (via `move`, once per item).

- `move(id, parentId, index?)` once per id. §11 has no call for the whole selection as one step. [PRD §11 The API](../../PRD.md#11--the-api)

## Rules

- [PRD §9.2 Selection and moving](../../PRD.md#building-a-selection-and-moving-it): members whose ancestor is also selected are dropped from the move. The whole move is refused if the target is inside a survivor's subtree.
- Mock button-select-matches: the bulk actions say the number: *Tag 6…*, *Colour 6…*, *Move 6 to…*. Dragging any one of the six moves all six.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable as one step ([PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). A move is undone by a new move back, and only if the bucket's edge is still the one this person wrote ([PRD §10 Undo with several people](../../PRD.md#undo-with-several-people)).

## Open points

- Which control picks the target bucket after *Move 6 to…* is not drawn. The mock README does not name it. See [bucket-move-many](../bucket/move/bucket-move-many.md) for the drag.
