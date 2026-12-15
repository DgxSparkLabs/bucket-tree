# Unwrap a bucket

Object: bucket, intent: remove and restore. Back to the [remove and restore actions](README.md).

## What it does

The user removes one level of grouping. The children move up and the empty bucket goes to Trash.

## Human way

Verdict: yes.

- `Shift+Delete`, or card menu `Unwrap`. One bucket at a time. [menu-card](../../../ui-mocks/cards/menu-card/), [diagram-remove-versus-unwrap](../../../ui-mocks/remove-and-unwrap/diagram-remove-versus-unwrap/), [PRD §9.11 Keyboard](../../../PRD.md#911--keyboard).

## Program way

Verdict: yes.

- `unwrap(id)`. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §8.4 Removing things](../../../PRD.md#84--removing-things): unwrap was a mode of `remove`. It was never a delete.
- [PRD §8.4 Removing things](../../../PRD.md#84--removing-things): it records `promotedChildren`, so a restore can offer to bring them back.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable as one step ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). A move is undone by a new move back, and only if the bucket's edge is still the one this person wrote ([PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people)).

## Open points

None found in the PRD.
