# Read the structure from the page

Object: board, intent: read and watch. Back to the [read and watch actions](README.md).

## What it does

An agent reads the tree from the page itself, without running code and without pictures.

## Human way

Verdict: no.

None. A person reads the structure by looking.

## Program way

Verdict: yes.

- Attributes on the page. Cards carry `data-id`, `data-short`, `data-depth`, `data-layout`. Each children area carries `data-parent`. The root element carries `data-board`. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §11 The API](../../../PRD.md#11--the-api): a short id that starts with a digit must be quoted in a CSS attribute selector.
- [PRD §11 The API](../../../PRD.md#11--the-api): where the platform has no such attributes, an accessibility tree carries the same four facts, or `outline()` is the whole answer.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Reading only. Not undoable.

## Open points

- None found in the PRD.
