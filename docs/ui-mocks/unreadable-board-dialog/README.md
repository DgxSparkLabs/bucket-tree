# Unreadable board dialog

A box that appears when the stored board cannot be read.

## When it shows

On load, when the stored text is corrupt or fails the shape check. Autosave is off until the user chooses, so nothing is overwritten.

## Situations

### Dialog

![Dialog](dialog.svg)

*This board's saved data could not be read. The raw text has been kept. Nothing has been overwritten.* Buttons: *Copy the raw text*, *Start fresh*, *Try again*.

## Rules in the document

- PRD section 9.6, *A board that cannot be read*: failing to read must never cause a write.

## Still to be decided

- The error colour of the box is a draft.
