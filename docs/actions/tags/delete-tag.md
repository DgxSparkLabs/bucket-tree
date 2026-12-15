# Delete a tag

Group: Tags. Back to the [action list](README.md).

## What it does

The user removes a tag. The product states how many buckets use it and what happens to them and to child tags.

## Human way

Verdict: yes.

- Delete from the tag picker. A dialog states the count, including archived and trashed buckets, and offers remove-from-those or remap. A tag with children offers to promote them or delete the subtree. [tag-delete-dialogs](../../ui-mocks/outline/tag-delete-dialogs/), [PRD §9.3 Tags](../../PRD.md#tags).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.3 Tags](../../PRD.md#tags): the usage count walks every root.
- [PRD §9.3 Tags](../../PRD.md#tags): promote is the default for child tags.
- [PRD §9.3 Filtering](../../PRD.md#filtering): a tag deleted while it is in the filter drops out, and the filter bar says so once.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Tags are workspace data, not board data. Each board keeps a travelling copy and merges it by stamp ([PRD §9.6 Persistence](../../PRD.md#96--persistence)).
- [PRD §10 Merging](../../PRD.md#10--merging): removing a tag writes a removal as a stamped definition edit.

## Open points

- Whether deleting a tag is one undo step is not stated.
