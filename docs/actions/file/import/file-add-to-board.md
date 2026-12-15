# Add a file to the board as new buckets

Object: file, intent: import. Back to the [import actions](README.md).

## What it does

The user brings the buckets of a file into the board as copies.

## Human way

Verdict: yes.

- Open a file by the picker, a drop anywhere on the page, or pasted JSON. Choose `Add as copies`. [dialog-open-file](../../../ui-mocks/dialogs/dialog-open-file/), [overlay-file-drop](../../../ui-mocks/saving-and-sharing/overlay-file-drop/), [PRD §9.5 Opening a file, and merging](../../../PRD.md#opening-a-file-and-merging), [PRD §9.7 Saving and sharing](../../../PRD.md#97--saving-and-sharing).

## Program way

Verdict: yes.

- `importJSON(json, parentId?, index?)`. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.5 Opening a file, and merging](../../../PRD.md#opening-a-file-and-merging): the collision count shows before the choice.
- [PRD §9.5 Opening a file, and merging](../../../PRD.md#opening-a-file-and-merging): add and merge have opposite collision rules, so they are two entry points.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable as one step ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). How undo treats a bucket that someone else has since edited is for the review ([PRD §10 Undo with several people](../../../PRD.md#undo-with-several-people)).
- Only a file you choose to merge enters your stack. The merges at joining and reconnecting do not ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

- The §9.5 prose names merge and add. The open-file mock also lists *Skip existing*.
