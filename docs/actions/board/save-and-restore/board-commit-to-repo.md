# Commit the board to a repo

Object: board, intent: save and restore. Back to the [save and restore actions](README.md).

## What it does

The user sends the board to a GitHub repo, as plain or compressed text.

## Human way

Verdict: yes.

- `Commit to repo` and `Commit compressed` in Save and share, with a size meter. [panel-save-and-share](../../../ui-mocks/saving-and-sharing/panel-save-and-share/), [PRD §9.7 Saving and sharing](../../../PRD.md#97--saving-and-sharing).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.7 Saving and sharing](../../../PRD.md#97--saving-and-sharing): there is no GitHub token, ever. The meter shows size against about 6 KB.
- [PRD §9.7 Saving and sharing](../../../PRD.md#97--saving-and-sharing): the compressed row keeps a permanent warning that it is an unreadable blob.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Exporting does not change the board. Not undoable.

## Open points

- No §11 member sends a commit.
