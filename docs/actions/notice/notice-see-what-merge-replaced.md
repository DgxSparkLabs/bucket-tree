# See what a merge replaced

Object: notice. Back to the [notice actions](README.md).

## What it does

The user opens the list of the edits of their own that a merge replaced.

## Human way

Verdict: yes.

- `see them` on the merge notice. One row per field or edge: the bucket, what the user's side held, what replaced it. [notice-merge](../../ui-mocks/live-session/notice-merge/), [PRD §10 After a merge, the user is told what it cost](../../PRD.md#after-a-merge-the-user-is-told-what-it-cost).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §10 After a merge](../../PRD.md#after-a-merge-the-user-is-told-what-it-cost): the notice counts only what was replaced, never what was added or merged cleanly.
- [PRD §10 After a merge](../../PRD.md#after-a-merge-the-user-is-told-what-it-cost): the list is kept until the next merge. It is not written to the document.
- [PRD §10 After a merge](../../PRD.md#after-a-merge-the-user-is-told-what-it-cost): nothing here is a conflict dialog. The merge never waits for a decision.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: it only shows a list.

## Open points

- Where the notice appears on the screen is open ([PRD §12 Open questions](../../PRD.md#12--open-questions), notices).
