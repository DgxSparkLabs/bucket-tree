# Retry after a failed save

Group: History and undo. Back to the [action list](README.md).

## What it does

The app retries a save that failed because storage is full. The user can also ask for it by acting. The two ways out are separate actions: [free-up-space](../errors-and-recovery/free-up-space.md) and [download-backup-from-failed-save](../errors-and-recovery/download-backup-from-failed-save.md).

## Human way

Verdict: yes.

- The red bar retries on the next user action, at most once every thirty seconds. It offers `Download a backup` ([download-backup-from-failed-save](../errors-and-recovery/download-backup-from-failed-save.md)) and `Free up space` ([free-up-space](../errors-and-recovery/free-up-space.md)). The bar cannot be dismissed. [autosave-failed-bar](../../ui-mocks/persistence/autosave-failed-bar/), [free-up-space-dialog](../../ui-mocks/persistence/free-up-space-dialog/), [PRD §9.6 When a write fails](../../PRD.md#when-a-write-fails).

## Program way

Verdict: partly (via `saveNow`).

- `saveNow()` forces a write. It is a test member. It does not free space. [PRD §9.6 Autosave](../../PRD.md#autosave), [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.6 When a write fails](../../PRD.md#when-a-write-fails): the trigger is a thrown write, not a threshold.
- [PRD §9.6 When a write fails](../../PRD.md#when-a-write-fails): the bar clears the moment a write succeeds.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Each peer saves its own copy under its own lock.

## Open points

None found in the PRD.
