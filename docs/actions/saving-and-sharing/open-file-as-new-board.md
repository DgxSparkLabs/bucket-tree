# Open a file as a separate board

Group: Saving and sharing. Back to the [action list](README.md).

## What it does

The user opens a file as its own board with a new identity.

## Human way

Verdict: yes.

- Hold `Shift` while dropping, or choose `Open as a separate board`. [file-drop-overlay](../../ui-mocks/saving-and-sharing/file-drop-overlay/), [same-board-dialog](../../ui-mocks/boards/same-board-dialog/), [PRD §9.8 Boards](../../PRD.md#98--boards).

## Program way

Verdict: yes.

- `createBoard` then `importJSON`. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.8 Boards](../../PRD.md#98--boards): a new root uuid is minted, so it is a fork.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Boards are separate documents. Undo is per board and a board switch clears it ([PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

None found in the PRD.
