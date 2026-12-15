# Close a modal or a popover

Object: notice. Back to the [notice actions](README.md).

## What it does

The user closes the top layer: a modal, then a popover or picker.

## Human way

Verdict: yes.

- `Escape`. It closes the modal from anywhere inside it, text field included, and discards unsaved text without asking. Next it closes a popover or picker (colour picker, tag picker, panel picker, key recorder). [PRD §9.1 Escape, and the layers it resolves against](../../PRD.md#escape-and-the-layers-it-resolves-against).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.1 Escape and the layers](../../PRD.md#escape-and-the-layers-it-resolves-against): Escape acts on the top layer first: modal, popover, drag, text field, then the board.
- [PRD §9.1 Escape and the layers](../../PRD.md#escape-and-the-layers-it-resolves-against): modes are export, wipe, load state and add from JSON.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Nothing changes in the board, so there is nothing to undo.

## Open points

- None found in the PRD.
