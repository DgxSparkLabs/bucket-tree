# Drop the view that arrived with a link

Group: Saving and sharing. Back to the [action list](README.md).

## What it does

The user returns to their own view after opening a shared one.

## Human way

Verdict: yes.

- `Show everything` on the arrival bar. [bar-share-view-arrival](../../ui-mocks/saving-and-sharing/bar-share-view-arrival/), [PRD §9.7 Where a sender's view lands](../../PRD.md#where-a-senders-view-lands-on-a-recipients-panels).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.7 Where a sender's view lands](../../PRD.md#where-a-senders-view-lands-on-a-recipients-panels): it clears filter, collapse and density together. It restores the recipient's own values, not defaults.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: view state lives in the viewer's own view document, never merged and never sent live ([PRD §8.1 Shape](../../PRD.md#81--shape), [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

- No §11 member does it.
