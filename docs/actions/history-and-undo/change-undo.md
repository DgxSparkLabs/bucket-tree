# Undo

Group: History and undo. Back to the [action list](README.md).

## What it does

The user takes back their last change to the board.

## Human way

Verdict: yes.

- `Ctrl+Z`, or `Undo` on a toast or notice. [PRD §9.11 Keyboard](../../PRD.md#911--keyboard), [notice-system-feedback](../../ui-mocks/feedback/notice-system-feedback/).

## Program way

Verdict: yes.

- `undo()`. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch): 120 entries, per board, in memory. It does not survive a refresh.
- [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch): undo writes new stamped edits. It never rewinds.
- [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch): undo first shows what it reverts, then applies it.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- [PRD §10 Undo with several people](../../PRD.md#undo-with-several-people): your stack holds only your gestures. A field is reverted only if it still holds what you wrote. Skipped parts are named.

## Open points

None found in the PRD.
