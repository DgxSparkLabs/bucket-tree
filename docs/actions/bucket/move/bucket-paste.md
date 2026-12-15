# Paste a bucket

Object: bucket, intent: move. Back to the [move actions](README.md).

## What it does

The user pastes the clipboard as a move or as a duplicate, depending on what was done before.

## Human way

Verdict: yes.

- `Ctrl+V` when the board has focus. [PRD §9.11 Keyboard](../../../PRD.md#911--keyboard).

## Program way

Verdict: yes.

- `paste(pid, i)`. [PRD §8.5 Cut, copy, paste](../../../PRD.md#85--moving-things-cut-copy-paste).

## Rules

- [PRD §8.5 Cut, copy, paste](../../../PRD.md#85--moving-things-cut-copy-paste): a table says what paste does for each case: cut from the board, cut then paste twice, copy from Trash, and cut after Trash was emptied.
- [PRD §8.5 Cut, copy, paste](../../../PRD.md#85--moving-things-cut-copy-paste): a cut whose bucket is gone pastes nothing and shows a toast.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable as one step ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). A move is undone by a new move back, and only if the bucket's edge is still the one this person wrote ([PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people)).
- Emptying Trash empties the matching entries of every stack ([PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people)).

## Open points

- The PRD does not say which bucket receives the paste when several are selected.
