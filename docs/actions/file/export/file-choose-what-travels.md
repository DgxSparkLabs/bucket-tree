# Choose what a link or file carries

Object: file, intent: export. Back to the [export actions](README.md).

## What it does

The user ticks which parts of the board and the view go with a file or a link.

## Human way

Verdict: yes.

- The *What travels* toggles in Save and share. They cover Archive, Trash, collapse, filter, density, focus, camera and palette. [panel-save-and-share](../../../ui-mocks/saving-and-sharing/panel-save-and-share/), [PRD §9.7 Saving and sharing](../../../PRD.md#97--saving-and-sharing).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.7 Saving and sharing](../../../PRD.md#97--saving-and-sharing): choices are remembered per board in this browser's view document.
- [PRD §9.7 Saving and sharing](../../../PRD.md#97--saving-and-sharing): a key the sender switched off does not arrive at all. The recipient's own value stays.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- A file carries the board only. A share link adds a view slice, applied to the recipient's own view ([PRD §8.1 Shape](../../../PRD.md#81--shape), [PRD §9.7 Saving and sharing](../../../PRD.md#97--saving-and-sharing)).

## Open points

- No §11 member sets the toggles.
