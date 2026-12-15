# Search the board list

Object: board, intent: manage. Back to the [manage actions](README.md).

## What it does

The user finds a board by name.

## Human way

Verdict: yes.

- The search box in the switcher. It filters boards, not buckets. [picker-board](../../../ui-mocks/boards/picker-board/), [PRD §9.8 Boards](../../../PRD.md#98--boards).

## Program way

Verdict: partly (via `boards`).

- `boards()`. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.8 Boards](../../../PRD.md#98--boards): boards are sorted by last touched.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- View only. Not undoable.

## Open points

None found in the PRD.
