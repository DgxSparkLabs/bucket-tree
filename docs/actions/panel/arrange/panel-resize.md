# Resize a panel

Object: panel, intent: arrange. Back to the [arrange actions](README.md).

## What it does

The user changes the size of a panel by dragging its divider.

## Human way

Verdict: yes.

- Drag the divider. Double-click resets to 50/50. A 2px accent line shows at the minimum. About 40px further the panel snaps to a 24px rail. [layout-panel-interactions](../../../ui-mocks/panels-and-layout/layout-panel-interactions/), [PRD §9.4 Panels and layout](../../../PRD.md#94--panels-and-layout).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.4 Panels and layout](../../../PRD.md#94--panels-and-layout): minimums are Outline 180px, Canvas 320px, References 240px.
- [PRD §9.4 Panels and layout](../../../PRD.md#94--panels-and-layout): clicking a rail restores the panel to its last size.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Layout and key bindings are workspace data kept in this browser. Layout never travels in a share link and has its own undo stack of twenty ([PRD §9.4 Panels and layout](../../../PRD.md#94--panels-and-layout)).

## Open points

- No §11 member is named for panel layout or key bindings.
