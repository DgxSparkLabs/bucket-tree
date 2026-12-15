# Set the colour of a tag chip

Group: Tags. Back to the [action list](./README.md).

## What it does

The user gives a tag a small colour so a long list is easy to scan.

## Human way

Verdict: no.

None yet — gap. No gesture or control is named in the PRD or the mocks.

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.3 Tags](../../PRD.md#tags): a tag chip may carry a small colour. The card colour stays single-valued.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Tags are workspace data, not board data. Each board keeps a travelling copy and merges it by stamp ([PRD §9.6 Persistence](../../PRD.md#96--persistence)).

## Open points

- The tag-picker mock says the look of the tag colour is not fixed. No control is defined.
