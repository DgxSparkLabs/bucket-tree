# Follow a reference chip

Object: reference. Back to the [reference actions](README.md).

## What it does

The user acts on a reference chip shown in a body.

## Human way

Verdict: yes.

- Click a chip. A trashed target offers `Restore`. An archived target jumps to it. [chip-reference](../../ui-mocks/references/chip-reference/), [PRD §9.9 References](../../PRD.md#99--references).

## Program way

Verdict: partly (via `get`, `path`, `find`).

- `get(id)`, `path(id)` and `find(query)` read a target. No follow call exists. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.9 References](../../PRD.md#99--references): a reference into Trash or Archive still resolves. Deleting a bucket does not break its references.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Following a link changes only the view. Not undoable.

## Open points

- What a click on a live chip does is not stated in the PRD text. The mock README does not say either.
