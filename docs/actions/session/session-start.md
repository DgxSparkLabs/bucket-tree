# Start a live session

Object: session. Back to the [session actions](README.md).

## What it does

The board owner opens a session. Others join with a link.

## Human way

Verdict: yes.

- `Start` in the Live session row of Save and share. It is disabled with a reason when the relay is down. See [session-retry-relay](session-retry-relay.md). [panel-save-and-share](../../ui-mocks/saving-and-sharing/panel-save-and-share/), [diagram-live-session](../../ui-mocks/live-session/diagram-live-session/), [PRD §10 The session](../../PRD.md#the-session).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §10 The session](../../PRD.md#the-session): peers connect directly over WebRTC. The relay only introduces them.
- [PRD §10 The session](../../PRD.md#the-session): the session lives as long as any peer is in it.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- [PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch): starting a session clears the undo stack.

## Open points

- No §11 member starts, joins or leaves a session.
