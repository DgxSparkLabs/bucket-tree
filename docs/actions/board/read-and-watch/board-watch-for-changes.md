# Watch for changes

Object: board, intent: read and watch. Back to the [read and watch actions](README.md).

## What it does

An agent asks to be told each time the board changes.

## Human way

Verdict: no.

None. A person sees the board change.

## Program way

Verdict: yes.

- `onChange(fn)` returns an unsubscribe function. `fn` gets one kind: create, update, remove, move, sort, duplicate, import, merge, setState, clear, layout, select, history, change. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §11 The API](../../../PRD.md#11--the-api): a listener that throws is caught and logged, so it cannot break a mutation.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Reading only. Not undoable.

## Open points

- §11 does not say whether a change by another person in a live session raises an event.
