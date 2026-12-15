# Clear the filter

Object: filter, intent: use. Back to the [use actions](README.md).

## What it does

The user removes the query, or one kind of criterion.

## Human way

Verdict: yes.

- `Clear` in the filter bar. Each kind can be cleared on its own. [bar-filter](../../../ui-mocks/outline/bar-filter/), [PRD §9.3 Filtering](../../../PRD.md#filtering).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.3 Filtering](../../../PRD.md#filtering): the active query renders as a plain sentence.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../../PRD.md#81--shape), [PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

None found in the PRD.
