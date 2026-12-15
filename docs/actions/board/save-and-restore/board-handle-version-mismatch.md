# Handle a board saved by a different version

Object: board, intent: save and restore. Back to the [save and restore actions](README.md).

## What it does

The user chooses what happens to a stored board that another version of the app saved.

## Human way

Verdict: yes.

- A dialog on load. Buttons: `Download it`, `Open it anyway` (the default), `Start fresh`. [dialog-version-mismatch](../../../ui-mocks/persistence/dialog-version-mismatch/), [PRD §9.6 A board saved by a different version](../../../PRD.md#a-board-saved-by-a-different-version).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.6 A board saved by a different version](../../../PRD.md#a-board-saved-by-a-different-version): `Download it` gives the stored bytes untouched.
- [PRD §9.6 A board saved by a different version](../../../PRD.md#a-board-saved-by-a-different-version): `Start fresh` makes a new board and does not delete the stored value.
- [PRD §9.6 A board saved by a different version](../../../PRD.md#a-board-saved-by-a-different-version): a version mismatch in the board index rebuilds the index and offers nothing to discard.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: it happens before a board is open.

## Open points

- The warning colour of the dialog is a draft (mock README).
