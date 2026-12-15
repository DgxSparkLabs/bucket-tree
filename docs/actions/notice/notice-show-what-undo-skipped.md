# Show what an undo skipped

Object: notice. Back to the [notice actions](README.md).

## What it does

The user sees which parts of their undo did not apply because someone else changed them.

## Human way

Verdict: yes.

- `show it` on the notice *Undid colour on Review. Title not undone: Dana changed it after you.* [notice-live-session](../../ui-mocks/live-session/notice-live-session/), [PRD §10 Undo with several people](../../PRD.md#undo-with-several-people).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §10 Undo with several people](../../PRD.md#undo-with-several-people): a field is reverted only if it still holds the value this person wrote. Otherwise it is skipped and the person is told who changed it.
- [PRD §10 Undo with several people](../../PRD.md#undo-with-several-people): a partial undo is never shown as a whole one.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: it only shows a list.

## Open points

- None found in the PRD.
