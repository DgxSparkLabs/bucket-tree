# Filter by text

Object: filter, intent: set. Back to the [set actions](README.md).

## What it does

The user types a query. Buckets that do not match dim and keep their place.

## Human way

Verdict: yes.

- The search box in the filter bar. `/` focuses it. Options are behind the gear button: see [filter-set-search-options](filter-set-search-options.md). [bar-filter](../../../ui-mocks/outline/bar-filter/), [popup-search-options](../../../ui-mocks/outline/popup-search-options/), [PRD §9.3 Filtering](../../../PRD.md#filtering).

## Program way

Verdict: partly (via `find`).

- `find(query, {fields})` returns matches. It is not the shared filter query object. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.3 Filtering](../../../PRD.md#filtering): one query object, rendered by every view. The query also matches ids, and a leading `#` is stripped.
- [PRD §9.3 Filtering](../../../PRD.md#filtering): a bad regular expression keeps the last valid result and prints the error.
- [PRD §9.3 Filtering](../../../PRD.md#filtering): a match inside a folded container opens the path, then restores it when the filter clears.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../../PRD.md#81--shape), [PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).
- [PRD §9.7 Where a sender's view lands](../../../PRD.md#where-a-senders-view-lands-on-a-recipients-panels): the filter is owned by the viewer and applies to every view on a share link.

## Open points

- §11 has no member that sets the shared filter query.
