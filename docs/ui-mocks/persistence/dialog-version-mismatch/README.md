# Different version dialog

A box that appears when a stored board was saved by another version of the app.

## When it shows

On load, when the stored version differs from the app version. It reads the raw stored value before the loader changes it.

## Situations

### Dialog

![Dialog](dialog.svg)

*This board was saved by a different version of the app (v4, this is v5).* Buttons: *Download it* (the stored bytes untouched), *Open it anyway* (the default, drawn blue) and *Start fresh* (a new board; the stored value is not deleted).

## Rules in the document

- PRD section 9.6, *A board saved by a different version*.
- The index has its own version. A mismatch there rebuilds the index and offers nothing to discard.

## Still to be decided

- The warning colour of the box is a draft.
