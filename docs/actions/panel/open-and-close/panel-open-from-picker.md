# Open a panel from the panel picker

Object: panel, intent: open and close. Back to the [open and close actions](README.md).

## What it does

The user opens a panel in an empty spot, moves an open panel there, or adds a second canvas or Outline.

## Human way

Verdict: yes.

- The panel picker, titled *Open a panel here*, lists every panel. Choosing a closed panel opens it there. Choosing an open panel (*(open →)*) moves it there. Choosing Canvas when one is open adds a second canvas (*(2 open)*, *+ a second*). [picker-panel](../../../ui-mocks/panels-and-layout/picker-panel/), [PRD §9.4 Panels and layout](../../../PRD.md#94--panels-and-layout).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.4 Panels and layout](../../../PRD.md#94--panels-and-layout): nothing is hidden. Every panel is always listed.
- [PRD §9.0 The Outline panel owns the legend and the filter bar](../../../PRD.md#the-outline-panel-owns-the-legend-and-the-filter-bar): two Outline panels are legal. Each keeps its own scroll, collapse set and rail states. They share the legend counts and the filter query.
- Mock picker-panel: choosing an open panel moves it here.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Layout and key bindings are workspace data kept in this browser. Layout never travels in a share link and has its own undo stack of twenty ([PRD §9.4 Panels and layout](../../../PRD.md#94--panels-and-layout)).

## Open points

- The row order, and whether the title shows when all panels are open, are drafts (mock README).
- See also [panel-hide-or-show](panel-hide-or-show.md) and [panel-choose-another](panel-choose-another.md).
