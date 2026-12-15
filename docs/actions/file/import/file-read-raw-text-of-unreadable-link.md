# Read the raw text of a link that could not be read

Object: file, intent: import. Back to the [import actions](README.md).

## What it does

The user sees the raw text of a share link that the app could not decode. The board they had stays open.

## Human way

Verdict: yes.

- A bar offers the raw text. [bar-link-unreadable](../../../ui-mocks/boards/bar-link-unreadable/), [PRD §9.8 Booting with a share link](../../../PRD.md#booting-with-a-share-link).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.8 Booting with a share link](../../../PRD.md#booting-with-a-share-link): an unreadable, cut-off or unknown-version link is ignored. The workspace opens as usual.
- [PRD §9.8 Booting with a share link](../../../PRD.md#booting-with-a-share-link): a failed link never costs the user the board they already had.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: nothing in the board changes.

## Open points

- The exact words of the bar, and whether the bar can be dismissed (mock README).
