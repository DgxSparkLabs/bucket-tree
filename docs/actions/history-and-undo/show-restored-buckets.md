# Show the buckets a restore moved

Group: History and undo. Back to the [action list](README.md).

## What it does

The user looks at what a restore sent to Trash.

## Human way

Verdict: yes.

- `Show them` on the restore notice opens Trash filtered to that person's buckets. [restore-notices](../../ui-mocks/persistence/restore-notices/), [PRD §9.6 Checkpoints](../../PRD.md#checkpoints).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.6 Checkpoints](../../PRD.md#checkpoints): both notices are view-only. They are never saved or undone.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- [PRD §9.6 Checkpoints](../../PRD.md#checkpoints): a peer's notice counts only that peer's own buckets.

## Open points

None found in the PRD.
