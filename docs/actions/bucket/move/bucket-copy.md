# Copy a bucket

Object: bucket, intent: move. Back to the [move actions](README.md).

## What it does

The user copies a bucket so a later paste makes a duplicate.

## Human way

Verdict: yes.

- `Ctrl+C` when the board has focus and no text is selected. [PRD §9.11 Keyboard](../../../PRD.md#911--keyboard).

## Program way

Verdict: yes.

- `copy(id)`. [PRD §8.5 Cut, copy, paste](../../../PRD.md#85--moving-things-cut-copy-paste).

## Rules

- [PRD §8.5 Cut, copy, paste](../../../PRD.md#85--moving-things-cut-copy-paste): the clipboard holds a snapshot, so later edits do not leak in.
- [PRD §9.11 Keyboard](../../../PRD.md#911--keyboard): `Ctrl+C` is intercepted only when the board has focus and no text range is selected.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Copying does not change the board. It is not undoable.

## Open points

- The card menu has no Copy item.
