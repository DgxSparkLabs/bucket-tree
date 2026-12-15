# Moving

This group holds the 8 actions about moving. Back to the [action list](../README.md).

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Move a bucket | The user moves a bucket to a new parent, or to a new place among its siblings. | yes | yes | [move-bucket.md](./move-bucket.md) |
| Move several buckets at once | The user moves a whole selection to one place in a single drop. | yes | partly (via `move` on each id) | [move-many-buckets.md](./move-many-buckets.md) |
| Sort the children of a bucket | The user sorts the children of one bucket by a key. | yes | yes | [sort-children.md](./sort-children.md) |
| Cut a bucket | The user cuts a bucket so a later paste moves it. | no | yes | [cut-bucket.md](./cut-bucket.md) |
| Copy a bucket | The user copies a bucket so a later paste makes a duplicate. | yes | yes | [copy-bucket.md](./copy-bucket.md) |
| Paste a bucket | The user pastes the clipboard as a move or as a duplicate, depending on what was done before. | yes | yes | [paste-bucket.md](./paste-bucket.md) |
| Cancel a drag | The user stops a drag in flight. | yes | no | [cancel-drag.md](./cancel-drag.md) |
| Move the selection to a chosen bucket from a button | The user moves every selected bucket into one bucket with the bulk button, without dragging. | yes | partly (via `move`, once per item) | [move-selection-to-bucket.md](./move-selection-to-bucket.md) |
