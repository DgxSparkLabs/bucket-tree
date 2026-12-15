# Resolve a key conflict

Group: Layout. Back to the [action list](README.md).

## What it does

The user decides what happens when a new chord is already in use, or the browser keeps it.

## Human way

Verdict: yes.

- In the rebind panel, a chord in use shows *Ctrl+D is already 'duplicate' in BOARD.* with *Use it here and unbind duplicate* and *Cancel*. A chord the browser claims is refused with the reason, for example *Ctrl+T opens a browser tab and never reaches the page*. [panel-keyboard-rebind](../../ui-mocks/keyboard/panel-keyboard-rebind/), [PRD §9.11 Keyboard](../../PRD.md#911--keyboard).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.11 Keyboard](../../PRD.md#911--keyboard): conflicts are shown and resolved explicitly, never silently.
- [PRD §9.11 Keyboard](../../PRD.md#911--keyboard): browser-reserved chords are refused with the reason.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Layout and key bindings are workspace data kept in this browser. Layout never travels in a share link and has its own undo stack of twenty ([PRD §9.4 Panels and layout](../../PRD.md#94--panels-and-layout)).

## Open points

None found in the PRD.
