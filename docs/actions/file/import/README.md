# File: import

This folder holds 6 actions on the file with one intent. Back to the [file actions](../README.md).

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Add a file to the board as new buckets | The user brings the buckets of a file into the board as copies. | yes | yes | [file-add-to-board.md](file-add-to-board.md) |
| Drop a file on the page | The user drags a .json file onto the page. | yes | yes | [file-drop-on-page.md](file-drop-on-page.md) |
| Merge a file into the board | The user updates matching buckets from a file and adds the new ones. | yes | yes | [file-merge-into-board.md](file-merge-into-board.md) |
| Open a file as a separate board | The user opens a file as its own board with a new identity. | yes | yes | [file-open-as-new-board.md](file-open-as-new-board.md) |
| Open a share link | The user opens a link someone sent. | yes | partly (via `importJSON`, `mergeJSON`) | [file-open-share-link.md](file-open-share-link.md) |
| Read the raw text of a link that could not be read | The user sees the raw text of a share link that the app could not decode. | yes | no | [file-read-raw-text-of-unreadable-link.md](file-read-raw-text-of-unreadable-link.md) |
