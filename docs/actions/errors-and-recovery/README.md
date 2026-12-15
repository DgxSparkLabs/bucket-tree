# Errors and recovery

This group holds the 7 actions about errors and recovery. Back to the [action list](../README.md).

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Download first, before a big or final act | The user saves a copy of the board before an act that moves many buckets to Trash or deletes for good. | yes | partly (via `toJSON`) | [file-download-first.md](file-download-first.md) |
| Handle a board that cannot be read | The user chooses what happens to a stored board that cannot be read. | yes | no | [board-handle-unreadable.md](board-handle-unreadable.md) |
| Handle a board saved by a different version | The user chooses what happens to a stored board that another version of the app saved. | yes | no | [version-handle-mismatch.md](version-handle-mismatch.md) |
| Load the demo board | The user replaces the board with the demo board. | yes | no | [board-load-demo.md](board-load-demo.md) |
| Read the raw text of a link that could not be read | The user sees the raw text of a share link that the app could not decode. | yes | no | [link-read-raw-text-of-unreadable.md](link-read-raw-text-of-unreadable.md) |
| Download a backup from the failed-save bar | The user saves the board as a file while the browser cannot store it. | yes | partly (via `toJSON`) | [backup-download-from-failed-save.md](backup-download-from-failed-save.md) |
| Free up space | The user frees browser storage when the board can no longer be saved. | yes | partly (via `emptyTrash`, `deleteBoard`) | [space-free-up.md](space-free-up.md) |
