# Repair an unknown or ambiguous reference

Object: reference. Back to the [reference actions](README.md).

## What it does

The user fixes a chip whose target is missing or matches two buckets.

## Human way

Verdict: yes.

- Click the pale dotted chip. Choose create, remap or drop. An ambiguous chip offers both buckets and never picks one. [chip-reference](../../ui-mocks/references/chip-reference/), [PRD §9.9 References](../../PRD.md#99--references).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.9 References](../../PRD.md#99--references): an unknown id shows a pale chip.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: it changes what a save writes to the board, so it enters the undo stack ([PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). In a live session, undo reverts a field only if it still holds what you wrote ([PRD §10 Undo with several people](../../PRD.md#undo-with-several-people)).

## Open points

- Create what? A new bucket with that id is not stated. §12 notes meanings have no repair chip.
