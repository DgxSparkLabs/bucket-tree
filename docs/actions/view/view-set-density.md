# Set the density of the canvas

Object: view. Back to the [view actions](README.md).

## What it does

The user chooses how much every card shows, as a ceiling over the cards.

## Human way

Verdict: yes.

- Segmented control in the view cluster of the toolbar. It stays lit with a dot when it is not Comfortable. [button-density](../../ui-mocks/cards/button-density/), [PRD §9.1 Density](../../PRD.md#density).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.1 Density](../../PRD.md#density): Comfortable is the identity value.
- [PRD §9.1 Density](../../PRD.md#density): the lens is a minimum over the card's own text state. It changes no card.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../PRD.md#81--shape), [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).
- [PRD §9.7 Where a sender's view lands](../../PRD.md#where-a-senders-view-lands-on-a-recipients-panels): density travels in a share link and applies to the recipient's focused canvas.

## Open points

- No §11 member sets density.
