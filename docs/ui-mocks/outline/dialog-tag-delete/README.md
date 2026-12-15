# Tag delete dialogs

The questions the product asks before it deletes a tag that is in use, or that has tags under it.

## When it shows

When the user deletes a tag from the tag picker.

## Situations

### A tag in use

![A tag in use](tag-in-use.svg)

The dialog states the count of buckets that use the tag. The count includes archived and trashed buckets. The user can remove the tag from those buckets or remap it to another tag.

### A tag with children

![A tag with children](tag-with-children.svg)

The user can promote the child tags to the parent of the deleted tag, or delete the whole subtree. *Promote* is the start choice.

## Rules in the document

- PRD section 9.3, *Tags*: deleting a tag in use states the count and offers remove-from-those or remap; the count walks every root. Deleting a tag with children offers promote or delete the subtree, and promote is the start choice.
- A tag deleted while it is in the query drops out of the query, and the filter bar says so once: see [filter bar](../bar-filter/).

## Still to be decided

- The exact words and the look of both dialogs. The document gives the choices and not the words. Both pictures are a draft: not fixed by the document.
- What happens when a tag has children and is in use. The document does not say whether the two questions come one after the other.
