# Add a tag to buckets

Group: Tags. Back to the [action list](README.md).

## What it does

The user puts a tag on the selected buckets.

## Human way

Verdict: yes.

- Card menu `Tag…`, or the `+` on a card's tag row, or the key `T` (named in the tag-picker mock only; §9.11 does not list it). Tick the tag in the picker. [tag-picker](../../ui-mocks/outline/tag-picker/), [card-menu](../../ui-mocks/cards/card-menu/), [PRD §9.3 Tags](../../PRD.md#tags).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.3 Tags](../../PRD.md#tags): over a selection the picker works like Gmail labels. A second click removes the tag from all.
- [PRD §9.3 Tags](../../PRD.md#tags): ticking a parent ticks its children. You can untick one.
- [PRD §9.3 Tags](../../PRD.md#tags): tags do not change the card colour.
- [PRD §8.1 Shape](../../PRD.md#81--shape): a bucket stores tag ids, never names. The tag set is one field.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: it changes what a save writes to the board, so it enters the undo stack ([PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). In a live session, undo reverts a field only if it still holds what you wrote ([PRD §10 Undo with several people](../../PRD.md#undo-with-several-people)).
- [PRD §10 Merging](../../PRD.md#10--merging): the tag set on a bucket is written and merged whole, so tagging and untagging on two copies can overwrite each other.

## Open points

- `update(id, {title, body, render})` in §11 has no `tags` field, and no other member sets tags.
- The key `T` (named in the tag-picker mock only; §9.11 does not list it) is in the tag-picker mock README and not in the §9.11 key list.
