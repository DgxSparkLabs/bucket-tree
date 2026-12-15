# Wipe the board

Object: board, intent: save and restore. Back to the [save and restore actions](README.md).

## What it does

The user empties the board through the Wipe modal.

## Human way

Verdict: partly: control not named.

- The PRD names a Wipe modal only in the Escape rule. It does not name the control that opens it.
- The Wipe modal. Escape closes it without asking. [PRD §9.1 Escape and the layers](../../../PRD.md#escape-and-the-layers-it-resolves-against).

## Program way

Verdict: partly (via `clear`).

- `clear(root)` moves the children of one root to Trash. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.1 Escape and the layers](../../../PRD.md#escape-and-the-layers-it-resolves-against): the modal is a transient surface, so closing it discards what it holds.
- [PRD §9.5 Destructive actions](../../../PRD.md#destructive-actions): moving all buckets to Trash is a level 2 act with a dialog.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- See root-clear.

## Open points

- The PRD names the Wipe modal and does not say what it removes or how it differs from `clear(root)`.
