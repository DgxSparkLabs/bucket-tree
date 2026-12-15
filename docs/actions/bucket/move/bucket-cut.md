# Cut a bucket

Object: bucket, intent: move. Back to the [move actions](README.md).

## What it does

The user cuts a bucket so a later paste moves it.

## Human way

Verdict: no.

- No gesture is named. Cut is not in the card menu or the key list. [PRD §9.11 Keyboard](../../../PRD.md#911--keyboard) intercepts only `Ctrl+C` and `Ctrl+V`.

## Program way

Verdict: yes.

- `cut(id)`. [PRD §8.5 Cut, copy, paste](../../../PRD.md#85--moving-things-cut-copy-paste).

## Rules

- [PRD §8.5 Cut, copy, paste](../../../PRD.md#85--moving-things-cut-copy-paste): cut moves the bucket to Trash and records `{kind:'cut', id}` on the clipboard.
- [PRD §8.5 Cut, copy, paste](../../../PRD.md#85--moving-things-cut-copy-paste): the first paste moves it out. Later pastes duplicate it.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable as one step ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). A move is undone by a new move back, and only if the bucket's edge is still the one this person wrote ([PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people)).

## Open points

- The PRD names no key or menu item for cut. The dialog-destructive mock lists cut as a small reversible act.
