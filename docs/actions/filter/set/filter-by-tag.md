# Filter by tag

Object: filter, intent: set. Back to the [set actions](README.md).

## What it does

The user shows only buckets with chosen tags.

## Human way

Verdict: yes.

- The tag picker in the filter. [picker-tag](../../../ui-mocks/outline/picker-tag/), [bar-filter](../../../ui-mocks/outline/bar-filter/), [PRD §9.3 Filtering](../../../PRD.md#filtering).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.3 Filtering](../../../PRD.md#filtering): tags are the third criterion kind.
- [PRD §9.3 Filtering](../../../PRD.md#filtering): a deleted tag drops out of the query and the bar says so once.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../../PRD.md#81--shape), [PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

- No §11 member sets the filter.
