# Rename a tag

Group: Tags. Back to the [action list](./README.md).

## What it does

The user changes the name of a tag. Every bucket that uses it shows the new name.

## Human way

Verdict: no.

None yet — gap. No gesture or control is named in the PRD or the mocks.

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.6 Persistence](../../PRD.md#96--persistence): a rename made anywhere is a library edit, and every board that uses the id shows the new name at once.
- [PRD §9.6 Persistence](../../PRD.md#96--persistence): when two copies differ, the newer rename wins by stamp.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Tags are workspace data, not board data. Each board keeps a travelling copy and merges it by stamp ([PRD §9.6 Persistence](../../PRD.md#96--persistence)).

## Open points

- No gesture and no API member is defined for renaming a tag. Only the effect is.
