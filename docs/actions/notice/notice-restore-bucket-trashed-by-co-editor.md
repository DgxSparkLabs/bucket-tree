# Restore a bucket that a co-editor trashed under you

Object: notice. Back to the [notice actions](README.md).

## What it does

The user brings back a bucket that another person moved to Trash while the user was editing it.

## Human way

Verdict: yes.

- `Restore it` on the bar *Dana moved this to Trash. Your edits are kept there.* The user's open field stays open. [notice-live-session](../../ui-mocks/live-session/notice-live-session/), [PRD §10 Conflicts people can see](../../PRD.md#conflicts-people-can-see).

## Program way

Verdict: yes.

- `restore(id)`. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §10 Conflicts people can see](../../PRD.md#conflicts-people-can-see): the trash is a move and the edit is a field. They merge on their own, so the edit lands in the bucket in Trash.
- [PRD §10 Conflicts people can see](../../PRD.md#conflicts-people-can-see): a bar is for a condition that is still true. A toast is for something that happened.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Several people: see the rules above. Whose undo reverts this is for the review.

## Open points

- None found in the PRD.
