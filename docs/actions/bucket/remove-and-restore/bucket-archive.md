# Archive buckets

Object: bucket, intent: remove and restore. Back to the [remove and restore actions](README.md).

## What it does

The user puts finished buckets away to keep them.

## Human way

Verdict: yes.

- `Ctrl+Shift+A`, or card menu `Archive`, or drag onto the Archive rail. [menu-card](../../../ui-mocks/cards/menu-card/), [PRD §8.3 Archive is not Trash](../../../PRD.md#archive-is-not-trash), [PRD §9.11 Keyboard](../../../PRD.md#911--keyboard).

## Program way

Verdict: yes.

- `archive(id)`. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §8.3 Archive is not Trash](../../../PRD.md#archive-is-not-trash): Archive is a tree you file into. Nothing prunes it.
- [PRD §8.3 What roots change](../../../PRD.md#83--what-roots-change): a bucket dragged onto the rail lands at the top level of Archive. Filing it deeper is a normal move.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable as one step ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). A move is undone by a new move back, and only if the bucket's edge is still the one this person wrote ([PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people)).

## Open points

None found in the PRD.
