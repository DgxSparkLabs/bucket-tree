# Load a saved state

Object: board, intent: save and restore. Back to the [save and restore actions](README.md).

## What it does

The user, or a program, replaces the whole state with a state pasted in.

## Human way

Verdict: partly: control not named.

- The PRD names a Load state modal only in the Escape rule. It does not name the control that opens it.
- The Load state modal takes pasted text. Escape closes it. [PRD §9.1 Escape and the layers](../../../PRD.md#escape-and-the-layers-it-resolves-against).

## Program way

Verdict: partly (via `setState`).

- `setState`. It is listed under IO with no description. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.1 Escape and the layers](../../../PRD.md#escape-and-the-layers-it-resolves-against): the modal holds pasted text with nothing to commit to.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- See board-replace-with-file.

## Open points

- `setState` has no rule in §11: not what it checks, not what it does to undo.
