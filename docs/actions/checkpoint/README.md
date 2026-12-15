# Checkpoint

A snapshot of the board that you can take, restore and remove.

Its definition is in [PRD](../../PRD.md#checkpoints). Its screens are in the [UI mocks](../../ui-mocks/persistence/README.md). Back to the [action list](../README.md).

This folder holds 4 actions on the checkpoint.

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Remove a snapshot | The user deletes one saved snapshot. | yes | no | [checkpoint-remove.md](checkpoint-remove.md) |
| Restore a snapshot | The user returns the board to a saved snapshot. | yes | no | [checkpoint-restore.md](checkpoint-restore.md) |
| Show the buckets a restore moved | The user looks at what a restore sent to Trash. | yes | no | [checkpoint-show-restored-moves.md](checkpoint-show-restored-moves.md) |
| Take a snapshot of the board | The user saves a named copy of the board that survives a refresh. | yes | no | [checkpoint-take.md](checkpoint-take.md) |
