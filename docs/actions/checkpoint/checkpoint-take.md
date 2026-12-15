# Take a snapshot of the board

Object: checkpoint. Back to the [checkpoint actions](README.md).

## What it does

The user saves a named copy of the board that survives a refresh.

## Human way

Verdict: yes.

- `+ Snapshot now` in the Checkpoints panel, or the *Snapshot the current board first* box in a dialog. [panel-checkpoints](../../ui-mocks/persistence/panel-checkpoints/), [PRD §9.6 Checkpoints](../../PRD.md#checkpoints).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.6 Checkpoints](../../PRD.md#checkpoints): ten at most. At the cap the dialog names the one it will remove.
- [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch): taking a checkpoint is not undoable.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- A checkpoint is a copy of one board in this browser.

## Open points

- No §11 member takes a checkpoint.
