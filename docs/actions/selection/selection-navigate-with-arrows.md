# Walk through the tree with the arrow keys

Object: selection. Back to the [selection actions](README.md).

## What it does

The user walks through the tree with the keyboard.

## Human way

Verdict: yes.

- `↑ ↓` previous or next sibling. `← →` collapse or go to parent, expand or go to first child. `Home` and `End`. [overlay-keyboard](../../ui-mocks/keyboard/overlay-keyboard/), [PRD §9.11 Keyboard](../../PRD.md#911--keyboard).

## Program way

Verdict: partly (via `select`, `parent`, `children`).

- `select(id)` with `parent(id)` and `children(id)`. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.11 Keyboard](../../PRD.md#911--keyboard): focusing the board with nothing selected selects the first top-level bucket.
- [PRD §9.11 Keyboard](../../PRD.md#911--keyboard): focus is not selection.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../PRD.md#81--shape), [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

None found in the PRD.
