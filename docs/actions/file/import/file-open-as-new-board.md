# Open a file as a separate board

Object: file, intent: import. Back to the [import actions](README.md).

## What it does

The user opens a file as its own board with a new identity.

## Human way

Verdict: yes.

- Hold `Shift` while dropping, or choose `Open as a separate board`. [overlay-file-drop](../../../ui-mocks/saving-and-sharing/overlay-file-drop/), [dialog-same-board](../../../ui-mocks/boards/dialog-same-board/), [PRD §9.8 Boards](../../../PRD.md#98--boards).

## Program way

Verdict: yes.

- `createBoard` then `importJSON`. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.8 Boards](../../../PRD.md#98--boards): a new root uuid is minted, so it is a fork.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Boards are separate documents. Undo is per board and a board switch clears it ([PRD §9.6 Undo](../../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)).

## Open points

None found in the PRD.
