# Trash and Archive panels

Two panels that show what was removed (Trash) and what was put away to keep (Archive). Each is the [Outline panel](../outline-panel/) on one root, with a different header and one extra column.

## When it shows

When the user opens the Trash or the Archive panel from the panel picker. The rails at the bottom of the Outline panel are the way back when they are closed.

## Situations

### Trash

![Trash](trash.svg)

Header: *TRASH* and a ⋮ menu. Under it: *2 buckets · 210 KB* and the button *Empty Trash*. The rows are the same as in the Outline panel. The extra column shows when the bucket was removed.

### Archive

![Archive](archive.svg)

The same panel. It has no *Empty Trash*, because Archive has no bulk destruction. The extra column shows when the bucket was archived.

### Trash with nothing in it

![Trash with nothing in it](trash-empty.svg)

Draft: not fixed by the document. The panel with no rows.

## Rules in the document

- PRD section 9.3, *The Trash, Archive and Checkpoints panels*: the same rows, chevrons and drag as the Outline panel, bound to one root.
- A drop from a canvas or an outline is the way to put many buckets in. A drag out restores the bucket to its first parent if it still exists, and to the main root with a toast if it does not. This is the same rule as a restore.
- The selection is shared with every other panel.
- All three panels can be closed. None is required. Closing Trash does not empty it.
- The Checkpoints panel is defined in the Persistence section and has its own folder: [checkpoints-panel](../../persistence/checkpoints-panel/).

## Still to be decided

- The look of the empty Trash and Archive panels, and the text of the toast for a restore to the main root. Draft: not fixed by the document.
- The size units of the count (KB or MB). The document shows KB only.
