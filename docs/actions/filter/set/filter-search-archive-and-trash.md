# Search Archive and Trash

Object: filter, intent: set. Back to the [set actions](README.md).

## What it does

The user adds Archive or Trash to the places the filter looks in.

## Human way

Verdict: yes.

- Separate toggles in the search options. Both are off by default. [popup-search-options](../../../ui-mocks/outline/popup-search-options/), [PRD §9.3 Filtering](../../../PRD.md#filtering).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.3 Filtering](../../../PRD.md#filtering): two toggles, because finding something old and finding something deleted are different intents.
- [PRD §8.3 What roots change](../../../PRD.md#83--what-roots-change): matches from another root show that root's glyph.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../../PRD.md#81--shape), [PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

- `find` has no argument for roots in §11.
