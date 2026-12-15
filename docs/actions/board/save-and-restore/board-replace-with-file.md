# Replace the board with a file

Object: board, intent: save and restore. Back to the [save and restore actions](README.md).

## What it does

The user makes the board equal to the incoming one. Buckets the file lacks go to Trash.

## Human way

Verdict: yes.

- `Replace the board you have` in the same-board dialog. It is never reachable by drag. It is never the default. [dialog-same-board](../../../ui-mocks/boards/dialog-same-board/), [PRD §9.8 Boards](../../../PRD.md#98--boards).

## Program way

Verdict: partly (via `setState`).

- `setState` may serve (see [board-load-saved-state](board-load-saved-state.md)). It is listed with no description. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.8 Boards](../../../PRD.md#98--boards): replace is written as stamped edits. It deletes nothing and is one undo entry.
- [PRD §9.8 Boards](../../../PRD.md#98--boards): the dialog names the count that moves to Trash.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable as one step ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). How undo treats a bucket that someone else has since edited is for the review ([PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people)).
- [PRD §9.8 Boards](../../../PRD.md#98--boards): in a live session the replace reaches every peer.

## Open points

- `setState` is not described in the PRD.
