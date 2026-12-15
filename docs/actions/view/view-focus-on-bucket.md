# Focus a canvas on one bucket

Object: view. Back to the [view actions](README.md).

## What it does

The user makes one canvas panel show only one bucket and its subtree.

## Human way

Verdict: yes.

- Panel `⋮` menu, `Focus here`. Or double-click a card background. Or drag a bucket onto another canvas panel's header. [header-canvas](../../ui-mocks/canvas/header-canvas/), [PRD §9.2 Scoping a canvas](../../PRD.md#scoping-a-canvas-to-a-subtree).

## Program way

Verdict: no.

- None yet — gap. `focusNode` is listed under VIEW with no signature, so §11 does not say whether it sets the focus of one canvas panel. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.2 Scoping a canvas](../../PRD.md#scoping-a-canvas-to-a-subtree): focus is per panel instance. A focused canvas is a view, not a mode.
- [PRD §9.2 Scoping a canvas](../../PRD.md#scoping-a-canvas-to-a-subtree): a trashed focus is followed into Trash. A destroyed one falls back to the whole board with a toast.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../PRD.md#81--shape), [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).
- [PRD §9.7 Where a sender's view lands](../../PRD.md#where-a-senders-view-lands-on-a-recipients-panels): a focus is owned by a panel and applies to the recipient's focused canvas.

## Open points

- Which §11 member sets a panel focus is not stated. `focusNode` has no signature in §11. See also [selection-centre](../selection/selection-centre.md), which reads it as a centring call.
