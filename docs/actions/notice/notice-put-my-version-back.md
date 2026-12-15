# Put my version back after a merge

Object: notice. Back to the [notice actions](README.md).

## What it does

The user puts back one of their own edits that a merge replaced.

## Human way

Verdict: yes.

- `Restore` on a row of the merge list. [notice-merge](../../ui-mocks/live-session/notice-merge/), [PRD §10 After a merge](../../PRD.md#after-a-merge-the-user-is-told-what-it-cost).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §10 After a merge](../../PRD.md#after-a-merge-the-user-is-told-what-it-cost): `Restore` is an ordinary edit with a new stamp, not a rollback. It merges like any edit.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- It is an ordinary edit, so it enters the undo stack like one ([PRD §10 After a merge](../../PRD.md#after-a-merge-the-user-is-told-what-it-cost)).

## Open points

- The place of the Restore row is not drawn in the PRD. See [notice-see-what-merge-replaced](notice-see-what-merge-replaced.md).
