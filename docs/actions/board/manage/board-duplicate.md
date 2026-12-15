# Duplicate a board

Object: board, intent: manage. Back to the [manage actions](README.md).

## What it does

The user copies a whole board, with its Trash and Archive, as a new board.

## Human way

Verdict: no.

- Named in [PRD §9.8 Boards](../../../PRD.md#98--boards). The control is not named, and the picker-board mock shows none.

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.8 Boards](../../../PRD.md#98--boards): duplicating mints a new root uuid, so it is a new identity.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Boards are separate documents. Undo is per board and a board switch clears it ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

- No control and no §11 member is defined.
