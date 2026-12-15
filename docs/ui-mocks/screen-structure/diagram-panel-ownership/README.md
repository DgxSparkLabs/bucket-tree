# Panel ownership

What one panel owns, and what all panels share.

## When it shows

It is a reference picture. It matters most when a board has two canvases or two outlines.

## Situations

### Two canvases on one board

![Two canvases on one board](two-canvases-one-board.svg)

Both canvases show the same board. Each has its own camera. Canvas 2 is zoomed on one bucket.

- Each panel owns its camera, its collapse set, its density and its focus. These are kept for each panel instance.
- Every panel of one viewer shares the selection and the filter query. The selection is the keyboard's cursor. Each person in a live session has their own.
- Everyone shares the document. Two panels that show one bucket show one bucket. There is no copy per panel.

Two outline panels follow the same rule: see [outline panel structure](../diagram-outline-panel-structure/).

## Rules in the document

- PRD section 9.0, *What a panel never does*: it never owns the document, the selection or the filter query. It does own its camera, collapse set, density and focus.

## Still to be decided

- Nothing in the rules. The look of the small boards in the picture is a draft: not fixed by the document.
