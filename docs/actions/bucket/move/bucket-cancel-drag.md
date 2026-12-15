# Cancel a drag

Object: bucket, intent: move. Back to the [move actions](README.md).

## What it does

The user stops a drag in flight. Nothing moves.

## Human way

Verdict: yes.

- `Escape` during a drag. The ghost goes, the indicator clears, the selection stays. [PRD §9.2 Selection and moving](../../../PRD.md#building-a-selection-and-moving-it), [PRD §9.1 Escape, and the layers it resolves against](../../../PRD.md#escape-and-the-layers-it-resolves-against).

## Program way

Verdict: no.

None yet — gap. `dropTargetAt(x, y, excludeId?)` only answers what a drop would do. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.1 Escape and the layers](../../../PRD.md#escape-and-the-layers-it-resolves-against): a drag in flight is layer 3. A modal or popover closes first.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Nothing changes, so there is nothing to undo.

## Open points

- None found in the PRD.
