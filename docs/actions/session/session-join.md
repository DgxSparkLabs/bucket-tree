# Join a live session

Object: session. Back to the [session actions](README.md).

## What it does

The user opens the session link and joins.

## Human way

Verdict: yes.

- Open the link. A joiner who already has the board is asked first: merge, or keep mine as a separate board and join with theirs. [panel-save-and-share](../../ui-mocks/saving-and-sharing/panel-save-and-share/), [PRD §10 The session](../../PRD.md#the-session), [PRD §10 Live co-editing](../../PRD.md#live-co-editing).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §10 The session](../../PRD.md#the-session): a late joiner gets a full snapshot, then the stream.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch): joining clears the undo stack. The joining merge never enters it.
- [PRD §10 After a merge](../../PRD.md#after-a-merge-the-user-is-told-what-it-cost): the joining merge raises the *what the merge replaced* notice.

## Open points

- No §11 member joins a session.
