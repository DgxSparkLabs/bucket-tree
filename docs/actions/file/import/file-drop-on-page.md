# Drop a file on the page

Object: file, intent: import. Back to the [import actions](README.md).

## What it does

The user drags a .json file onto the page. By default its buckets are added to the board. Holding Shift opens it as a new board.

## Human way

Verdict: yes.

- Drag a file over the page. The overlay names both ways and swaps live when Shift is held. A file that is not JSON is refused with a grey overlay, and several files are refused. [overlay-file-drop](../../../ui-mocks/saving-and-sharing/overlay-file-drop/), [PRD §9.5 Opening a file](../../../PRD.md#opening-a-file-and-merging).

## Program way

Verdict: yes.

- `importJSON(json, parentId?, index?)` adds. `createBoard` then `importJSON` opens as a new board. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.5 Opening a file, and merging](../../../PRD.md#opening-a-file-and-merging): one loader serves three routes: the picker, a drop anywhere and pasted JSON.
- Mock overlay-file-drop: replacing the board is never reachable by drag. It stays an explicit action with its own confirmation.
- Mock overlay-file-drop: a drop while a modal is open is refused and the modal keeps focus.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Several people: see file-add-to-board and file-open-as-new-board.

## Open points

- A setting that flips the default (add or open as new) is named in the PRD without a control.
