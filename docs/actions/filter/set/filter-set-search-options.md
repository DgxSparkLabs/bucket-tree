# Set how and where the search looks

Object: filter, intent: set. Back to the [set actions](README.md).

## What it does

The user chooses where the search looks, how it matches, and in which fields.

## Human way

Verdict: yes.

- The gear button in the filter bar opens the options. *Search in…* has switches for the board, Archive and Trash. *Match* has *regular expression* and *case sensitive*. *Scope* is *titles and body* (the start), *titles only* or *body only*. [popup-search-options](../../../ui-mocks/outline/popup-search-options/), [bar-filter](../../../ui-mocks/outline/bar-filter/), [PRD §9.3 Filtering](../../../PRD.md#filtering).

## Program way

Verdict: partly (via `find`).

- `find(query, {fields})` takes the fields to search. §11 has nothing for the Archive and Trash switches, regular expression or case. [PRD §11 The API](../../../PRD.md#11--the-api)

## Rules

- [PRD §9.3 Filtering](../../../PRD.md#filtering): Archive and Trash have separate toggles, because finding an old bucket and finding a deleted one are different intents. See [filter-search-archive-and-trash](filter-search-archive-and-trash.md).
- [PRD §9.3 Filtering](../../../PRD.md#filtering): a bad regular expression keeps the last valid result and prints the error.
- Mock popup-search-options: a leading `#` is dropped and the rest is matched against ids, from the start or from the end.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../../PRD.md#81--shape), [PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

- Whether the board switch can be turned off is open (mock README).
- The PRD draws the three groups in a picture and does not write the *Match* and *Scope* choices in text.
