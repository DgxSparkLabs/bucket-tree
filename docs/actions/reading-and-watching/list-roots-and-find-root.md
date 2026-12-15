# List the roots and find the root of a bucket

Group: Reading and watching. Back to the [action list](./README.md).

## What it does

An agent lists the roots of the board and asks which root holds a bucket.

## Human way

Verdict: no.

None yet — a person sees roots as rails and panels ([PRD §9.0 Roots appear twice](../../PRD.md#roots-appear-twice-and-that-is-the-design)).

## Program way

Verdict: yes.

- `roots()` lists the roots. `rootOf(id)` names the root that holds a bucket. [PRD §11 The API](../../PRD.md#11--the-api)

## Rules

- [PRD §8.3 What roots change](../../PRD.md#83--what-roots-change): `'root'`, `0` and `null` all mean the primary root. Prefix and tail matching search every root. An ambiguous prefix across roots throws.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: it reads and changes nothing.

## Open points

- §11 does not say what `roots()` returns for each root (a key, a node, or both).
