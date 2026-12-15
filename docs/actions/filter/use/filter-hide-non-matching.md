# Hide buckets that do not match

Object: filter, intent: use. Back to the [use actions](README.md).

## What it does

The user hides non-matching buckets instead of dimming them.

## Human way

Verdict: yes.

- The `hide non-matching` toggle. [popup-search-options](../../../ui-mocks/outline/popup-search-options/), [PRD §9.3 Filtering](../../../PRD.md#filtering).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.3 Filtering](../../../PRD.md#filtering): dimmed cards stay valid drop targets. Ancestors of a match stay in a muted style.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../../PRD.md#81--shape), [PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

None found in the PRD.
