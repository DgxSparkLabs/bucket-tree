# Merge a file into the board

Object: file, intent: import. Back to the [import actions](README.md).

## What it does

The user updates matching buckets from a file and adds the new ones.

## Human way

Verdict: yes.

- Open a file, choose `Merge`. It is the default. The dialog also offers `Add as copies` and `Skip existing` (adds the new buckets, leaves the matching ones alone). The mock names `Skip existing`, the PRD text does not (GAPS (c)). [dialog-open-file](../../../ui-mocks/dialogs/dialog-open-file/), [PRD §9.5 Opening a file, and merging](../../../PRD.md#opening-a-file-and-merging).

## Program way

Verdict: yes.

- `mergeJSON(json, {onConflict: 'theirs'|'mine'})`. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.5 Opening a file, and merging](../../../PRD.md#opening-a-file-and-merging): stamps decide every field. `onConflict` decides only what the stamps cannot.
- [PRD §10 After a merge](../../../PRD.md#after-a-merge-the-user-is-told-what-it-cost): the user is told what the merge replaced.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable as one step ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). How undo treats a bucket that someone else has since edited is for the review ([PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people)).
- [PRD §10 Merging](../../../PRD.md#10--merging): the merge function is the same one a live session runs.

## Open points

None found in the PRD.
