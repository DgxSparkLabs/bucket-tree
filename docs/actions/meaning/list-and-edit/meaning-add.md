# Add a meaning

Object: meaning, intent: list and edit. Back to the [list and edit actions](README.md).

## What it does

The user adds a new meaning with a name, an icon and a colour.

## Human way

Verdict: yes.

- `Add meaning` on the Board meanings screen. The pop-up has Name, Icon and Colour, ends with Cancel and Add. [popup-add-meaning](../../../ui-mocks/colours/popup-add-meaning/), [list-board-meanings](../../../ui-mocks/colours/list-board-meanings/), [PRD §9.5 Board meanings](../../../PRD.md#board-meanings).

## Program way

Verdict: yes.

- `addMeaning({name, icon})`. The signature has no colour: a program sets it with `setColour`. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.5 Board meanings](../../../PRD.md#board-meanings): the id is random and never made from the name or colour.
- [PRD §9.5 Board meanings](../../../PRD.md#board-meanings): the colour goes into the shown palette. Other palettes show grey until picked.
- [PRD §9.1 The colour picker](../../../PRD.md#the-colour-picker): a board holds at most twelve named meanings.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: every action on the Board meanings screen is one undo step ([PRD §9.5 Board meanings](../../../PRD.md#board-meanings)).
- Meanings, palettes and tries are shared state in a live session ([PRD §9.5 Board meanings](../../../PRD.md#board-meanings)). Meanings and palettes belong to the board ([PRD §9.6 Persistence](../../../PRD.md#96--persistence)).
- [PRD §9.5 Board meanings](../../../PRD.md#board-meanings): two people who add the same name at once get two meanings.

## Open points

- How the program way behaves with several people and undo follows the multiplayer and undo review ([PRD §11 The API](../../../PRD.md#11--the-api)).
