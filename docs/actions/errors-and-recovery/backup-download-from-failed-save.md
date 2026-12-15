# Download a backup from the failed-save bar

Group: Errors and recovery. Back to the [action list](README.md).

## What it does

The user saves the board as a file while the browser cannot store it.

## Human way

Verdict: yes.

- *Download a backup* in the red failed-save bar. The bar cannot be dismissed. [bar-autosave-failed](../../ui-mocks/persistence/bar-autosave-failed/), [PRD §9.6 When a write fails](../../PRD.md#when-a-write-fails).

## Program way

Verdict: partly (via `toJSON`).

- `toJSON(pretty?)` returns the board as JSON text, which a program can save. [PRD §11 The API](../../PRD.md#11--the-api)

## Rules

- [PRD §9.6 When a write fails](../../PRD.md#when-a-write-fails): in-memory state is never discarded. The write failed, the document did not.
- [PRD §9.6 When a write fails](../../PRD.md#when-a-write-fails): the bar is persistent and not dismissible.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: it does not change the board.

## Open points

- See [file-download](../saving-and-sharing/file-download.md), the same file from the Save and share panel.
