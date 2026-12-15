# Remove a tag from buckets

Group: Tags. Back to the [action list](README.md).

## What it does

The user takes a tag off the selected buckets.

## Human way

Verdict: yes.

- Untick it in the tag picker. Over a selection, a second click removes it from all. [picker-tag](../../ui-mocks/outline/picker-tag/), [PRD §9.3 Tags](../../PRD.md#tags).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.3 Tags](../../PRD.md#tags): the half mark is a readout, not a control. It cannot be clicked into.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: it changes what a save writes to the board, so it enters the undo stack ([PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). In a live session, undo reverts a field only if it still holds what you wrote ([PRD §10 Undo with several people](../../PRD.md#undo-with-several-people)).

## Open points

- No §11 member removes a tag from a bucket.
