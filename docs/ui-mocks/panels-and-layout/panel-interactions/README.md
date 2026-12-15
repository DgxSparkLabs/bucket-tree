# Panel interactions

How a panel looks while the user focuses it, resizes it, drags it or zooms it.

## When it shows

During those actions only. The document lists what the user can do: drag a divider to resize, double-click a divider to reset to 50/50, drag a panel header onto the middle of a leaf to tab, drag it onto an edge to split, double-click a header to zoom.

## Situations

### Focus is visible

![Focus](focus.svg)

The focused panel has a 2 px accent (blue) outline.

### A divider announces itself

![Divider hover](divider-hover.svg)

The hit area is 4 px, the cursor is a left-right resize cursor, and the line thickens. Double-click resets this split to 50/50.

### The divider resists at the minimum

![Resistance at minimum](resistance-at-minimum.svg)

At a panel's minimum width the divider shows a 2 px accent line, so the stop reads as deliberate. About 40 px further the panel snaps to a 24 px rail (see [panel-layout](../panel-layout/)).

### Dragging a header onto the middle of a leaf

![Drag onto the middle](drag-onto-middle.svg)

The whole target leaf lights up. Dropping adds the dragged panel as a tab of that leaf.

### Dragging a header onto an edge

![Drag onto an edge](drag-onto-edge.svg)

Only the strip at that edge lights up. Dropping splits the leaf and puts the panel in the new half.

### Zoom

![Zoom](zoomed.svg)

One panel fills the area. A bar on top says *References: zoomed. Double-click to restore.* A zoomed pane can never be mistaken for a lost layout.

## Rules in the document

- PRD section 9.4, *Operating it*, and pictures 1 to 4 of that section.
- Everything is reachable by mouse. The three-dot panel menu also has hide or show, *Zoom* and *Open in a new window*.
- Zoom is temporary. Saving a layout while zoomed saves the arrangement beneath: [layouts-menu](../layouts-menu/).

## Still to be decided

- Colours of the focus outline, the drop highlight and the zoom bar. The document says "accent" only. The pictures use the blue of the other mocks: draft, not fixed by the document.
- The look of the dragged header (a small tab with a grip) and the words on the drop targets: draft, not fixed by the document.
- The wording of the zoom bar is the document's, shortened to plain text. The arrow icon is a draft.
