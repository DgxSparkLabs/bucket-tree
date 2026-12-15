# Card

A bucket drawn as a card. The card has a header, a ribbon, a body and a children area.

## When it shows

On the canvas, and wherever a bucket is drawn as a card.

## Situations

### The whole card

![The whole card](whole-card.svg)

From the top: the header, the ribbon, the body (with *more*), and the children area where child cards sit.

### Header with children

![Header with children](header-with-children.svg)

Seven elements: the grip, the colour chip, the short id, the title, the child count, the collapse chevron and delete. The ribbon under the header holds the per-card actions.

### Header of a card with no children

![Header of a card with no children](header-leaf.svg)

Six elements. The child count shows only when the bucket has children.

### Card with no colour

![Card with no colour](uncoloured-slot.svg)

An uncoloured card shows an empty slot of the same width as the chip. Titles stay in one column. The chip is the same as in [colour chip](../../colours/colour-chip/). It is both the sign and the control: a click opens the [colour menu](../../colours/colour-menu/). It lives in the header, not the ribbon, so it is still there when the ribbon is hidden.

### The ribbon

![The ribbon](ribbon.svg)

Five buttons: + child, dup, Sort, Flow and Text. The Text button names the state the card is in now: *Text: none*, *Text: 3 lines* or *Text: full*. A click goes to the next state. Shift-click goes back. The ribbon is hidden when the card's text state is none.

### Text: none

![Text: none](text-none-hover.svg)

The card shows only its header. When the pointer is over the card, the ribbon shows.

### Text: 3 lines (the default)

![Text: 3 lines](text-three-lines.svg)

The body shows three lines. A short control under it reads **more**.

### Text: full

![Text: full](text-full.svg)

The whole body shows. The control reads **less** and goes back to 3 lines. This control never reaches *none*. Only the ribbon button and the [density control](../density-control/) can.

### Short body

![Short body](body-short-no-control.svg)

When the body fits, there is no *more* control. The check is made on the real size of the text after each draw and after each edit, not on the length of the text. The clamp is lifted while the body has focus.

### Collapsed card

![Collapsed card](collapsed.svg)

The chevron hides the children area and nothing else. The header, the ribbon and three lines of body stay. A collapsed card is about 135 px tall, a title bar about 34 px.

### Child expanded inside a clamped parent

![Child expanded inside a clamped parent](nested-expanded-in-clamped.svg)

Expanding a child leaves it expanded while the parent stays clamped. Clamping a parent puts no control on any child. Expanding the child does not expand the parent.

## Rules in the document

- PRD section 9.1, *The card*; *Text state*; *Collapse*.
- Text state is one of none, clamped, full. The default is clamped.
- Someone else's text change never clamps a field you have open. It waits until you leave the field.
- Escape closes the topmost layer first; see PRD section 9.1, *Escape*.

Related: [card menu](../card-menu/), [density control](../density-control/), [set all cards menu](../set-all-cards-menu/).

## Still to be decided

- The chevron of a collapsed card. The document names one chevron and does not say if it turns. The pictures show it down.
- The look of the ribbon buttons, the grip and the child count badge. They are drafts: not fixed by the document.
- The title of the child cards in the whole-card picture is sample text.
