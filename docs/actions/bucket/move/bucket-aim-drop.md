# Ask what a drop would do

Object: bucket, intent: move. Back to the [move actions](README.md).

## What it does

An agent asks what a drop at a point on the screen would do, before it does anything.

## Human way

Verdict: no.

None yet — a person sees the drop indicator ([indicator-canvas-drop](../../../ui-mocks/canvas/indicator-canvas-drop/)).

## Program way

Verdict: yes.

- `dropTargetAt(x, y, excludeId?)`. It uses the same code path as a live drag. [PRD §11 The API](../../../PRD.md#11--the-api)

## Rules

- [PRD §11 The API](../../../PRD.md#11--the-api): a program can aim before it acts.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: it reads and changes nothing.

## Open points

- §11 does not say what `dropTargetAt` returns.
