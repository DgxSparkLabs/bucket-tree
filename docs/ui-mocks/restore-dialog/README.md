# Restore dialog

The question the user answers before a checkpoint is restored.

## When it shows

When the user presses *Restore* on a row of the [checkpoints panel](../checkpoints-panel/). It is a dialog because of scale. It is an ordinary dialog, with no danger styling.

## Situations

### Alone

![Alone](alone.svg)

Title *Restore "before the big reorg"?*. Two lines say what the board becomes and how many buckets move to Trash. A ticked box *Snapshot the current board first*. Buttons *Cancel* and *Restore*.

### In a live session

![In a live session](live-session.svg)

The same dialog with one more line: *This changes the board for everyone in the session. Buckets others made since then will move to Trash.* The colour of the added line is a draft.

## Rules in the document

- PRD section 9.6, *Checkpoints*: restore is a tier-2 action (section 9.5): a dialog because of scale, an ordinary button, no danger styling.
- The snapshot box is ticked by default in the document's drawing. It is the second way back, and the only one after a refresh.

## Still to be decided

- Whether *Restore* is the primary (blue) button. The document does not say.
