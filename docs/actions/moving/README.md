# Moving

This group holds the 8 actions about moving. Back to the [action list](../README.md).

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Move a bucket | The user moves a bucket to a new parent, or to a new place among its siblings. | yes | yes | [bucket-move.md](bucket-move.md) |
| Move several buckets at once | The user moves a whole selection to one place in a single drop. | yes | partly (via `move` on each id) | [bucket-move-many.md](bucket-move-many.md) |
| Sort the children of a bucket | The user sorts the children of one bucket by a key. | yes | yes | [bucket-sort-children.md](bucket-sort-children.md) |
| Cut a bucket | The user cuts a bucket so a later paste moves it. | no | yes | [bucket-cut.md](bucket-cut.md) |
| Copy a bucket | The user copies a bucket so a later paste makes a duplicate. | yes | yes | [bucket-copy.md](bucket-copy.md) |
| Paste a bucket | The user pastes the clipboard as a move or as a duplicate, depending on what was done before. | yes | yes | [bucket-paste.md](bucket-paste.md) |
| Cancel a drag | The user stops a drag in flight. | yes | no | [drag-cancel.md](drag-cancel.md) |
| Move the selection to a chosen bucket from a button | The user moves every selected bucket into one bucket with the bulk button, without dragging. | yes | partly (via `move`, once per item) | [selection-move-to-bucket.md](selection-move-to-bucket.md) |
