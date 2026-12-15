# Select the filter matches

Object: filter, intent: use. Back to the [use actions](README.md).

## What it does

The user turns the matches of a query into a selection, then works with the set.

## Human way

Verdict: yes.

- The `Select N` button beside Clear, or `Enter` in the filter box. `Shift+Enter` or `Shift+A` adds to the selection. `A` selects. [button-select-matches](../../../ui-mocks/outline/button-select-matches/), [PRD §9.3 Filtering](../../../PRD.md#filtering), [PRD §9.11 Keyboard](../../../PRD.md#911--keyboard).

## Program way

Verdict: partly (via `find`, `select`).

- `find(query)` then `select(id)`. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.3 Filtering](../../../PRD.md#filtering): the count is in the button's label. It is disabled with a reason when no filter is active.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../../PRD.md#81--shape), [PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

None found in the PRD.
