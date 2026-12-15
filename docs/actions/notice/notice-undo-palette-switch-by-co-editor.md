# Undo a palette switch that a co-editor made

Object: notice. Back to the [notice actions](README.md).

## What it does

The user switches the board back to the palette it had before another person switched it.

## Human way

Verdict: yes.

- `Undo` on the notice *<name> switched the board to <palette>*. [notice-palette-switch](../../ui-mocks/colours/notice-palette-switch/), [PRD §9.5 Board meanings](../../PRD.md#board-meanings).

## Program way

Verdict: partly (via `showPalette`).

- `showPalette(paletteId)` with the earlier palette id. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.5 Board meanings](../../PRD.md#board-meanings): when someone switches the board palette, a notice appears with `Undo`. This is agreed for now.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Several people: the palette is shared state. Whose stack holds this undo is open.

## Open points

- Whose gesture the `Undo` on the notice reverts is open ([PRD §12 Open questions](../../PRD.md#12--open-questions)).
- Where notices appear and what they say is open (same place).
