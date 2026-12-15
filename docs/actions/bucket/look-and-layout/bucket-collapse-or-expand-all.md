# Collapse or expand everything

Object: bucket, intent: look and layout. Back to the [look and layout actions](README.md).

## What it does

The user folds or unfolds every bucket at once.

## Human way

Verdict: no.

None yet — gap. No gesture or control is named in the PRD or the mocks.

## Program way

Verdict: yes.

- `collapseAll`, `expandAll`. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §8.7 Collapse across views](../../../PRD.md#87--collapse-across-views): naming a kind applies to every panel of that kind.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../../PRD.md#81--shape), [PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

- No button or key is named for it in the PRD.
