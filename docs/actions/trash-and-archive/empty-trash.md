# Empty Trash

Group: Trash and archive. Back to the [action list](README.md).

## What it does

The user deletes everything in Trash for good. This cannot be undone.

## Human way

Verdict: yes.

- `[ Empty Trash ]` in the Trash panel. A red level-3 dialog says undo does not reach here. [destructive-dialogs](../../ui-mocks/dialogs/destructive-dialogs/), [trash-and-archive-panels](../../ui-mocks/outline/trash-and-archive-panels/), [PRD §9.5 Destructive actions](../../PRD.md#destructive-actions).
- *Empty Trash* in the free-up-space dialog. [free-up-space-dialog](../../ui-mocks/persistence/free-up-space-dialog/).

## Program way

Verdict: yes.

- `emptyTrash()`. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §8.4 Removing things](../../PRD.md#84--removing-things): one of two irreversible actions. It writes the ids to `deleted`.
- [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch): it empties the undo stack instead of entering it.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- [PRD §10 Undo with several people](../../PRD.md#undo-with-several-people): one DELETE operation reaches every peer. Entries that name those buckets are dropped and their owner is told once.
- [PRD §10 Undo with several people](../../PRD.md#undo-with-several-people): the dialog adds a line for each person who edited a bucket in Trash during the session.

## Open points

None found in the PRD.
