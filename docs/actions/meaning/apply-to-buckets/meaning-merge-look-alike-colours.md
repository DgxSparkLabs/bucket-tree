# Merge look-alike colours

Object: meaning, intent: apply to buckets. Back to the [apply to buckets actions](README.md).

## What it does

The user joins tries or meanings that look alike into one meaning. The buckets then store that one meaning.

## Human way

Verdict: yes.

- In `Name colours…`, tick look-alikes in a group, name the row, press `Make the ticked ones one colour`. Each merged row has `Undo merge`. [dialog-name-colours](../../../ui-mocks/colours/dialog-name-colours/), [PRD §9.1 The colour picker](../../../PRD.md#the-colour-picker).

## Program way

Verdict: no.

- Decided, to add to §11. The owner said yes on the review call, turn 264. No member name exists yet.

## Rules

- [PRD §9.1 The colour picker](../../../PRD.md#the-colour-picker): merge is offered only for ticked look-alikes. Suggestions use CIEDE2000 below 3 by default.
- [PRD §9.1 The colour picker](../../../PRD.md#the-colour-picker): the merged meaning keeps the green the person picks. The most-used one is listed first.
- [PRD §9.1 The colour picker](../../../PRD.md#the-colour-picker): the buckets of every merged try then store the one meaning.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: every action on the Board meanings screen is one undo step ([PRD §9.5 Board meanings](../../../PRD.md#board-meanings)).
- [PRD §9.1 The colour picker](../../../PRD.md#the-colour-picker): merging is one undo step.
- Meanings, palettes and tries are shared state in a live session ([PRD §9.5 Board meanings](../../../PRD.md#board-meanings)). Meanings and palettes belong to the board ([PRD §9.6 Persistence](../../../PRD.md#96--persistence)).

## Open points

- Merging two named meanings, not only tries, is not stated.
- Name and signature of the §11 member are not set.
