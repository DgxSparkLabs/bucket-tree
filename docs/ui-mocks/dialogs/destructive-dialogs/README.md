# Destructive action dialogs

The three levels of confirmation, from no dialog to a dialog that warns that nothing can undo the action.

## When it shows

When the user removes something. The level depends on whether it can be undone and how big it is.

## Situations

### Level 1: small and reversible, no dialog

![Level 1 toast](tier1-toast.svg)

Delete a bucket, unwrap, archive, cut. A toast with *Undo*. The bucket is also in Trash, so it survives a refresh. The text *Deleted 'Rule A'* is a draft: the document gives no text for this level.

### Level 2: reversible but large

![Level 2](tier2-move-to-trash.svg)

*Move all 84 buckets to Trash?* with *You can restore them from Trash. They are not deleted until you empty it.* Buttons *Download first*, *Cancel*, *Move*. The confirm button is an ordinary blue button. The Demo button gets the same dialog.

### Level 3: cannot be undone

![Level 3](tier3-delete-forever.svg)

*Permanently delete 84 buckets from Trash?* with a warning sign. The text reads *This cannot be undone. Undo does not reach here and there is no second copy.* Buttons *Download first*, *Cancel*, *Delete*. The confirm button is red.

## Rules in the document

- PRD section 9.5, *Destructive actions*.
- Level 3 is only for emptying Trash and deleting a board. Danger styling (red) belongs there and nowhere else.
- The dialog for a board delete has the same shape. The words *from Trash* change: draft, not fixed by the document.

## Still to be decided

- The text of the board-delete dialog.
- The title bar tint of level 3 (light red) is a draft: not fixed by the document.
