# Rename a board

Object: board, intent: manage. Back to the [manage actions](README.md).

## What it does

The user changes the title of a board. It is [text-edit-title](../../text/text-edit-title.md) on the root bucket, reached from the board switcher.

## Human way

Verdict: yes.

- Rename in the switcher, or edit the root bucket's title. They are one field on two surfaces. [picker-board](../../../ui-mocks/boards/picker-board/), [PRD §9.8 Boards](../../../PRD.md#98--boards).

## Program way

Verdict: yes.

- `setTitle('root', text)`, or `update('root', {title})`. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.8 Boards](../../../PRD.md#98--boards): a board's title is its root node's title.
- [PRD §9.6 Autosave](../../../PRD.md#autosave): the index copy of the title is rewritten on every save.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: it changes what a save writes to the board, so it enters the undo stack ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). In a live session, undo reverts a field only if it still holds what you wrote ([PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people)).

## Open points

- §11 has no board-level rename member.
