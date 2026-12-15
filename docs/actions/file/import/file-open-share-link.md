# Open a share link

Object: file, intent: import. Back to the [import actions](README.md).

## What it does

The user opens a link someone sent.

## Human way

Verdict: yes.

- Open the URL. A new board opens without a question. For a board already held, a dialog offers merge, separate board or replace. [dialog-same-board](../../../ui-mocks/boards/dialog-same-board/), [bar-link-unreadable](../../../ui-mocks/boards/bar-link-unreadable/), [PRD §9.8 Booting with a share link](../../../PRD.md#booting-with-a-share-link).

## Program way

Verdict: partly (via `importJSON`, `mergeJSON`).

- `importJSON(json, parentId?, index?)`, `mergeJSON(json, {onConflict})`. They do not read a link. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.8 Booting with a share link](../../../PRD.md#booting-with-a-share-link): decode, read the root uuid, check the index, apply the view slice, then write. A failed link never costs the existing board.
- [PRD §9.8 Booting with a share link](../../../PRD.md#booting-with-a-share-link): the fragment is cleared once resolved.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- [PRD §10 After a merge](../../../PRD.md#after-a-merge-the-user-is-told-what-it-cost): a merge tells the user what it replaced.

## Open points

None found in the PRD.
