# Bucket: look and layout

This folder holds 4 actions on the bucket with one intent. Back to the [bucket actions](../README.md).

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Clear one render field, or all of them | A program clears one display field of a bucket, or the whole display object. | no | yes | [bucket-clear-render-field.md](bucket-clear-render-field.md) |
| Collapse or expand everything | The user folds or unfolds every bucket at once. | no | yes | [bucket-collapse-or-expand-all.md](bucket-collapse-or-expand-all.md) |
| Collapse or expand a bucket | The user folds or unfolds the children of a bucket in this view. | yes | yes | [bucket-collapse-or-expand.md](bucket-collapse-or-expand.md) |
| Set how children are laid out (row or column) | The user chooses whether the children of a bucket sit in a row or in a column. | yes | partly (via `setLayout`, `getLayout`, `toggleLayout`) | [bucket-toggle-child-flow.md](bucket-toggle-child-flow.md) |
