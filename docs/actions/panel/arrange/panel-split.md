# Split a panel

Object: panel, intent: arrange. Back to the [arrange actions](README.md).

## What it does

The user splits a cell so two panels sit side by side.

## Human way

Verdict: yes.

- Drag a panel header onto a leaf's edge. [layout-panel](../../../ui-mocks/panels-and-layout/layout-panel/), [PRD §9.4 Panels and layout](../../../PRD.md#94--panels-and-layout).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.4 Panels and layout](../../../PRD.md#94--panels-and-layout): a layout is a tree of splits. Every leaf holds at least one panel.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Layout and key bindings are workspace data kept in this browser. Layout never travels in a share link and has its own undo stack of twenty ([PRD §9.4 Panels and layout](../../../PRD.md#94--panels-and-layout)).

## Open points

- No §11 member is named for panel layout or key bindings.
