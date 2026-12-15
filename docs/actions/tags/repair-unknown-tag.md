# Repair a tag the library does not have

Group: Tags. Back to the [action list](README.md).

## What it does

The user fixes a bucket whose tag id has no definition.

## Human way

Verdict: yes.

- Click the pale chip that shows the raw id. Choose create, remap or drop. [tag-picker](../../ui-mocks/outline/tag-picker/), [PRD §9.3 Tags](../../PRD.md#tags).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.3 Tags](../../PRD.md#tags): a bucket referencing an unknown tag renders a pale chip with the raw id.
- [PRD §9.6 Checkpoints](../../PRD.md#checkpoints): restoring a board whose tags no longer exist raises the standard dangling-reference banner.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Tags are workspace data, not board data. Each board keeps a travelling copy and merges it by stamp ([PRD §9.6 Persistence](../../PRD.md#96--persistence)).

## Open points

- No API member repairs a tag reference.
