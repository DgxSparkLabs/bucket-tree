# Move a tag under another tag

Group: Tags. Back to the [action list](./README.md).

## What it does

The user changes the parent of a tag.

## Human way

Verdict: no.

None yet — gap. No gesture or control is named in the PRD or the mocks.

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.3 Tags](../../PRD.md#tags): reparenting a tag is a single field write, because tags are a flat array with parent pointers.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Tags are workspace data, not board data. Each board keeps a travelling copy and merges it by stamp ([PRD §9.6 Persistence](../../PRD.md#96--persistence)).

## Open points

- No gesture and no API member is defined. The effect on a tag filter that includes child tags is not stated.
