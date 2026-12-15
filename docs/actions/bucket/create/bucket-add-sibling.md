# Add a sibling bucket

Object: bucket, intent: create. Back to the [create actions](README.md).

## What it does

The user makes a new bucket next to the selected one and starts typing in it.

## Human way

Verdict: yes.

- `Ctrl+Enter` on the board, or inside a title or body field. It commits the field first. [overlay-keyboard](../../../ui-mocks/keyboard/overlay-keyboard/), [PRD §9.11 Keyboard](../../../PRD.md#911--keyboard).

## Program way

Verdict: yes.

- `create({title, body, render, parentId, index})` with the parent of the selected bucket. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.11 Keyboard](../../../PRD.md#911--keyboard): `Ctrl+Enter` means "I'm done with this one, give me the next one". Held down it is a fast capture loop.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable as one step ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). How undo treats a bucket that someone else has since edited is for the review ([PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people)).

## Open points

- The PRD does not say where the new sibling goes: directly after the selected bucket or at the end.
