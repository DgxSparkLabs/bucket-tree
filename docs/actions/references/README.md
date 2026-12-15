# References

This group holds the 5 actions about references. Back to the [action list](../README.md).

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Insert a reference to another bucket | The user writes a link to another bucket inside a body. | yes | yes | [insert-reference.md](./insert-reference.md) |
| Follow a reference chip | The user acts on a reference chip shown in a body. | yes | partly (via `get`, `path`, `find`) | [follow-reference-chip.md](./follow-reference-chip.md) |
| Repair an unknown or ambiguous reference | The user fixes a chip whose target is missing or matches two buckets. | yes | no | [repair-unknown-reference.md](./repair-unknown-reference.md) |
| Show what a bucket links to | The user sees a tree of the references to and from one bucket. | yes | no | [show-references-tree.md](./show-references-tree.md) |
| Select every bucket in a references tree | The user turns the shown references into a selection to move or act on together. | yes | partly (via `select`) | [select-all-references.md](./select-all-references.md) |
