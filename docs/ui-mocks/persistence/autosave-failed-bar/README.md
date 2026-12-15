# Autosave failed bar

The warning that the browser could not save the board.

## When it shows

When a write to browser storage throws. It is not a threshold: the bar can show at 40% use. It goes away the moment a write succeeds. There is no success message.

## Situations

### Failed

![Failed](failed.svg)

A red bar: *Autosave failed — browser storage is full. Your work exists only in this tab.* with *Download a backup* and *Free up space*. It cannot be dismissed. *Free up space* opens the [free up space dialog](../free-up-space-dialog/).

### Retrying

![Retrying](retrying.svg)

While a retry runs the bar is dimmed. There is no spinner, because a spinner on a warning that the user cannot influence reads as progress.

## Rules in the document

- PRD section 9.6, *When a write fails*: persistent, not dismissible; retry on the next user action and at most once every thirty seconds.
- States: armed (no bar), failed (bar up), recovering (bar dims), resolved (bar removed, no toast).

## Still to be decided

- The warning colour. The document says persistent and not dismissible; the red is a draft.
