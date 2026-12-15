# Work with ids and the version

Object: board, intent: read and watch. Back to the [read and watch actions](README.md).

## What it does

An agent makes, reads and decodes ids, and reads the version of the app.

## Human way

Verdict: no.

None yet — a person sees the last six characters of an id on the card ([PRD §9.1 The card](../../../PRD.md#91--the-card)).

## Program way

Verdict: yes.

- `uuid7()` makes an id. `shortId(id)` gives the six-character tail. `createdAt(id)` gives the date the id encodes. `resolveId(id)` turns what a person types into the full id. `version` and `ROOT_ID` are constants. [PRD §11 The API](../../../PRD.md#11--the-api)

## Rules

- [PRD §8.8 Identity](../../../PRD.md#88--identity): ids are UUIDv7 with a monotonic counter. There is no timestamp field. `createdAt` decodes the id.
- [PRD §8.8 Identity](../../../PRD.md#88--identity): cards show the last six hex characters, because v7 heads are near-identical for buckets made seconds apart.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: it reads and changes nothing.

## Open points

None found in the PRD.
