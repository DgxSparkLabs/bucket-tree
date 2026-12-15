# View

This group holds the 25 actions about view. Back to the [action list](../README.md).

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Select buckets | The user selects one bucket, adds to the selection, or selects a range. | yes | yes | [bucket-select.md](bucket-select.md) |
| Extend the selection with the keyboard | The user grows the selection one bucket at a time without the mouse. | yes | partly (via `select`) | [selection-extend.md](selection-extend.md) |
| Walk through the tree with the arrow keys | The user walks through the tree with the keyboard. | yes | partly (via `select`, `parent`, `children`) | [selection-navigate-with-arrows.md](selection-navigate-with-arrows.md) |
| Clear the selection | The user deselects everything. | yes | partly (via `select`) | [selection-clear.md](selection-clear.md) |
| Collapse or expand a bucket | The user folds or unfolds the children of a bucket in this view. | yes | yes | [bucket-collapse-or-expand.md](bucket-collapse-or-expand.md) |
| Collapse or expand everything | The user folds or unfolds every bucket at once. | no | yes | [bucket-collapse-or-expand-all.md](bucket-collapse-or-expand-all.md) |
| Set the density of the canvas | The user chooses how much every card shows, as a ceiling over the cards. | yes | no | [density-set.md](density-set.md) |
| Filter by text | The user types a query. | yes | partly (via `find`) | [filter-by-text.md](filter-by-text.md) |
| Filter by colour | The user shows only buckets with chosen meanings. | yes | no | [filter-by-colour.md](filter-by-colour.md) |
| Filter by tag | The user shows only buckets with chosen tags. | yes | no | [filter-by-tag.md](filter-by-tag.md) |
| Include child tags in the filter | The user chooses whether a ticked tag also matches the tags below it. | yes | no | [filter-include-child-tags.md](filter-include-child-tags.md) |
| Search Archive and Trash | The user adds Archive or Trash to the places the filter looks in. | yes | no | [archive-search-with-trash.md](archive-search-with-trash.md) |
| Hide buckets that do not match | The user hides non-matching buckets instead of dimming them. | yes | no | [filter-hide-non-matching.md](filter-hide-non-matching.md) |
| Clear the filter | The user removes the query, or one kind of criterion. | yes | no | [filter-clear.md](filter-clear.md) |
| Select the filter matches | The user turns the matches of a query into a selection, then works with the set. | yes | partly (via `find`, `select`) | [filter-select-matches.md](filter-select-matches.md) |
| Zoom the canvas | The user zooms in or out on a canvas. | yes | yes | [canvas-zoom.md](canvas-zoom.md) |
| Pan the canvas | The user moves the view across the canvas. | yes | yes | [canvas-pan.md](canvas-pan.md) |
| Reset the view | The user returns the canvas to zoom 1 at its starting position. | yes | yes | [view-reset.md](view-reset.md) |
| Fit the whole board in view | The user zooms and pans so the whole board is visible. | yes | yes | [view-fit.md](view-fit.md) |
| Centre the view on a bucket | The user brings a bucket to the middle of the canvas. | yes | partly (via `focusNode`) | [selection-centre.md](selection-centre.md) |
| Focus a canvas on one bucket | The user makes one canvas panel show only one bucket and its subtree. | yes | no | [canvas-focus-on-bucket.md](canvas-focus-on-bucket.md) |
| Go back to the whole board | The user ends the focus of a canvas panel. | yes | no | [canvas-leave-focus.md](canvas-leave-focus.md) |
| Close a modal or a popover | The user closes the top layer: a modal, then a popover or picker. | yes | no | [popup-close-modal-or-popover.md](popup-close-modal-or-popover.md) |
| Open a root rail in place | The user opens the Archive or Trash rail at the foot of the Outline to see what it holds. | yes | no | [root-expand-rail.md](root-expand-rail.md) |
| Set how and where the search looks | The user chooses where the search looks, how it matches, and in which fields. | yes | partly (via `find`) | [search-set-options.md](search-set-options.md) |
