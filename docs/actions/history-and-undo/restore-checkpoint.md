# Restore a snapshot

Group: History and undo. Back to the [action list](README.md).

## What it does

The user returns the board to a saved snapshot. Newer buckets go to Trash.

## Human way

Verdict: yes.

- `Restore` on a row of the Checkpoints panel. A dialog asks and offers a snapshot of the current board first. [checkpoints-panel](../../ui-mocks/persistence/checkpoints-panel/), [restore-dialog](../../ui-mocks/persistence/restore-dialog/), [restore-notices](../../ui-mocks/persistence/restore-notices/), [PRD §9.6 Checkpoints](../../PRD.md#checkpoints).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.6 Checkpoints](../../PRD.md#checkpoints): a restore deletes nothing. It is written as stamped edits and is one undo entry.
- [PRD §9.6 Checkpoints](../../PRD.md#checkpoints): buckets emptied from Trash since then stay gone.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: it changes what a save writes to the board, so it enters the undo stack ([PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). In a live session, undo reverts a field only if it still holds what you wrote ([PRD §10 Undo with several people](../../PRD.md#undo-with-several-people)).
- [PRD §9.6 Checkpoints](../../PRD.md#checkpoints): in a session it changes the board for everyone. The dialog says so. Two notices follow, one to the person and one to each peer.

## Open points

- No §11 member restores a checkpoint.
