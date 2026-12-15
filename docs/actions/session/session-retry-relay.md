# Try the live-session relay again

Object: session. Back to the [session actions](README.md).

## What it does

The user asks again after the app could not reach the relay.

## Human way

Verdict: yes.

- In the Save and share panel the *Start* button is disabled. The row reads *Can't reach the relay right now. Your board is fine; only starting a session needs it.* with *Try again*. [panel-save-and-share](../../ui-mocks/saving-and-sharing/panel-save-and-share/), [PRD §10 The session](../../PRD.md#the-session).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §10 The session](../../PRD.md#the-session): the relay only introduces peers. The board does not need it.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: it does not change the board.

## Open points

- The PRD text does not name the *Try again* button. The mock README does. See [session-start](session-start.md).
