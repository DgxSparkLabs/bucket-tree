# Select every bucket in a references tree

Object: reference. Back to the [reference actions](README.md).

## What it does

The user turns the shown references into a selection to move or act on together.

## Human way

Verdict: yes.

- `Select all 9` in the References panel footer. [panel-references](../../ui-mocks/references/panel-references/), [PRD §9.9 References](../../PRD.md#99--references).

## Program way

Verdict: partly (via `select`).

- `select(id)` with ids from your own reading. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.9 References](../../PRD.md#99--references): `Select all N` feeds multi-selection. There is one selection.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Selection is view state. Not undoable.

## Open points

None found in the PRD.
