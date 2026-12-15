# Check the board and count its buckets

Object: board, intent: read and watch. Back to the [read and watch actions](README.md).

## What it does

An agent checks that the board is well formed and counts what is on it.

## Human way

Verdict: no.

None yet — a person sees the count, the depth and the selected id in the status bar ([PRD §9.10 System feedback](../../../PRD.md#910--system-feedback)).

## Program way

Verdict: yes.

- `validate()` checks the board. `stats()` gives its numbers. `count()` counts the primary root. `count('trash')` counts Trash. [PRD §11 The API](../../../PRD.md#11--the-api)

## Rules

- [PRD §8.3 What roots change](../../../PRD.md#83--what-roots-change): `validate()` has one error class for the same id in two roots. It is not the same as a duplicate inside one tree.
- [PRD §8.3 What roots change](../../../PRD.md#83--what-roots-change): `count()`, `stats()` and the status bar leave out Archive and Trash. `count('trash')` is explicit.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: it reads and changes nothing.

## Open points

- §11 does not list the fields of `stats()`.
