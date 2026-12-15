# See the list of meanings

Object: meaning, intent: list and edit. Back to the [list and edit actions](README.md).

## What it does

The user sees every meaning of the board with its icon and its colour in the shown palette.

## Human way

Verdict: yes.

- The legend lists the meanings with counts. `✎` opens the Board meanings screen. [list-legend](../../../ui-mocks/outline/list-legend/), [list-board-meanings](../../../ui-mocks/colours/list-board-meanings/), [PRD §9.3 The legend](../../../PRD.md#the-legend), [PRD §9.5 Board meanings](../../../PRD.md#board-meanings).

## Program way

Verdict: yes.

- `meanings()` lists the meanings. `palettes()` lists the palettes. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.5 Board meanings](../../../PRD.md#board-meanings): at most twelve named meanings.
- [PRD §9.3 The legend](../../../PRD.md#the-legend): counts are per bucket and sum to the board's total.
- [PRD §9.5 Board meanings](../../../PRD.md#board-meanings): a new board starts with Inbox, Rejected and Accepted.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Reading changes nothing. Not undoable.
- Meanings, palettes and tries are shared state in a live session ([PRD §9.5 Board meanings](../../../PRD.md#board-meanings)). Meanings and palettes belong to the board ([PRD §9.6 Persistence](../../../PRD.md#96--persistence)).

## Open points

- How the program way behaves with several people and undo follows the multiplayer and undo review ([PRD §11 The API](../../../PRD.md#11--the-api)).
