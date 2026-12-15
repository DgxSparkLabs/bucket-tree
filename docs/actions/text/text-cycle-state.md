# Cycle the text state of a card

Object: text. Back to the [text actions](README.md).

## What it does

The user chooses how much of a card body shows: none, three lines or full.

## Human way

Verdict: yes.

- Ribbon button `Text: none`, `Text: 3 lines`, `Text: full`. Click advances, Shift-click reverses. [card-bucket](../../ui-mocks/cards/card-bucket/), [PRD §9.1 Text state](../../PRD.md#text-state).

## Program way

Verdict: yes.

- `update(id, {render: {text: 'none'|'clamped'|'full'}})`. [PRD §8.6 The field schema](../../PRD.md#86--the-field-schema), [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.1 Text state](../../PRD.md#text-state): `clamped` is the default and is left out of the document.
- [PRD §9.1 Text state](../../PRD.md#text-state): the control shows only when the body overflows.
- [PRD §9.1 Density](../../PRD.md#density): the density lens is a ceiling over this value.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: it changes what a save writes to the board, so it enters the undo stack ([PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). In a live session, undo reverts a field only if it still holds what you wrote ([PRD §10 Undo with several people](../../PRD.md#undo-with-several-people)).
- [PRD §9.1 Text state](../../PRD.md#text-state): a text-state change from someone else never clamps a field you have open. It applies when you leave the field.

## Open points

- The ribbon hides when the effective state is `none`. The PRD does not say how to bring a hidden ribbon back at Titles density except the colour chip rule.
