# Read a bucket and its place in the tree

Object: bucket, intent: read and export. Back to the [read and export actions](README.md).

## What it does

An agent reads one bucket, where it sits, and what is around it.

## Human way

Verdict: no.

None yet — no control reads one bucket by member. A person reads it on the card, the Outline and the status bar.

## Program way

Verdict: yes.

- `get(id)` returns the bucket. `exists(id)` says whether it is there. `parent(id)`, `children(id)`, `depth(id)` and `path(id)` give its place. `descendants(id, from, to)` and `ancestors(id, from, to)` give the lines above and below it. `resolveId(id)` turns a tail, a prefix or `'root'` into the full id, or null. [PRD §11 The API](../../../PRD.md#11--the-api)

## Rules

- [PRD §11 The API](../../../PRD.md#11--the-api): any id argument accepts a full uuid, a unique tail, a unique prefix, or `'root'`, `null`, `0` for the primary root.
- [PRD §11 The API](../../../PRD.md#11--the-api): `exists`, `get` and `resolveId` never throw. Any other call throws `No such node: <arg> (<context>)` for an id it cannot resolve.
- [PRD §11 The API](../../../PRD.md#11--the-api): everything returned is a deep copy.
- [PRD §8.8 Identity](../../../PRD.md#88--identity): an ambiguous short id resolves to null, never to the first match.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: it reads and changes nothing.

## Open points

- §11 gives `descendants` and `ancestors` the arguments `from` and `to` and does not say what they count from.
