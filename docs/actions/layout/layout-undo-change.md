# Undo a layout change

Object: layout. Back to the [layout actions](README.md).

## What it does

The user takes back a split, close, resize or move of panels.

## Human way

Verdict: yes.

- The `Undo` button on the layout toast. No default key. [toast-layout-undo](../../ui-mocks/panels-and-layout/toast-layout-undo/), [PRD §9.4 Panels and layout](../../PRD.md#94--panels-and-layout).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.4 Panels and layout](../../PRD.md#94--panels-and-layout): a separate stack of twenty. It survives a board switch and never touches the document.
- [PRD §9.11 Keyboard](../../PRD.md#911--keyboard): layout undo ships unassigned, so the toast is the route.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Layout and key bindings are workspace data kept in this browser. Layout never travels in a share link and has its own undo stack of twenty ([PRD §9.4 Panels and layout](../../PRD.md#94--panels-and-layout)).

## Open points

- No §11 member is named for panel layout or key bindings.
