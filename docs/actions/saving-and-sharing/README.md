# Saving and sharing

This group holds the 14 actions about saving and sharing. Back to the [action list](../README.md).

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Download the board as a file | The user saves the board as a JSON file. | yes | yes | [download-file.md](./download-file.md) |
| Commit the board to a repo | The user sends the board to a GitHub repo, as plain or compressed text. | yes | no | [commit-to-repo.md](./commit-to-repo.md) |
| Copy a share link | The user copies a link that carries the whole board and, if chosen, a view. | yes | no | [copy-share-link.md](./copy-share-link.md) |
| Choose what a link or file carries | The user ticks which parts of the board and the view go with a file or a link. | yes | no | [choose-what-travels.md](./choose-what-travels.md) |
| Open a share link | The user opens a link someone sent. | yes | partly (via `importJSON`, `mergeJSON`) | [open-share-link.md](./open-share-link.md) |
| Drop the view that arrived with a link | The user returns to their own view after opening a shared one. | yes | no | [show-everything-after-shared-view.md](./show-everything-after-shared-view.md) |
| Add a file to the board as new buckets | The user brings the buckets of a file into the board as copies. | yes | yes | [add-file-to-board.md](./add-file-to-board.md) |
| Merge a file into the board | The user updates matching buckets from a file and adds the new ones. | yes | yes | [merge-file-into-board.md](./merge-file-into-board.md) |
| Open a file as a separate board | The user opens a file as its own board with a new identity. | yes | yes | [open-file-as-new-board.md](./open-file-as-new-board.md) |
| Replace the board with a file | The user makes the board equal to the incoming one. | yes | partly (via `setState`) | [replace-board-with-file.md](./replace-board-with-file.md) |
| Drop a file on the page | The user drags a .json file onto the page. | yes | yes | [drop-file-on-page.md](./drop-file-on-page.md) |
| Export one bucket and its subtree as JSON | The user, or a program, gets the JSON text of one bucket with everything under it. | partly: control not named | yes | [export-subtree-as-json.md](./export-subtree-as-json.md) |
| Load a saved state | The user, or a program, replaces the whole state with a state pasted in. | partly: control not named | partly (via `setState`) | [load-saved-state.md](./load-saved-state.md) |
| Wipe the board | The user empties the board through the Wipe modal. | partly: control not named | partly (via `clear`) | [wipe-board.md](./wipe-board.md) |
