# Canvas empty states

The canvas when there is nothing to draw, or when the user cannot see what to draw.

## When it shows

When the board has no buckets; when a filter matches nothing; when the user has panned away from every card; when a bucket has no children.

## Situations

### Empty board

![Empty board](empty-board.svg)

A short text, *No buckets yet.*, the button *+ Bucket* and the hint *or press N*.

### Empty board with buckets in Trash

![Empty board with buckets in Trash](empty-board-with-trash.svg)

The same, plus a line *12 buckets are in Trash*. This line shows only when Trash has buckets. It tells the user that the board is empty because the buckets were removed, and it is one click from getting them back.

### Everything filtered out

![Everything filtered out](everything-filtered-out.svg)

The canvas does not go blank. The filter bar says *84 buckets → no matches* and has *Clear*.

### Board panned out of sight

![Board panned out of sight](board-off-screen.svg)

Pan has no limit, so the user can leave the board behind. A *Fit* button fades in when no card is in view. It fades out when a card is in view again.

### Empty bucket

![Empty bucket](empty-bucket.svg)

The children area of a bucket with no children reads *empty — drop buckets here*. This gives an empty bucket a place to drop on.

## Rules in the document

- PRD section 9.2, *States*: the empty board, the Trash line, everything filtered out, content off-screen, the empty children area.
- The Trash line is shown only when Trash holds buckets. It is the difference between *empty* and *you emptied it*.
- There are no edge counters and no minimap. They were rejected.
- The canvas has 64 px of space around it, so a card can always be dropped on the background and returned to the top level.

## Still to be decided

- The document says in section 9.2 that non-matching cards dim and keep their place, and in section 9.3 that the canvas does not dim when there are no matches. The picture follows the second statement (no dimming on zero results). This must be confirmed.
- The place and size of the *Fit* button. Draft: not fixed by the document.
- The look of the Trash line and the *+ Bucket* button. Draft: not fixed by the document.
