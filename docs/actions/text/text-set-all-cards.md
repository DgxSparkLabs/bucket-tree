# Set the text state of every card

Object: text. Back to the [text actions](README.md).

## What it does

The user sets one text state on every card of the board in one step.

## Human way

Verdict: yes.

- Toolbar overflow menu, `Set all cards to` then `No text`, `3 lines` or `Full text`. [menu-set-all-cards](../../ui-mocks/cards/menu-set-all-cards/), [PRD §9.1 Setting many cards at once](../../PRD.md#setting-many-cards-at-once).

## Program way

Verdict: partly (via `update`, once per item).

`update(id, {render: {text}})` once per card reaches the result. §11 has no call for all cards at once. [PRD §11 The API](../../PRD.md#11--the-api)

## Rules

- [PRD §9.1 Setting many cards at once](../../PRD.md#setting-many-cards-at-once): it is a menu verb, not a toolbar control.
- [PRD §9.1 Setting many cards at once](../../PRD.md#setting-many-cards-at-once): one undo entry, and a toast *"Set 84 cards to No text [Undo]"*. No confirmation dialog.
- [PRD §9.1 Setting many cards at once](../../PRD.md#setting-many-cards-at-once): the toolbar verb always means every card. It ignores the filter.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: it changes what a save writes to the board, so it enters the undo stack ([PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). In a live session, undo reverts a field only if it still holds what you wrote ([PRD §10 Undo with several people](../../PRD.md#undo-with-several-people)).
- [PRD §9.1 Setting many cards at once](../../PRD.md#setting-many-cards-at-once): in a live session it reaches every peer. A card someone is typing in stays open until they leave it.

## Open points

- A program can call `update` for each card. The PRD defines no single call and no single undo entry for it.
