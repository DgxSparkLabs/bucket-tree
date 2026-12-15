# Add a child bucket

Object: bucket, intent: create. Back to the [create actions](README.md).

## What it does

The user makes a new bucket inside a chosen bucket.

## Human way

Verdict: yes.

- Card menu, `+ child`. It works on one bucket only and is grey, with a reason, when several are selected. [menu-card](../../../ui-mocks/cards/menu-card/), [PRD §9.1 The card menu](../../../PRD.md#the-card-menu).
- In a canvas focused on a bucket, a new bucket becomes a child of the focus. [header-canvas](../../../ui-mocks/canvas/header-canvas/), [PRD §9.2 Scoping a canvas](../../../PRD.md#scoping-a-canvas-to-a-subtree).

## Program way

Verdict: yes.

- `create({title, body, render, parentId, index})`. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §11 The API](../../../PRD.md#11--the-api): `parentId` absent means the current selection, or the primary root when nothing is selected. An explicit `null` means the root.
- [PRD §11 The API](../../../PRD.md#11--the-api): creating into a collapsed bucket expands it.
- [PRD §8.3 What roots change](../../../PRD.md#83--what-roots-change): no bucket can be created directly inside Archive or Trash.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable as one step ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). How undo treats a bucket that someone else has since edited is for the review ([PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people)).
- Undoing a create moves what it made to Trash ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

- The PRD names no toolbar button that adds a bucket at the top level.
