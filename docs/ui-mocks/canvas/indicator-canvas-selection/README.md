# Canvas selection

How a selection of buckets looks and how it is built. There is one selection for the whole board. The canvas, the Outline panel and the keyboard all use it.

## When it shows

Whenever the user clicks buckets on a canvas or in the Outline panel.

## Situations

### The four gestures

![The four gestures](gestures.svg)

Plain click, toggle-click, range-click and drag-any-member. The table names each one by what the user means, because each platform uses other keys.

### A range

![A range](range-example.svg)

Selected buckets have an accent outline. A range from the anchor to the clicked bucket selects every bucket between them in reading order. A folded bucket in the range is selected as one bucket, without the buckets inside.

## Rules in the document

- PRD section 9.2, *Building a selection, and moving it*: plain click, toggle-click, range-click, drag any member.
- The anchor is the last bucket that a plain or toggle click landed on.
- *Select all N* and the keyboard extend make the same selection as the clicks.
- A multi-selection drop: see [canvas drag and drop](../indicator-canvas-drop/). Panning never changes the selection: see [canvas navigation](../bar-canvas-navigation/).

## Still to be decided

- The look of the anchor. The document defines the anchor and gives no sign for it. The flag is a draft.
- The keys for toggle-click and range-click. The document names the gestures by intent and does not fix the keys.
