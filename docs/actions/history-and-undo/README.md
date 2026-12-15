# History and undo

This group holds the 7 actions about history and undo. Back to the [action list](../README.md).

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Undo | The user takes back their last change to the board. | yes | yes | [undo.md](./undo.md) |
| Redo | The user brings back a change they undid. | yes | yes | [redo.md](./redo.md) |
| Take a snapshot of the board | The user saves a named copy of the board that survives a refresh. | yes | no | [take-checkpoint.md](./take-checkpoint.md) |
| Restore a snapshot | The user returns the board to a saved snapshot. | yes | no | [restore-checkpoint.md](./restore-checkpoint.md) |
| Show the buckets a restore moved | The user looks at what a restore sent to Trash. | yes | no | [show-restored-buckets.md](./show-restored-buckets.md) |
| Remove a snapshot | The user deletes one saved snapshot. | yes | no | [remove-checkpoint.md](./remove-checkpoint.md) |
| Retry after a failed save | The app retries a save that failed because storage is full. | yes | partly (via `saveNow`) | [retry-save.md](./retry-save.md) |
