# Remember a layout for one board

Object: layout. Back to the [layout actions](README.md).

## What it does

The user keeps a separate layout for one board.

## Human way

Verdict: yes.

- Layouts menu, checkbox `Remember this layout for "Q3 Rules"`. It is off by default. [menu-layouts](../../ui-mocks/panels-and-layout/menu-layouts/), [PRD §9.4 Panels and layout](../../PRD.md#94--panels-and-layout).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.4 Panels and layout](../../PRD.md#94--panels-and-layout): the override is saved in that board's view document and stays in this browser.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Layout and key bindings are workspace data kept in this browser. Layout never travels in a share link and has its own undo stack of twenty ([PRD §9.4 Panels and layout](../../PRD.md#94--panels-and-layout)).

## Open points

- No §11 member is named for panel layout or key bindings.
