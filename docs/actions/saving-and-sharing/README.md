# Saving and sharing

This group holds the 14 actions about saving and sharing. Back to the [action list](../README.md).

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Download the board as a file | The user saves the board as a JSON file. | yes | yes | [file-download.md](file-download.md) |
| Commit the board to a repo | The user sends the board to a GitHub repo, as plain or compressed text. | yes | no | [board-commit-to-repo.md](board-commit-to-repo.md) |
| Copy a share link | The user copies a link that carries the whole board and, if chosen, a view. | yes | no | [link-copy-share.md](link-copy-share.md) |
| Choose what a link or file carries | The user ticks which parts of the board and the view go with a file or a link. | yes | no | [share-choose-what-travels.md](share-choose-what-travels.md) |
| Open a share link | The user opens a link someone sent. | yes | partly (via `importJSON`, `mergeJSON`) | [link-open-share.md](link-open-share.md) |
| Drop the view that arrived with a link | The user returns to their own view after opening a shared one. | yes | no | [view-show-everything-after-shared.md](view-show-everything-after-shared.md) |
| Add a file to the board as new buckets | The user brings the buckets of a file into the board as copies. | yes | yes | [file-add-to-board.md](file-add-to-board.md) |
| Merge a file into the board | The user updates matching buckets from a file and adds the new ones. | yes | yes | [file-merge-into-board.md](file-merge-into-board.md) |
| Open a file as a separate board | The user opens a file as its own board with a new identity. | yes | yes | [file-open-as-new-board.md](file-open-as-new-board.md) |
| Replace the board with a file | The user makes the board equal to the incoming one. | yes | partly (via `setState`) | [board-replace-with-file.md](board-replace-with-file.md) |
| Drop a file on the page | The user drags a .json file onto the page. | yes | yes | [file-drop-on-page.md](file-drop-on-page.md) |
| Export one bucket and its subtree as JSON | The user, or a program, gets the JSON text of one bucket with everything under it. | partly: control not named | yes | [subtree-export-as-json.md](subtree-export-as-json.md) |
| Load a saved state | The user, or a program, replaces the whole state with a state pasted in. | partly: control not named | partly (via `setState`) | [state-load-saved.md](state-load-saved.md) |
| Wipe the board | The user empties the board through the Wipe modal. | partly: control not named | partly (via `clear`) | [board-wipe.md](board-wipe.md) |
