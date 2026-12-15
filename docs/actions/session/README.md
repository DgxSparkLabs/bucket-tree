# Session

Browsers editing one board at the same moment, connected directly to each other. One person starts it and the others join through a link.

Its definition is in [PRD](../../PRD.md#live-co-editing). Its screens are in the [UI mocks](../../ui-mocks/live-session/README.md). Back to the [action list](../README.md).

This folder holds 5 actions on the session.

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Join a live session | The user opens the session link and joins. | yes | no | [session-join.md](session-join.md) |
| Leave a live session | The user stops taking part. | partly: control not named | no | [session-leave.md](session-leave.md) |
| Try the live-session relay again | The user asks again after the app could not reach the relay. | yes | no | [session-retry-relay.md](session-retry-relay.md) |
| Set the name shown in a session | The user types the name others see beside their cursor. | no | no | [session-set-name.md](session-set-name.md) |
| Start a live session | The board owner opens a session. | yes | no | [session-start.md](session-start.md) |
