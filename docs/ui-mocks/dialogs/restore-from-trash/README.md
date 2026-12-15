# Restore from Trash

How the user gets a bucket back from Trash, and gets its former children back.

## When it shows

When a bucket that had children is restored from Trash.

## Situations

### Restore dialog

![Restore dialog](dialog.svg)

Title *Restore "Testing"*. Two choices: *empty*, or *with its 2 former children* (default), with a chip for each child. A note says what changed meanwhile, for example *Rule B has since moved to Accepted → Review*.

### Dragging out of the Trash rail

![Drag ghost hint](drag-ghost-hint.svg)

Dragging a bucket out of the Trash rail is a plain move. The dragged item carries a hint, so the next message is no surprise.

![Toast after the drop](toast-after-drag.svg)

After the drop a toast reads *Restored Testing. 2 buckets were unwrapped out of it.* with *Bring them back*.

## Rules in the document

- PRD section 9.5, *Restoring from Trash*.
- A dialog at the end of a drag is not used: the drop already happened, so the offer comes as a toast.
- The "was in" link is cleared when the offer is answered or expires, not when the bucket moves.

## Still to be decided

- The wording on the drag hint (*2 buckets will be unwrapped*): draft, not fixed by the document. The document only says there is a hint.
- How long the toast stays before the offer expires: not fixed by the document.
- The dialog frame is drawn as a pop-up: the document draws a box but does not say whether it is a pop-up or a dialog.
