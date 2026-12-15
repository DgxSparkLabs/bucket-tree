# View

This group holds the 25 actions about view. Back to the [action list](../README.md).

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Select buckets | The user selects one bucket, adds to the selection, or selects a range. | yes | yes | [select-bucket.md](./select-bucket.md) |
| Extend the selection with the keyboard | The user grows the selection one bucket at a time without the mouse. | yes | partly (via `select`) | [extend-selection.md](./extend-selection.md) |
| Walk through the tree with the arrow keys | The user walks through the tree with the keyboard. | yes | partly (via `select`, `parent`, `children`) | [navigate-with-arrows.md](./navigate-with-arrows.md) |
| Clear the selection | The user deselects everything. | yes | partly (via `select`) | [clear-selection.md](./clear-selection.md) |
| Collapse or expand a bucket | The user folds or unfolds the children of a bucket in this view. | yes | yes | [collapse-or-expand-bucket.md](./collapse-or-expand-bucket.md) |
| Collapse or expand everything | The user folds or unfolds every bucket at once. | no | yes | [collapse-or-expand-all.md](./collapse-or-expand-all.md) |
| Set the density of the canvas | The user chooses how much every card shows, as a ceiling over the cards. | yes | no | [set-density.md](./set-density.md) |
| Filter by text | The user types a query. | yes | partly (via `find`) | [filter-by-text.md](./filter-by-text.md) |
| Filter by colour | The user shows only buckets with chosen meanings. | yes | no | [filter-by-colour.md](./filter-by-colour.md) |
| Filter by tag | The user shows only buckets with chosen tags. | yes | no | [filter-by-tag.md](./filter-by-tag.md) |
| Include child tags in the filter | The user chooses whether a ticked tag also matches the tags below it. | yes | no | [include-child-tags.md](./include-child-tags.md) |
| Search Archive and Trash | The user adds Archive or Trash to the places the filter looks in. | yes | no | [search-archive-and-trash.md](./search-archive-and-trash.md) |
| Hide buckets that do not match | The user hides non-matching buckets instead of dimming them. | yes | no | [hide-non-matching.md](./hide-non-matching.md) |
| Clear the filter | The user removes the query, or one kind of criterion. | yes | no | [clear-filter.md](./clear-filter.md) |
| Select the filter matches | The user turns the matches of a query into a selection, then works with the set. | yes | partly (via `find`, `select`) | [select-filter-matches.md](./select-filter-matches.md) |
| Zoom the canvas | The user zooms in or out on a canvas. | yes | yes | [zoom-canvas.md](./zoom-canvas.md) |
| Pan the canvas | The user moves the view across the canvas. | yes | yes | [pan-canvas.md](./pan-canvas.md) |
| Reset the view | The user returns the canvas to zoom 1 at its starting position. | yes | yes | [reset-view.md](./reset-view.md) |
| Fit the whole board in view | The user zooms and pans so the whole board is visible. | yes | yes | [fit-view.md](./fit-view.md) |
| Centre the view on a bucket | The user brings a bucket to the middle of the canvas. | yes | partly (via `focusNode`) | [centre-on-selection.md](./centre-on-selection.md) |
| Focus a canvas on one bucket | The user makes one canvas panel show only one bucket and its subtree. | yes | no | [focus-canvas-on-bucket.md](./focus-canvas-on-bucket.md) |
| Go back to the whole board | The user ends the focus of a canvas panel. | yes | no | [leave-canvas-focus.md](./leave-canvas-focus.md) |
| Close a modal or a popover | The user closes the top layer: a modal, then a popover or picker. | yes | no | [close-modal-or-popover.md](./close-modal-or-popover.md) |
| Open a root rail in place | The user opens the Archive or Trash rail at the foot of the Outline to see what it holds. | yes | no | [expand-root-rail.md](./expand-root-rail.md) |
| Set how and where the search looks | The user chooses where the search looks, how it matches, and in which fields. | yes | partly (via `find`) | [set-search-options.md](./set-search-options.md) |
