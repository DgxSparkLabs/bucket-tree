# Show the keys that work here

Group: Layout. Back to the [action list](README.md).

## What it does

The user lists the keys for the focused panel.

## Human way

Verdict: yes.

- `?`. The overlay opens scoped to the focused panel and lists *Available, not assigned*. [overlay-keyboard](../../ui-mocks/keyboard/overlay-keyboard/), [PRD §9.11 Keyboard](../../PRD.md#911--keyboard).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.11 Keyboard](../../PRD.md#911--keyboard): generated from the binding map, so it cannot go stale.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Layout and key bindings are workspace data kept in this browser. Layout never travels in a share link and has its own undo stack of twenty ([PRD §9.4 Panels and layout](../../PRD.md#94--panels-and-layout)).

## Open points

- No §11 member is named for panel layout or key bindings.
