# Canvas header

The top bar of a canvas panel. It has a drag grip, the word CANVAS, the crumb trail, and a ⋮ menu. A line under it states how many buckets the panel shows.

## When it shows

Always, on every canvas panel. Each canvas panel has its own focus, so two canvases can show two different subtrees.

## Situations

### Whole board

![Whole board](whole-board.svg)

No focus. The panel draws the whole root. The crumb trail has one crumb, the board name.

### Focused on a bucket

![Focused on a bucket](focused.svg)

The panel draws one bucket and everything below it. Each level is a crumb and each crumb goes back to that level. The line under the header reads *3 of 84 buckets shown*.

### Focused and filtered

![Focused and filtered](focused-and-filtered.svg)

The filter always reads the whole board. The line reads *2 of 3 shown here · 6 of 84 on the board*. Buckets that do not match dim and keep their place.

### The focused bucket is in Trash

![The focused bucket is in Trash](focus-in-trash.svg)

The panel follows the bucket. The first crumb is a bin and the word Trash. A warning reads *This bucket is in Trash. Its 3 buckets are here with it.* with two buttons: *Restore it* and *Whole board*.

### The menu

![The menu](menu-open.svg)

The ⋮ menu has *Focus here* and *Focus › Whole board*.

### The focused bucket is destroyed

![The focused bucket is destroyed](focus-destroyed-toast.svg)

Emptying Trash is the only way to destroy a bucket for good. The panel then shows the whole board and a toast says so once.

## Rules in the document

- PRD section 9.2, *Scoping a canvas to a subtree*: the header states the scope; crumbs are the way back; the count is always stated.
- Ways in: ⋮ menu › *Focus here*, double-click a card background, or drag a bucket onto another canvas panel's header. Ways back: click a crumb, click the board name, or ⋮ menu › Focus › Whole board.
- A focused canvas is a view, not a mode. A new bucket in it becomes a child of the focus.
- Undo is not scoped. An undo that reaches outside the focus widens the focus to the nearest bucket above that holds the change. This change of view is not an undo step.
- If the focus names a bucket in another root, the panel binds to that root. This is how the Trash picture is drawn.

## Still to be decided

- The exact words of the toast in the last picture. The document says *a toast* and does not give the text. The text in the picture is a draft.
- The look of the crumb separators and the ⋮ menu box. The document gives text only. The look is a draft.
- Other items of the ⋮ menu.
