# Create a new board

Object: board, intent: manage. Back to the [manage actions](README.md).

## What it does

The user starts a new empty board.

## Human way

Verdict: yes.

- `+ New board` in the board switcher. [picker-board](../../../ui-mocks/boards/picker-board/), [PRD §9.8 Boards](../../../PRD.md#98--boards).

## Program way

Verdict: yes.

- `createBoard`. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.8 Boards](../../../PRD.md#98--boards): a board is written at once. There is no *no boards* state.
- [PRD §9.5 Board meanings](../../../PRD.md#board-meanings): a new board starts with Inbox, Rejected, Accepted and one starter palette.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Boards are separate documents. Undo is per board and a board switch clears it ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

- §11 gives no signature for `createBoard`.
