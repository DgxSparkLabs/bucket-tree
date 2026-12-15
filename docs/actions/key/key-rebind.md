# Rebind a key

Object: key. Back to the [key actions](README.md).

## What it does

The user gives an action a new key chord.

## Human way

Verdict: yes.

- The keyboard rebind panel: pick an action, record a chord. Open the panel with [panel-open-key-assignment](../panel/open-and-close/panel-open-key-assignment.md). Conflicts and reserved chords: [key-resolve-conflict](key-resolve-conflict.md). [panel-keyboard-rebind](../../ui-mocks/keyboard/panel-keyboard-rebind/), [overlay-keyboard](../../ui-mocks/keyboard/overlay-keyboard/), [PRD §9.11 Keyboard](../../PRD.md#911--keyboard).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.11 Keyboard](../../PRD.md#911--keyboard): layout actions are defined in the binding map and ship unassigned. `Alt+Shift+Arrow` is the suggested start.
- [PRD §9.11 Keyboard](../../PRD.md#911--keyboard): bindings are user data and travel with an export if ticked.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Layout and key bindings are workspace data kept in this browser. Layout never travels in a share link and has its own undo stack of twenty ([PRD §9.4 Panels and layout](../../PRD.md#94--panels-and-layout)).

## Open points

- No §11 member is named for panel layout or key bindings.
