# Read the tree as indented text

Object: board, intent: read and watch. Back to the [read and watch actions](README.md).

## What it does

An agent reads the whole tree, or one subtree, as indented text. It can also ask the API to describe itself.

## Human way

Verdict: no.

None. A person reads the tree on the canvas and in the Outline.

## Program way

Verdict: yes.

- `outline(id, maxBody)`. It defaults to the primary root and 40 characters of body. `help()` describes the API. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §11 The API](../../../PRD.md#11--the-api): the format is part of the contract. Two spaces per level, `- ` on every line below the root, `[short]` then the title, `  — ` then the body.
- [PRD §11 The API](../../../PRD.md#11--the-api): whitespace in the body is collapsed and the body is cut to `maxBody` with an ellipsis. With an empty body the dash is left out.
- [PRD §9.8 First run, end to end](../../../PRD.md#first-run-end-to-end): a console banner names `BT.help()`, `BT.outline()` and `BT.getState()`.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Reading only. Not undoable.

## Open points

- None found in the PRD.
