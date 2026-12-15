# Bucket: move

This folder holds 9 actions on the bucket with one intent. Back to the [bucket actions](../README.md).

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Ask what a drop would do | An agent asks what a drop at a point on the screen would do, before it does anything. | no | yes | [bucket-aim-drop.md](bucket-aim-drop.md) |
| Cancel a drag | The user stops a drag in flight. | yes | no | [bucket-cancel-drag.md](bucket-cancel-drag.md) |
| Copy a bucket | The user copies a bucket so a later paste makes a duplicate. | yes | yes | [bucket-copy.md](bucket-copy.md) |
| Cut a bucket | The user cuts a bucket so a later paste moves it. | no | yes | [bucket-cut.md](bucket-cut.md) |
| Move a bucket back after a conflict | The user undoes the loss of their own move when another person moved the same bucket just after. | yes | partly (via `move`) | [bucket-move-back-after-conflict.md](bucket-move-back-after-conflict.md) |
| Move several buckets at once | The user moves a whole selection to one place in a single drop. | yes | partly (via `move` on each id) | [bucket-move-many.md](bucket-move-many.md) |
| Move a bucket | The user moves a bucket to a new parent, or to a new place among its siblings. | yes | yes | [bucket-move.md](bucket-move.md) |
| Paste a bucket | The user pastes the clipboard as a move or as a duplicate, depending on what was done before. | yes | yes | [bucket-paste.md](bucket-paste.md) |
| Sort the children of a bucket | The user sorts the children of one bucket by a key. | yes | yes | [bucket-sort-children.md](bucket-sort-children.md) |
