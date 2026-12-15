# Include child tags in the filter

Object: filter, intent: set. Back to the [set actions](README.md).

## What it does

The user chooses whether a ticked tag also matches the tags below it.

## Human way

Verdict: yes.

- The `include child tags` checkbox in the tag filter. [picker-tag](../../../ui-mocks/outline/picker-tag/), [PRD §9.3 Filtering](../../../PRD.md#filtering).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.3 Filtering](../../../PRD.md#filtering): one setting for the whole tag criterion, not one per tag.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../../PRD.md#81--shape), [PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

- No §11 member sets it.
