# Apply a named layout

Object: layout. Back to the [layout actions](README.md).

## What it does

The user switches to a saved arrangement of panels.

## Human way

Verdict: yes.

- Layouts menu, click a numbered row. [menu-layouts](../../ui-mocks/panels-and-layout/menu-layouts/), [PRD §9.4 Panels and layout](../../PRD.md#94--panels-and-layout).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.4 Panels and layout](../../PRD.md#94--panels-and-layout): applying a named layout enters the layout undo stack.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Layout and key bindings are workspace data kept in this browser. Layout never travels in a share link and has its own undo stack of twenty ([PRD §9.4 Panels and layout](../../PRD.md#94--panels-and-layout)).

## Open points

- No §11 member is named for panel layout or key bindings.
