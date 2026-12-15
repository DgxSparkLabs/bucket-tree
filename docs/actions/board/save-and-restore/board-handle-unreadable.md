# Handle a board that cannot be read

Object: board, intent: save and restore. Back to the [save and restore actions](README.md).

## What it does

The user chooses what happens to a stored board that cannot be read.

## Human way

Verdict: yes.

- A dialog on load. Buttons: `Copy the raw text`, `Start fresh`, `Try again`. [dialog-unreadable-board](../../../ui-mocks/persistence/dialog-unreadable-board/), [PRD §9.6 A board that cannot be read](../../../PRD.md#a-board-that-cannot-be-read).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.6 A board that cannot be read](../../../PRD.md#a-board-that-cannot-be-read): autosave stays off until the user chooses. Failing to read never causes a write.
- [PRD §9.6 A board that cannot be read](../../../PRD.md#a-board-that-cannot-be-read): the dialog is a dialog, not a bar (decided on the review call, turn 251).

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: it happens before a board is open.

## Open points

- The error colour of the dialog is a draft (mock README).
