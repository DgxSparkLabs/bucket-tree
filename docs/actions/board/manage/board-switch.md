# Switch to another board

Object: board, intent: manage. Back to the [manage actions](README.md).

## What it does

The user opens another board from the list.

## Human way

Verdict: yes.

- Board switcher in the toolbar. Click a board. A board held by another window is focused there. [picker-board](../../../ui-mocks/boards/picker-board/), [PRD §9.8 Boards](../../../PRD.md#98--boards).

## Program way

Verdict: yes.

- `openBoard(id)`, `boards()`, `currentBoard()`. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch): a board switch clears the undo stack. The switcher offers *Snapshot it first*, once per page load.
- [PRD §9.8 Boards](../../../PRD.md#98--boards): with one board the switcher still shows.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- [PRD §10 The session](../../../PRD.md#the-session): a live session is one board, so switching leaves it first. A bar says so. Undo is cleared ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

- The mock README says the place of the *Snapshot it first* offer is not fixed.
