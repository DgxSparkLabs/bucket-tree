# Reorder the meanings

Object: meaning, intent: list and edit. Back to the [list and edit actions](README.md).

## What it does

The user changes the order of the meanings. The order sets keys 1 to 9.

## Human way

Verdict: yes.

- Drag `⋮⋮` on a row. [list-board-meanings](../../../ui-mocks/colours/list-board-meanings/), [PRD §9.5 Board meanings](../../../PRD.md#board-meanings).

## Program way

Verdict: yes.

- `reorderMeanings(ids)`. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.1 The colour picker](../../../PRD.md#the-colour-picker): keys 1 to 9 apply the first nine meanings in list order.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: every action on the Board meanings screen is one undo step ([PRD §9.5 Board meanings](../../../PRD.md#board-meanings)).
- Meanings, palettes and tries are shared state in a live session ([PRD §9.5 Board meanings](../../../PRD.md#board-meanings)). Meanings and palettes belong to the board ([PRD §9.6 Persistence](../../../PRD.md#96--persistence)).

## Open points

- How the program way behaves with several people and undo follows the multiplayer and undo review ([PRD §11 The API](../../../PRD.md#11--the-api)).
- Whether the order is shared with co-editors, or kept per person, is not stated.
