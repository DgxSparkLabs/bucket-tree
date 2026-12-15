# Rename a meaning

Object: meaning, intent: list and edit. Back to the [list and edit actions](README.md).

## What it does

The user changes the name of a meaning. Every palette and every bucket follows.

## Human way

Verdict: yes.

- `✎` on the row in the Board meanings screen. [list-board-meanings](../../../ui-mocks/colours/list-board-meanings/), [PRD §9.5 Board meanings](../../../PRD.md#board-meanings).

## Program way

Verdict: yes.

- `renameMeaning(id, name)`. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.5 Board meanings](../../../PRD.md#board-meanings): a rename never changes the id. Renaming *Rejected* to *Declined* touches one row.
- [PRD §9.6 Persistence](../../../PRD.md#96--persistence): buckets store the id, so every board that uses it shows the new name.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: every action on the Board meanings screen is one undo step ([PRD §9.5 Board meanings](../../../PRD.md#board-meanings)).
- Meanings, palettes and tries are shared state in a live session ([PRD §9.5 Board meanings](../../../PRD.md#board-meanings)). Meanings and palettes belong to the board ([PRD §9.6 Persistence](../../../PRD.md#96--persistence)).

## Open points

- How the program way behaves with several people and undo follows the multiplayer and undo review ([PRD §11 The API](../../../PRD.md#11--the-api)).
- Changing a meaning's icon after it was added is not stated.
