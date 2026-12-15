# Board: save and restore

This folder holds 8 actions on the board with one intent. Back to the [board actions](../README.md).

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Commit the board to a repo | The user sends the board to a GitHub repo, as plain or compressed text. | yes | no | [board-commit-to-repo.md](board-commit-to-repo.md) |
| Free up space | The user frees browser storage when the board can no longer be saved. | yes | partly (via `emptyTrash`, `deleteBoard`) | [board-free-up-space.md](board-free-up-space.md) |
| Handle a board that cannot be read | The user chooses what happens to a stored board that cannot be read. | yes | no | [board-handle-unreadable.md](board-handle-unreadable.md) |
| Handle a board saved by a different version | The user chooses what happens to a stored board that another version of the app saved. | yes | no | [board-handle-version-mismatch.md](board-handle-version-mismatch.md) |
| Load a saved state | The user, or a program, replaces the whole state with a state pasted in. | partly: control not named | partly (via `setState`) | [board-load-saved-state.md](board-load-saved-state.md) |
| Replace the board with a file | The user makes the board equal to the incoming one. | yes | partly (via `setState`) | [board-replace-with-file.md](board-replace-with-file.md) |
| Retry after a failed save | The app retries a save that failed because storage is full. | yes | partly (via `saveNow`) | [board-retry-save.md](board-retry-save.md) |
| Wipe the board | The user empties the board through the Wipe modal. | partly: control not named | partly (via `clear`) | [board-wipe.md](board-wipe.md) |
