# Dismiss the merge notice

Object: notice. Back to the [notice actions](README.md).

## What it does

The user closes the merge notice. It stays until the user does.

## Human way

Verdict: partly: control not named.

- The PRD says the notice stays until dismissed and names no control that dismisses it. The notice-merge mock does not draw one.
- The notice persists until dismissed. [notice-merge](../../ui-mocks/live-session/notice-merge/), [PRD §10 After a merge](../../PRD.md#after-a-merge-the-user-is-told-what-it-cost).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §10 After a merge](../../PRD.md#after-a-merge-the-user-is-told-what-it-cost): the notice does not time out, because a toast that expires while the user reads a diff has failed.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: it changes only what is shown.

## Open points

- The control that dismisses is not drawn. The mock README asks whether the bar can be dismissed.
