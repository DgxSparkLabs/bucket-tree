# Choose another panel when a leaf names one this build lacks

Object: panel, intent: open and close. Back to the [open and close actions](README.md).

## What it does

The user picks a panel for a spot whose saved panel does not exist in this build.

## Human way

Verdict: yes.

- The button `Choose another` in that spot. [picker-panel](../../../ui-mocks/panels-and-layout/picker-panel/), [PRD §9.4 Panels and layout](../../../PRD.md#94--panels-and-layout).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.4 Panels and layout](../../../PRD.md#94--panels-and-layout): the panel picker lists every panel and hides none. Choosing an open panel moves it here. Choosing Canvas when one is open adds a second canvas.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable on its own: layout changes have their own undo.

## Open points

- See also [panel-open-from-picker](panel-open-from-picker.md).
