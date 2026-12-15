# Free up space dialog

The list of what the user can free when storage is full.

## When it shows

When the user presses *Free up space* in the [autosave failed bar](../bar-autosave-failed/).

## Situations

### All rows

![All rows](all-rows.svg)

Rows for *Checkpoints* (count, size, *Review*), *Other boards* (count, size, *Review*) and *This board* (size only). Under them, *Emptying Trash frees 210 KB* with *Empty Trash*. The top right shows the usage, for example *3.9 MB of ~5 MB*.

### Trash and download only

![Trash and download only](trash-and-download-only.svg)

Where there are no checkpoints and no other boards, the dialog offers only Trash and a download. draft: not fixed by the document. The place of the download button is a draft.

## Rules in the document

- PRD section 9.6, *When a write fails*: the dialog lists whatever can be freed at the time and is never a dead button. It gains rows when things to free appear.
- The usage figure comes from the browser estimate. It is only the headline and never decides when the bar shows.

## Still to be decided

- Which dialog the *Empty Trash* button opens (the tier-3 dialog of section 9.5).
