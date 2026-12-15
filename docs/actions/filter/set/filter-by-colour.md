# Filter by colour

Object: filter, intent: set. Back to the [set actions](README.md).

## What it does

The user shows only buckets with chosen meanings.

## Human way

Verdict: yes.

- Click chips in the legend. Several chips combine with OR. [list-legend](../../../ui-mocks/outline/list-legend/), [PRD §9.3 Filtering](../../../PRD.md#filtering), [PRD §9.3 The legend](../../../PRD.md#the-legend).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.3 Filtering](../../../PRD.md#filtering): three kinds of criteria. Different kinds combine with AND. Values within one kind combine with OR.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../../PRD.md#81--shape), [PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

- No §11 member sets the filter.
