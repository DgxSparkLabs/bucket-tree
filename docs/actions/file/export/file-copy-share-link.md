# Copy a share link

Object: file, intent: export. Back to the [export actions](README.md).

## What it does

The user copies a link that carries the whole board and, if chosen, a view.

## Human way

Verdict: yes.

- `Share link` in Save and share. The button reads `Copied ✓` for two seconds. [panel-save-and-share](../../../ui-mocks/saving-and-sharing/panel-save-and-share/), [PRD §9.7 Saving and sharing](../../../PRD.md#97--saving-and-sharing).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.7 Saving and sharing](../../../PRD.md#97--saving-and-sharing): over the ceiling the button disables and says *Too big for a URL — use Download.*
- [PRD §9.7 Saving and sharing](../../../PRD.md#97--saving-and-sharing): without a secure context, the text is selected and the user is told to press Ctrl+C.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- A file carries the board only. A share link adds a view slice, applied to the recipient's own view ([PRD §8.1 Shape](../../../PRD.md#81--shape), [PRD §9.7 Saving and sharing](../../../PRD.md#97--saving-and-sharing)).

## Open points

- `toJSON` can give the board. The PRD defines no member that builds the link.
