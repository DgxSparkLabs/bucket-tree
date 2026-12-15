# Remove a meaning

Object: meaning, intent: list and edit. Back to the [list and edit actions](README.md).

## What it does

The user deletes a meaning. Buckets that use it move to another meaning or lose their colour.

## Human way

Verdict: yes.

- The bin on the row. A pop-up reads *"Delete 'Blocked'? 2 buckets use it. All palettes lose it."* with `Move them to` or `Leave them with no colour`. [popup-delete-meaning](../../../ui-mocks/colours/popup-delete-meaning/), [PRD §9.5 Board meanings](../../../PRD.md#board-meanings).

## Program way

Verdict: yes.

- `removeMeaning(id, movedTo?)`. `movedTo` is the meaning the buckets move to. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.5 Board meanings](../../../PRD.md#board-meanings): the usage count walks every root, Trash and Archive included.
- [PRD §9.5 Board meanings](../../../PRD.md#board-meanings): an unused meaning deletes without a question.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: every action on the Board meanings screen is one undo step ([PRD §9.5 Board meanings](../../../PRD.md#board-meanings)).
- Meanings, palettes and tries are shared state in a live session ([PRD §9.5 Board meanings](../../../PRD.md#board-meanings)). Meanings and palettes belong to the board ([PRD §9.6 Persistence](../../../PRD.md#96--persistence)).
- [PRD §12 Open questions](../../../PRD.md#12--open-questions): a meaning removed while someone sets it on a bucket is an open question.

## Open points

- How the program way behaves with several people and undo follows the multiplayer and undo review ([PRD §11 The API](../../../PRD.md#11--the-api)).
