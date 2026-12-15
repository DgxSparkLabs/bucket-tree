# File: export

This folder holds 5 actions on the file with one intent. Back to the [file actions](../README.md).

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Choose what a link or file carries | The user ticks which parts of the board and the view go with a file or a link. | yes | no | [file-choose-what-travels.md](file-choose-what-travels.md) |
| Copy a share link | The user copies a link that carries the whole board and, if chosen, a view. | yes | no | [file-copy-share-link.md](file-copy-share-link.md) |
| Download a backup from the failed-save bar | The user saves the board as a file while the browser cannot store it. | yes | partly (via `toJSON`) | [file-download-backup-after-failed-save.md](file-download-backup-after-failed-save.md) |
| Download first, before a big or final act | The user saves a copy of the board before an act that moves many buckets to Trash or deletes for good. | yes | partly (via `toJSON`) | [file-download-first.md](file-download-first.md) |
| Download the board as a file | The user saves the board as a JSON file. | yes | yes | [file-download.md](file-download.md) |
