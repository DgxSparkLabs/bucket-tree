# Make a new palette

Object: meaning, intent: palettes. Back to the [palettes actions](README.md).

## What it does

The user makes a new colour theme, with colours copied from another palette or empty.

## Human way

Verdict: yes.

- `+ New palette…` in the palette menu. Name it, then copy another palette or start empty. `Create` switches the board to it. [picker-palette](../../../ui-mocks/colours/picker-palette/), [PRD §9.5 Board meanings](../../../PRD.md#board-meanings).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.5 Board meanings](../../../PRD.md#board-meanings): one palette always exists. A new board starts with one starter palette.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: every action on the Board meanings screen is one undo step ([PRD §9.5 Board meanings](../../../PRD.md#board-meanings)).
- Meanings, palettes and tries are shared state in a live session ([PRD §9.5 Board meanings](../../../PRD.md#board-meanings)). Meanings and palettes belong to the board ([PRD §9.6 Persistence](../../../PRD.md#96--persistence)).

## Open points

- §11 has members for meanings and palettes, but none for this action.
- The PRD states no limit on the number of palettes.
