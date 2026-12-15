# Create a tag

Object: tag. Back to the [tag actions](README.md).

## What it does

The user makes a new tag, optionally under another tag.

## Human way

Verdict: yes.

- Type a name in the tag picker and press `Create`. The item reads `+ Create "rev"` and shows only when no tag has that exact name. [picker-tag](../../ui-mocks/outline/picker-tag/), [PRD §9.3 Tags](../../PRD.md#tags).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.3 Tags](../../PRD.md#tags): tags are a flat array with parent pointers.
- [PRD §9.6 Persistence](../../PRD.md#96--persistence): the workspace library owns the tag definitions.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Tags are workspace data, not board data. Each board keeps a travelling copy and merges it by stamp ([PRD §9.6 Persistence](../../PRD.md#96--persistence)).

## Open points

- How the user chooses the parent of a new tag is not stated.
- Creating a tag may or may not enter the document undo stack. The §9.6 table does not list it.
