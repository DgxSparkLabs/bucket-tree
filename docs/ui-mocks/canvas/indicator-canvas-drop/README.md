# Canvas drag and drop

What the canvas shows while the user drags a bucket, and after the drop. A drag starts from the card header only.

## When it shows

While a bucket, or a selection of buckets, is dragged on a canvas.

## Situations

### The landing place

![The landing place](bar-and-outline.svg)

An accent bar at the insertion point, inside the real container, and an accent outline on the container that would receive the drop. Both show together. The dragged card follows the pointer.

### No landing place

![No landing place](no-target.svg)

A drop into the dragged bucket or into its own subtree gives no target. Nothing is drawn. Releasing does nothing.

### Messages after a move

![Messages after a move](multi-move-toasts.svg)

*Moved 6 buckets into Accepted* with *Undo*. When some selected buckets moved with a parent that was also selected, the toast says so. A move that is refused shows a toast with the message.

### Edge pan and folded buckets

![Edge pan and folded buckets](edge-pan-and-hover-open.svg)

Within 60 px of the edge of the view the board pans 14 px per pointer move. A folded card that the pointer rests on for 600 ms opens.

## Rules in the document

- PRD section 9.2, *Dragging*: a drag starts only from the card header, with the left button. It does not start on a button, the id chip or editable text. It starts after 5 px of movement. The place among siblings is decided by the midpoint of each sibling, without the dragged card.
- PRD section 9.2, *Building a selection, and moving it*: members whose parent is also selected are dropped from the move (they go with the parent); the whole drop is refused when the target is inside a surviving member; survivors land together in document order; one undo step. Escape cancels the drag and keeps the selection.
- The toast names the number and the place, and says when members moved with their parents.

## Still to be decided

- The look of the dragged card, the bar thickness and the outline colour. The document says *accent*. The drawing is a draft.
- The words of the toast for a refused move. Draft: not fixed by the document.
- The look of the edge zone. In the product it has no visible mark. The blue band in the picture is for the reader only.
