# Export one bucket and its subtree as JSON

Object: bucket, intent: read and export. Back to the [read and export actions](README.md).

## What it does

The user, or a program, gets the JSON text of one bucket with everything under it.

## Human way

Verdict: partly: control not named.

- The PRD names an Export modal and does not name the control that opens it.
- The Export modal shows the JSON text. Escape closes it. [PRD §9.1 Escape and the layers](../../../PRD.md#escape-and-the-layers-it-resolves-against).

## Program way

Verdict: yes.

- `exportNode(id)`. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §8.5 Cut, copy, paste](../../../PRD.md#85--moving-things-cut-copy-paste): copy uses the same export.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Reading only. Not undoable.

## Open points

- Which control opens the Export modal is not named in the PRD.
