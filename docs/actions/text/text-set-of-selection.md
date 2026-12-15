# Set the text state of the selected cards

Object: text. Back to the [text actions](README.md).

## What it does

The user sets one text state on the selected cards only.

## Human way

Verdict: yes.

- Card menu, `Set text of 6…` with the count. [menu-card](../../ui-mocks/cards/menu-card/), [PRD §9.1 Setting many cards at once](../../PRD.md#setting-many-cards-at-once).

## Program way

Verdict: partly (via `update`, once per item).

`selected` gives the ids and `update(id, {render: {text}})` once per id reaches the result. §11 has no call for the whole selection at once. [PRD §11 The API](../../PRD.md#11--the-api)

## Rules

- [PRD §9.1 Setting many cards at once](../../PRD.md#setting-many-cards-at-once): the menu-card verb always means the current selection and shows the count in its label.
- [PRD §9.1 The card menu](../../PRD.md#the-card-menu): every verb carries its count.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: it changes what a save writes to the board, so it enters the undo stack ([PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). In a live session, undo reverts a field only if it still holds what you wrote ([PRD §10 Undo with several people](../../PRD.md#undo-with-several-people)).

## Open points

- The PRD gives the label and does not place the item in the menu list. See the menu-card mock README.
- No program call sets the text state of a selection in one step.
