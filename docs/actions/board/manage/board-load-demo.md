# Load the demo board

Object: board, intent: manage. Back to the [manage actions](README.md).

## What it does

The user replaces the board with the demo board. A dialog first asks for confirmation.

## Human way

Verdict: yes.

- The `Demo` button gets the same dialog as moving everything to Trash: *Move all N buckets to Trash?* [dialog-destructive](../../../ui-mocks/dialogs/dialog-destructive/), [PRD §9.5 Destructive actions](../../../PRD.md#destructive-actions).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../../PRD.md#11--the-api).

## Rules

- [PRD §9.5 Destructive actions](../../../PRD.md#destructive-actions): the demo is the content of a first board, not a special state ([PRD §9.8 First run, end to end](../../../PRD.md#first-run-end-to-end)).

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Level 2: the buckets go to Trash, so one undo can bring them back ([PRD §9.5 Destructive actions](../../../PRD.md#destructive-actions)).

## Open points

- Where the `Demo` button sits is not named in the PRD text. The mock README names the button and the dialog only.
