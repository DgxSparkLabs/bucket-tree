# Take ownership of the board in a popped-out window

Object: board, intent: manage. Back to the [manage actions](README.md).

## What it does

The user makes a popped-out window the one that writes, after the main window closed.

## Human way

Verdict: yes.

- The control name `Take ownership` comes from the mock README. The PRD paragraph names no control. `Take ownership` on the strip of the popped-out window, shown when the main window is gone. [bar-popped-out-window](../../../ui-mocks/live-session/bar-popped-out-window/), [PRD §10, bold paragraph *Within one origin, one window writes at a time*, line 3481 under *After a merge*](../../../PRD.md#after-a-merge-the-user-is-told-what-it-cost).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §10, bold paragraph *Within one origin, one window writes at a time*, line 3481 under *After a merge*](../../../PRD.md#after-a-merge-the-user-is-told-what-it-cost): one window writes at a time. A follower sends intents and the writer applies them.
- [PRD §10, bold paragraph *Within one origin, one window writes at a time*, line 3481 under *After a merge*](../../../PRD.md#after-a-merge-the-user-is-told-what-it-cost): ownership is never taken silently, because a window that silently becomes the writer becomes responsible for the data.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: it changes who writes, not the board.

## Open points

- The words of the writer state are open (mock README).
