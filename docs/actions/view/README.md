# View

What you see of the board: zoom, pan, focus on one bucket, density and the view a share link carries. Each browser keeps it apart from the board.

Its definition is in [PRD](../../PRD.md#92--the-canvas). Its screens are in the [UI mocks](../../ui-mocks/canvas/README.md). Back to the [action list](../README.md).

This folder holds 8 actions on the view.

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Fit the whole board in view | The user zooms and pans so the whole board is visible. | yes | yes | [view-fit.md](view-fit.md) |
| Focus a canvas on one bucket | The user makes one canvas panel show only one bucket and its subtree. | yes | no | [view-focus-on-bucket.md](view-focus-on-bucket.md) |
| Go back to the whole board | The user ends the focus of a canvas panel. | yes | no | [view-leave-focus.md](view-leave-focus.md) |
| Pan the canvas | The user moves the view across the canvas. | yes | yes | [view-pan.md](view-pan.md) |
| Reset the view | The user returns the canvas to zoom 1 at its starting position. | yes | yes | [view-reset.md](view-reset.md) |
| Set the density of the canvas | The user chooses how much every card shows, as a ceiling over the cards. | yes | no | [view-set-density.md](view-set-density.md) |
| Drop the view that arrived with a link | The user returns to their own view after opening a shared one. | yes | no | [view-show-everything-after-shared.md](view-show-everything-after-shared.md) |
| Zoom the canvas | The user zooms in or out on a canvas. | yes | yes | [view-zoom.md](view-zoom.md) |
