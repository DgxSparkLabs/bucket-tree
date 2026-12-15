# Root

A named top-level tree in a board: the main root, Trash and Archive. It cannot be dragged, coloured, tagged or deleted.

Its definition is in [PRD](../../PRD.md#82--why-roots). Its screens are in the [UI mocks](../../ui-mocks/remove-and-unwrap/README.md). Back to the [action list](../README.md).

This folder holds 6 actions on the root.

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Clear a root | A program moves every child of one root to Trash. | no | yes | [root-clear.md](root-clear.md) |
| Empty Trash | The user deletes everything in Trash for good. | yes | yes | [root-empty-trash.md](root-empty-trash.md) |
| Open a root rail in place | The user opens the Archive or Trash rail at the foot of the Outline to see what it holds. | yes | no | [root-expand-rail.md](root-expand-rail.md) |
| List the roots and find the root of a bucket | An agent lists the roots of the board and asks which root holds a bucket. | no | yes | [root-list-and-find.md](root-list-and-find.md) |
| Restore buckets from Archive | The user brings an archived bucket back to the board. | yes | yes | [root-restore-from-archive.md](root-restore-from-archive.md) |
| Restore buckets from Trash | The user brings a bucket back from Trash to where it came from. | yes | yes | [root-restore-from-trash.md](root-restore-from-trash.md) |
