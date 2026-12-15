# Open a panel in a new window

Object: panel, intent: open and close. Back to the [open and close actions](README.md).

## What it does

The user moves a panel into its own window.

## Human way

Verdict: yes.

- `⋮ › Open in a new window`, or drag the panel past the edge. [bar-popped-out-window](../../../ui-mocks/live-session/bar-popped-out-window/), [PRD §9.4 Panels and layout](../../../PRD.md#94--panels-and-layout).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.4 Panels and layout](../../../PRD.md#94--panels-and-layout): a detached leaf renders in its own window and leaves the tiling.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Layout and key bindings are workspace data kept in this browser. Layout never travels in a share link and has its own undo stack of twenty ([PRD §9.4 Panels and layout](../../../PRD.md#94--panels-and-layout)).

## Open points

- No §11 member is named for panel layout or key bindings.
