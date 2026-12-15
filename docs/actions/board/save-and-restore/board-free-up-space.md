# Free up space

Object: board, intent: save and restore. Back to the [save and restore actions](README.md).

## What it does

The user frees browser storage when the board can no longer be saved.

## Human way

Verdict: yes.

- *Free up space* in the red failed-save bar opens a dialog. Rows: *Checkpoints* (count, size, *Review*), *Other boards* (count, size, *Review*), *This board* (size only), and *Emptying Trash frees 210 KB* with *Empty Trash*. The dialog gains rows as things to free appear. [dialog-free-up-space](../../../ui-mocks/persistence/dialog-free-up-space/), [bar-autosave-failed](../../../ui-mocks/persistence/bar-autosave-failed/), [PRD §9.6 When a write fails](../../../PRD.md#when-a-write-fails).

## Program way

Verdict: partly (via `emptyTrash`, `deleteBoard`).

- `emptyTrash()` empties Trash. `deleteBoard` removes another board. §11 has no member for checkpoints. [PRD §11 The API](../../../PRD.md#11--the-api)

## Rules

- [PRD §9.6 When a write fails](../../../PRD.md#when-a-write-fails): the dialog lists whatever can be freed at the time. It is never a dead button. Where there are no checkpoints or other boards it offers Trash and a download.
- [PRD §9.6 When a write fails](../../../PRD.md#when-a-write-fails): the usage figure is only the headline. It never decides when the bar shows.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Each peer saves its own copy under its own lock. What the row *Review* does to other people's boards is not stated.

## Open points

- Which dialog the *Empty Trash* button opens is open (the tier-3 dialog of §9.5; mock README).
- See [board-retry-save](board-retry-save.md) for the retry that happens by itself and [file-download-backup-after-failed-save](../../file/export/file-download-backup-after-failed-save.md).
