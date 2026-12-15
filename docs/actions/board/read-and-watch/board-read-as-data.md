# Read the whole board as data

Object: board, intent: read and watch. Back to the [read and watch actions](README.md).

## What it does

An agent gets the whole board as one object, or as JSON text.

## Human way

Verdict: no.

None yet — a person saves a file or a link instead (see [file-download](../../file/export/file-download.md)).

## Program way

Verdict: yes.

- `getState()` returns the state as an object. `toJSON(pretty?)` returns it as JSON text. [PRD §11 The API](../../../PRD.md#11--the-api)

## Rules

- [PRD §11 The API](../../../PRD.md#11--the-api): everything returned is a deep copy, so a change to the result changes nothing on the board.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: it reads and changes nothing.

## Open points

- §11 does not say what `getState()` holds beyond the board. It does not say whether the view document is in it.
