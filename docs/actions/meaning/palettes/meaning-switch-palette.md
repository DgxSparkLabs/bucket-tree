# Switch the board palette

Object: meaning, intent: palettes. Back to the [palettes actions](README.md).

## What it does

The user chooses which colour theme the board shows. It changes for everyone.

## Human way

Verdict: yes.

- `Board palette: <name>` button on the board header, then click a palette name. [picker-palette](../../../ui-mocks/colours/picker-palette/), [PRD §9.5 Board meanings](../../../PRD.md#board-meanings).

## Program way

Verdict: yes.

- `showPalette(paletteId)`. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.5 Board meanings](../../../PRD.md#board-meanings): switching recolours the whole board for everyone.
- [PRD §9.6 Persistence](../../../PRD.md#96--persistence): it writes the board's `activePalette` only, as a stamped edit.
- [PRD §9.5 Board meanings](../../../PRD.md#board-meanings): a meaning with no colour in the shown palette shows grey.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: every action on the Board meanings screen is one undo step ([PRD §9.5 Board meanings](../../../PRD.md#board-meanings)).
- Meanings, palettes and tries are shared state in a live session ([PRD §9.5 Board meanings](../../../PRD.md#board-meanings)). Meanings and palettes belong to the board ([PRD §9.6 Persistence](../../../PRD.md#96--persistence)).
- [PRD §9.5 Board meanings](../../../PRD.md#board-meanings): co-editors get a notice with Undo. Where it shows is open ([PRD §12 Open questions](../../../PRD.md#12--open-questions)). [notice-palette-switch](../../../ui-mocks/colours/notice-palette-switch/).

## Open points

- How the program way behaves with several people and undo follows the multiplayer and undo review ([PRD §11 The API](../../../PRD.md#11--the-api)).
- §12: whose gesture the Undo on the notice reverts is open.
