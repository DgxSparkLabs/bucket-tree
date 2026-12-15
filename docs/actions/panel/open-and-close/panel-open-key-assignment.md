# Open the key assignment panel

Object: panel, intent: open and close. Back to the [open and close actions](README.md).

## What it does

The user opens the panel where keys are recorded.

## Human way

Verdict: yes.

- *Assign keys…* in the keyboard overlay opens the rebind panel. [overlay-keyboard](../../../ui-mocks/keyboard/overlay-keyboard/), [panel-keyboard-rebind](../../../ui-mocks/keyboard/panel-keyboard-rebind/), [PRD §9.11 Keyboard](../../../PRD.md#911--keyboard).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.11 Keyboard](../../../PRD.md#911--keyboard): the overlay opens scoped to the focused panel. It is built from the live handlers, so it cannot go stale.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Layout and key bindings are workspace data kept in this browser. Layout never travels in a share link and has its own undo stack of twenty ([PRD §9.4 Panels and layout](../../../PRD.md#94--panels-and-layout)).

## Open points

- See [key-rebind](../../key/key-rebind.md) for the recording itself and [key-resolve-conflict](../../key/key-resolve-conflict.md).
