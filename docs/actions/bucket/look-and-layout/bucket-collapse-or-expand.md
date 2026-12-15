# Collapse or expand a bucket

Object: bucket, intent: look and layout. Back to the [look and layout actions](README.md).

## What it does

The user folds or unfolds the children of a bucket in this view.

## Human way

Verdict: yes.

- The chevron in the card header or Outline row. `Space` toggles the selection's children. `←` and `→`. [card-bucket](../../../ui-mocks/cards/card-bucket/), [panel-outline](../../../ui-mocks/outline/panel-outline/), [PRD §9.1 Collapse](../../../PRD.md#collapse), [PRD §9.11 Keyboard](../../../PRD.md#911--keyboard).

## Program way

Verdict: yes.

- `collapse(id, views)`, `expand(id, views)`, `toggleCollapse(id, views)`, `isCollapsed(id, view)`. Views are `canvas` and `tree`. [PRD §8.7 Collapse across views](../../../PRD.md#87--collapse-across-views).

## Rules

- [PRD §8.7 Collapse across views](../../../PRD.md#87--collapse-across-views): the first listed view decides the direction of a toggle. Both are written.
- [PRD §8.7 Collapse across views](../../../PRD.md#87--collapse-across-views): the keyboard rule is any view expanded collapses all.
- [PRD §9.1 Collapse](../../../PRD.md#collapse): the chevron hides the children area only. Body and ribbon follow the text state.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../../PRD.md#81--shape), [PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).
- [PRD §9.7 Where a sender's view lands](../../../PRD.md#where-a-senders-view-lands-on-a-recipients-panels): a fold is never shared live. Each person folds their own view.

## Open points

None found in the PRD.
