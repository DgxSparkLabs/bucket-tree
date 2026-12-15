# Selection

The set of buckets you picked on the canvas or in the Outline, and where you are in the tree.

Its definition is in [PRD](../../PRD.md#building-a-selection-and-moving-it). Its screens are in the [UI mocks](../../ui-mocks/canvas/README.md). Back to the [action list](../README.md).

This folder holds 6 actions on the selection.

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Centre the view on a bucket | The user brings a bucket to the middle of the canvas. | yes | partly (via `focusNode`) | [selection-centre.md](selection-centre.md) |
| Clear the selection | The user deselects everything. | yes | partly (via `select`) | [selection-clear.md](selection-clear.md) |
| Extend the selection with the keyboard | The user grows the selection one bucket at a time without the mouse. | yes | partly (via `select`) | [selection-extend.md](selection-extend.md) |
| Move the selection to a chosen bucket from a button | The user moves every selected bucket into one bucket with the bulk button, without dragging. | yes | partly (via `move`, once per item) | [selection-move-to-bucket.md](selection-move-to-bucket.md) |
| Walk through the tree with the arrow keys | The user walks through the tree with the keyboard. | yes | partly (via `select`, `parent`, `children`) | [selection-navigate-with-arrows.md](selection-navigate-with-arrows.md) |
| Select buckets | The user selects one bucket, adds to the selection, or selects a range. | yes | yes | [selection-select-buckets.md](selection-select-buckets.md) |
