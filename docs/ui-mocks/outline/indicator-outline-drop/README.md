# Outline drop indicator

What the Outline panel shows while the user drags buckets in the list. The drop always lands between two rows. The depth comes from the pointer's place from left to right.

## When it shows

While a bucket or a selection is dragged over the Outline panel.

## Situations

### The line and the hint

![The line and the hint](1-gap-line-and-hint.svg)

An accent line between two rows, indented to the depth of the drop. Beside it a hint names the result, for example *→ into Testing, position 2*.

### Depth from the pointer

![Depth from the pointer](2-depth-from-pointer.svg)

In the gap after a row at depth 3 the legal depths are 1 to 4. A pointer at 8 px gives depth 1 (top level), 22 px gives 2 (into Accepted), 36 px gives 3 (into Testing), 50 px gives 4 (first child of Rule C). The line moves in step.

### A drop on a rail

![A drop on a rail](3-drop-on-a-rail.svg)

A rail takes the drop as an append to that root. The row is lit.

## Rules in the document

- PRD section 9.3, *Dragging between views*: one drag controller with four resolvers (canvas, outline, rails, a detached window). All end in one move action. No view has its own move logic.
- The outline has no drop-onto-a-row. A three-band row (before, into, after) was tried and rejected: it uses 40% of the row for *into*, and putting a bucket between two others is more common than moving it into one.
- The maximum depth in the gap below a row is the depth of that row plus one. Hovering a folded bucket opens it, so a folded bucket can still be reached.
- A drop in a bucket or in its own subtree has no target.

## Still to be decided

- The look of the line, the circle at its start and the hint. The document gives the hint words only. The drawing is a draft.
- The look of a lit rail. Draft: not fixed by the document.
- The pointer positions are the example of the document. The real width of each level is 14 px, so the positions depend on the width of the panel.
