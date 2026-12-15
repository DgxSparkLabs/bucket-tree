# Set the name shown in a session

Object: session. Back to the [session actions](README.md).

## What it does

The user types the name others see beside their cursor.

## Human way

Verdict: no.

- The PRD names the field and no control. [PRD §10 Presence](../../PRD.md#presence), [indicator-presence](../../ui-mocks/live-session/indicator-presence/).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §10 Presence](../../PRD.md#presence): the name belongs to the person, not the board. The workspace keeps it as `presenceName`.
- [PRD §10 Presence](../../PRD.md#presence): colour comes from a separate presence palette.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Presence is never saved, merged or undone.

## Open points

- Where the user types the name is not stated.
