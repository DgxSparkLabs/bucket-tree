# References

This group holds the 5 actions about references. Back to the [action list](../README.md).

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Insert a reference to another bucket | The user writes a link to another bucket inside a body. | yes | yes | [reference-insert.md](reference-insert.md) |
| Follow a reference chip | The user acts on a reference chip shown in a body. | yes | partly (via `get`, `path`, `find`) | [reference-follow-chip.md](reference-follow-chip.md) |
| Repair an unknown or ambiguous reference | The user fixes a chip whose target is missing or matches two buckets. | yes | no | [reference-repair-unknown.md](reference-repair-unknown.md) |
| Show what a bucket links to | The user sees a tree of the references to and from one bucket. | yes | no | [reference-show-tree.md](reference-show-tree.md) |
| Select every bucket in a references tree | The user turns the shown references into a selection to move or act on together. | yes | partly (via `select`) | [reference-select-all.md](reference-select-all.md) |
