# Name the tries

Object: meaning, intent: apply to buckets. Back to the [apply to buckets actions](README.md).

## What it does

The user gives names to colours that were tried, so they become real meanings.

## Human way

Verdict: yes.

- `Name colours…` in the colour menu, shown only when tries exist. Name each row, then `Save`. [dialog-name-colours](../../../ui-mocks/colours/dialog-name-colours/), [menu-colour](../../../ui-mocks/colours/menu-colour/), [PRD §9.1 The colour picker](../../../PRD.md#the-colour-picker).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.1 The colour picker](../../../PRD.md#the-colour-picker): one dialog, no steps. Nothing is ticked by default.
- [PRD §9.1 The colour picker](../../../PRD.md#the-colour-picker): a named meaning gets its colour in the shown palette only.
- [PRD §9.1 The colour picker](../../../PRD.md#the-colour-picker): *Not saved yet* and *no name · used on bucket Hotfix* are fixed wording.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: every action on the Board meanings screen is one undo step ([PRD §9.5 Board meanings](../../../PRD.md#board-meanings)).
- [PRD §9.1 The colour picker](../../../PRD.md#the-colour-picker): naming is one undo step.
- Meanings, palettes and tries are shared state in a live session ([PRD §9.5 Board meanings](../../../PRD.md#board-meanings)). Meanings and palettes belong to the board ([PRD §9.6 Persistence](../../../PRD.md#96--persistence)).

## Open points

- §11 has members for meanings and palettes, but none for this action.
- [PRD §12 Open questions](../../../PRD.md#12--open-questions): the screen layout after Save is still to be refined.
