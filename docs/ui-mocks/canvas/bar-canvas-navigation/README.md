# Canvas navigation

The controls to move and zoom the canvas: wheel, drag, and a small toolbar with zoom out, zoom in, *Reset view* and *Fit*.

## When it shows

Always, on a canvas panel. The wheel and drag work anywhere on the canvas.

## Situations

### Toolbar at the start

![Toolbar at the start](default.svg)

Zoom shows as a percentage. *Reset view* sets zoom to 100% and pan to 24, 24. *Fit* shows the whole board with a 48 px margin. *Fit* does nothing when the canvas has no size.

### Zoom at the minimum

![Zoom at the minimum](at-minimum.svg)

At 15% the minus button is disabled. It never just does nothing.

### Zoom at the maximum

![Zoom at the maximum](at-maximum.svg)

At 300% the plus button is disabled.

### What a gesture does to the selection

![What a gesture does to the selection](gestures-and-selection.svg)

The table from the document. A pan never changes the selection. A drag of 5 px or more on empty background keeps it.

## Rules in the document

- PRD section 9.2, *The canvas*: plain wheel pans up and down; Shift plus wheel pans sideways; Ctrl or Cmd plus wheel zooms about the cursor; the page itself never scrolls.
- Zoom is between 0.15 and 3 on every path (15% to 300%).
- Pan starts with the middle button anywhere, or the left button on empty background. It never starts on a card.
- *Panning never changes the selection.* The threshold is 5 px, for the canvas and for cards.

## Still to be decided

- The place and look of the toolbar. The document names the buttons and says they disable at the limits. The draft here is a plain bar.
- The label of the zoom buttons and of the percentage. These are a draft.
- The look of the *Fit* button that fades in when the board is off the screen: see [notice-canvas-empty-states](../notice-canvas-empty-states/).
