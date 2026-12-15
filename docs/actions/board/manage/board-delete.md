# Delete a board

Object: board, intent: manage. Back to the [manage actions](README.md).

## What it does

The user removes a whole board for good. This cannot be undone.

## Human way

Verdict: yes.

- Delete in the board switcher. The dialog counts the buckets and, separately, those in the board's Trash. `Download it first` is offered, not required. [dialog-delete-board](../../../ui-mocks/boards/dialog-delete-board/), [PRD §9.8 Boards](../../../PRD.md#98--boards).

## Program way

Verdict: yes.

- `deleteBoard(id)`. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §8.4 Removing things](../../../PRD.md#84--removing-things): one of two irreversible actions. It removes the container that undo and Trash live in.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- [PRD §10 The session](../../../PRD.md#the-session): deleting the board in a session leaves the session first. Others keep their copy. It removes only your copy.

## Open points

None found in the PRD.
