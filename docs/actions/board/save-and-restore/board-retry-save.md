# Retry after a failed save

Object: board, intent: save and restore. Back to the [save and restore actions](README.md).

## What it does

The app retries a save that failed because storage is full. The user can also ask for it by acting. The two ways out are separate actions: [board-free-up-space](board-free-up-space.md) and [file-download-backup-after-failed-save](../../file/export/file-download-backup-after-failed-save.md).

## Human way

Verdict: yes.

- The red bar retries on the next user action, at most once every thirty seconds. It offers `Download a backup` ([file-download-backup-after-failed-save](../../file/export/file-download-backup-after-failed-save.md)) and `Free up space` ([board-free-up-space](board-free-up-space.md)). The bar cannot be dismissed. [bar-autosave-failed](../../../ui-mocks/persistence/bar-autosave-failed/), [dialog-free-up-space](../../../ui-mocks/persistence/dialog-free-up-space/), [PRD §9.6 When a write fails](../../../PRD.md#when-a-write-fails).

## Program way

Verdict: partly (via `saveNow`).

- `saveNow()` forces a write. It is a test member. It does not free space. [PRD §9.6 Autosave](../../../PRD.md#autosave), [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.6 When a write fails](../../../PRD.md#when-a-write-fails): the trigger is a thrown write, not a threshold.
- [PRD §9.6 When a write fails](../../../PRD.md#when-a-write-fails): the bar clears the moment a write succeeds.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Each peer saves its own copy under its own lock.

## Open points

None found in the PRD.
