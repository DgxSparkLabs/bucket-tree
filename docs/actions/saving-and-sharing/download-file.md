# Download the board as a file

Group: Saving and sharing. Back to the [action list](README.md).

## What it does

The user saves the board as a JSON file.

## Human way

Verdict: yes.

- `Download file` in Save and share. [save-and-share-panel](../../ui-mocks/saving-and-sharing/save-and-share-panel/), [PRD §9.7 Saving and sharing](../../PRD.md#97--saving-and-sharing).

## Program way

Verdict: yes.

- `toJSON(pretty?)`, `exportNode(id)`. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.7 Saving and sharing](../../PRD.md#97--saving-and-sharing): a file carries the board document alone. View rows are greyed with a reason.
- [PRD §8.3 What roots change](../../PRD.md#83--what-roots-change): Archive and Trash are choices on the panel, off by default.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Exporting does not change the board. Not undoable.

## Open points

None found in the PRD.
