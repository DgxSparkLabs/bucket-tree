# Extend the selection with the keyboard

Object: selection. Back to the [selection actions](README.md).

## What it does

The user grows the selection one bucket at a time without the mouse.

## Human way

Verdict: yes.

- `Shift+↑` and `Shift+↓`. [overlay-keyboard](../../ui-mocks/keyboard/overlay-keyboard/), [PRD §9.11 Keyboard](../../PRD.md#911--keyboard).

## Program way

Verdict: partly (via `select`).

- `select(id)`. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.2 Selection and moving](../../PRD.md#building-a-selection-and-moving-it): `Select all N` and the keyboard extend act on the same set.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../PRD.md#81--shape), [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

None found in the PRD.
