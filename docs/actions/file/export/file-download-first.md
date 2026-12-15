# Download first, before a big or final act

Object: file, intent: export. Back to the [export actions](README.md).

## What it does

The user saves a copy of the board before an act that moves many buckets to Trash or deletes for good.

## Human way

Verdict: yes.

- The button `Download first` in the level 2 dialog (*Move all N buckets to Trash?*) and in the level 3 dialog (*Permanently delete N buckets…*). [dialog-destructive](../../../ui-mocks/dialogs/dialog-destructive/), [PRD §9.5 Destructive actions](../../../PRD.md#destructive-actions).

## Program way

Verdict: partly (via `toJSON`).

- `toJSON(pretty?)` returns the board before the act. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.5 Destructive actions](../../../PRD.md#destructive-actions): level 3 is only for emptying Trash and deleting a board. It warns that nothing can undo it.
- [PRD §9.5 Destructive actions](../../../PRD.md#destructive-actions): the confirm button of level 2 is an ordinary button. The confirm button of level 3 is red.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Downloading changes nothing. Not undoable.

## Open points

- §11 has no member that downloads. A program gets the text and saves it itself.
