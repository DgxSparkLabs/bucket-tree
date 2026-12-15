# Move focus to the next or previous panel

Object: panel, intent: focus. Back to the [focus actions](README.md).

## What it does

The user moves keyboard focus between panels. Nothing else changes.

## Human way

Verdict: yes.

- `Tab` and `Shift+Tab`. [overlay-keyboard](../../../ui-mocks/keyboard/overlay-keyboard/), [PRD §9.11 Keyboard](../../../PRD.md#911--keyboard).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.11 Keyboard](../../../PRD.md#911--keyboard): focus is not selection. What is selected, scrolled to and edited stays as it was.
- [PRD §9.11 Keyboard](../../../PRD.md#911--keyboard): arrows move within a panel. In a text field, `Tab` moves from title to body.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: it is view state.

## Open points

- None found in the PRD.
