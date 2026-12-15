# Hide or show a panel

Object: panel, intent: open and close. Back to the [open and close actions](README.md).

## What it does

The user closes a panel or brings a closed one back.

## Human way

Verdict: yes.

- Panel `⋮` menu, or click the collapsed rail. The panel picker lists panels that can open: see [panel-open-from-picker](panel-open-from-picker.md). [picker-panel](../../../ui-mocks/panels-and-layout/picker-panel/), [diagram-panel-kinds](../../../ui-mocks/screen-structure/diagram-panel-kinds/), [PRD §9.4 Panels and layout](../../../PRD.md#94--panels-and-layout).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.4 Panels and layout](../../../PRD.md#94--panels-and-layout): at least one canvas must remain.
- [PRD §9.3 Trash, Archive and Checkpoints panels](../../../PRD.md#the-trash-archive-and-checkpoints-panels): closing Trash does not empty it. The rail stays the way back.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Layout and key bindings are workspace data kept in this browser. Layout never travels in a share link and has its own undo stack of twenty ([PRD §9.4 Panels and layout](../../../PRD.md#94--panels-and-layout)).

## Open points

- No §11 member is named for panel layout or key bindings.
