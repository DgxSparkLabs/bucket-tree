# Notice

A message or popup on the board that tells you what happened and what you can do about it: after a merge, an undo that skipped something, a co-editor action, a modal or a popover.

Its definition is in [PRD](../../PRD.md#910--system-feedback). Its screens are in the [UI mocks](../../ui-mocks/feedback/README.md). Back to the [action list](../README.md).

This folder holds 7 actions on the notice.

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Close a modal or a popover | The user closes the top layer: a modal, then a popover or picker. | yes | no | [notice-close-modal-or-popover.md](notice-close-modal-or-popover.md) |
| Dismiss the merge notice | The user closes the merge notice. | partly: control not named | no | [notice-dismiss-merge.md](notice-dismiss-merge.md) |
| Put my version back after a merge | The user puts back one of their own edits that a merge replaced. | yes | no | [notice-put-my-version-back.md](notice-put-my-version-back.md) |
| Restore a bucket that a co-editor trashed under you | The user brings back a bucket that another person moved to Trash while the user was editing it. | yes | yes | [notice-restore-bucket-trashed-by-co-editor.md](notice-restore-bucket-trashed-by-co-editor.md) |
| See what a merge replaced | The user opens the list of the edits of their own that a merge replaced. | yes | no | [notice-see-what-merge-replaced.md](notice-see-what-merge-replaced.md) |
| Show what an undo skipped | The user sees which parts of their undo did not apply because someone else changed them. | yes | no | [notice-show-what-undo-skipped.md](notice-show-what-undo-skipped.md) |
| Undo a palette switch that a co-editor made | The user switches the board back to the palette it had before another person switched it. | yes | partly (via `showPalette`) | [notice-undo-palette-switch-by-co-editor.md](notice-undo-palette-switch-by-co-editor.md) |
