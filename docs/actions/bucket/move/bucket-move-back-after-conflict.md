# Move a bucket back after a conflict

Object: bucket, intent: move. Back to the [move actions](README.md).

## What it does

The user undoes the loss of their own move when another person moved the same bucket just after.

## Human way

Verdict: yes.

- `Move it back` on the toast *Sam moved Review to Rejected just after you*. [notice-live-session](../../../ui-mocks/live-session/notice-live-session/), [PRD §10 Conflicts people can see](../../../PRD.md#conflicts-people-can-see).

## Program way

Verdict: partly (via `move`).

- `move(id, oldParent, oldIndex)` puts the bucket back where it was. §11 has no call that also checks that the other person's move was the one that won. [PRD §11 The API](../../../PRD.md#11--the-api)

## Rules

- [PRD §10 Conflicts people can see](../../../PRD.md#conflicts-people-can-see): the later stamp won.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- [PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people): a move is undone only if the bucket's edge is still the one the person wrote.

## Open points

- §11 has no member for the toast itself. A program reads the old place from its own earlier read and calls `move`.
