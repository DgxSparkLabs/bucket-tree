# Set the colour of a meaning in a palette

Object: meaning, intent: palettes. Back to the [palettes actions](README.md).

## What it does

The user changes the colour a meaning has in the shown palette. Every bucket with that meaning recolours.

## Human way

Verdict: yes.

- Click the swatch on the Board meanings row. [list-board-meanings](../../../ui-mocks/colours/list-board-meanings/), [PRD §9.5 Board meanings](../../../PRD.md#board-meanings).
- In the Edit palettes table, click a swatch, or the dashed `+` box for a meaning with no colour. [picker-palette](../../../ui-mocks/colours/picker-palette/), [box-empty-colour](../../../ui-mocks/colours/box-empty-colour/).

## Program way

Verdict: yes.

- `setColour(paletteId, meaningId, hex)`. `palettes()` lists the palette ids. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.5 Board meanings](../../../PRD.md#board-meanings): recolouring recolours every bucket that uses the meaning, at once.
- [PRD §9.5 Board meanings](../../../PRD.md#board-meanings): the same colour on two meanings shows a warning mark and never blocks.
- [PRD §9.5 Board meanings](../../../PRD.md#board-meanings): a pairing that would be unreadable shows a warning.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: every action on the Board meanings screen is one undo step ([PRD §9.5 Board meanings](../../../PRD.md#board-meanings)).
- Meanings, palettes and tries are shared state in a live session ([PRD §9.5 Board meanings](../../../PRD.md#board-meanings)). Meanings and palettes belong to the board ([PRD §9.6 Persistence](../../../PRD.md#96--persistence)).

## Open points

- How the program way behaves with several people and undo follows the multiplayer and undo review ([PRD §11 The API](../../../PRD.md#11--the-api)).
