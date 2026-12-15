# Clear a root

Group: Trash and archive. Back to the [action list](./README.md).

## What it does

A program moves every child of one root to Trash.

## Human way

Verdict: no.

None yet — gap. No gesture or control is named in the PRD or the mocks.

## Program way

Verdict: yes.

- `clear(root)`. It defaults to the primary root. [PRD §8.4 Removing things](../../PRD.md#84--removing-things), [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §8.4 Removing things](../../PRD.md#84--removing-things): children go to Trash. It is reversible.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable as one step ([PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). A move is undone by a new move back, and only if the bucket's edge is still the one this person wrote ([PRD §10 Undo with several people](../../PRD.md#undo-with-several-people)).

## Open points

- No human control is named. The destructive-dialogs mock shows a *Move all 84 buckets to Trash?* dialog. Only the Demo button is named as a trigger.
