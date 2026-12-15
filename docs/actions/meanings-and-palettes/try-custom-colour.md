# Try a custom colour on a bucket

Group: Meanings and palettes. Back to the [action list](README.md).

## What it does

The user picks any colour for a bucket. It becomes a try: a meaning with no name yet.

## Human way

Verdict: yes.

- `Custom…` in the colour menu. A picker and hex field with Cancel and Apply. If a meaning is very close, a blue box offers `Use <name>` or `Keep mine`. [custom-colour-dialog](../../ui-mocks/colours/custom-colour-dialog/), [colour-menu](../../ui-mocks/colours/colour-menu/), [PRD §9.1 The colour picker](../../PRD.md#the-colour-picker).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.1 The colour picker](../../PRD.md#the-colour-picker): a try is a hidden draft meaning with a random id and an empty name.
- [PRD §9.1 The colour picker](../../PRD.md#the-colour-picker): very close is CIEDE2000 below 2 by default, and the box always asks.
- [PRD §9.1 The colour picker](../../PRD.md#the-colour-picker): a try that no bucket uses is removed from *Not saved yet*. Its colour stays in Recent colours (at most eight, per person).

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: Custom…, Use and Keep mine each undo with one Ctrl+Z ([PRD §9.1 The colour picker](../../PRD.md#the-colour-picker)).
- Tries are shared. A very close try of a co-editor gets the same offer ([PRD §9.1 The colour picker](../../PRD.md#the-colour-picker)).

## Open points

- §11 has members for meanings and palettes, but none for this action.
