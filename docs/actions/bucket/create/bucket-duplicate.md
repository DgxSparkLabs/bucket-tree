# Duplicate buckets

Object: bucket, intent: create. Back to the [create actions](README.md).

## What it does

The user makes a copy of the selected buckets next to the originals.

## Human way

Verdict: yes.

- Card menu, `Duplicate` with the count (for example `Duplicate 6`). [menu-card](../../../ui-mocks/cards/menu-card/), [PRD §9.1 The card menu](../../../PRD.md#the-card-menu).
- `Ctrl+D`. [PRD §9.11 Keyboard](../../../PRD.md#911--keyboard).

## Program way

Verdict: yes.

- `duplicate(id)`. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.11 Keyboard](../../../PRD.md#911--keyboard): `Ctrl+D` is duplicate.
- [PRD §11 The API](../../../PRD.md#11--the-api): `duplicate` is one of the change events a listener receives.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable as one step ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). How undo treats a bucket that someone else has since edited is for the review ([PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people)).
- Undoing a duplicate moves the copy to Trash ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

- The PRD does not say where the copy lands, or how its ids and references are handled.
