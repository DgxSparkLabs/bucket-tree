# Board switcher

The control in the toolbar that shows the current board and lists all boards.

## When it shows

It always shows, even with one board. There is no state with no boards.

## Situations

### Toolbar

![Toolbar](bar.svg)

The current board name with a down arrow, then the toolbar buttons and the bucket count.

### Open

![Open](open.svg)

A search box (it filters boards, not buckets), the boards sorted by last touched (a dot marks the current one, then the bucket count and the age), *+ New board* and *Open a file…*.

### Marks

![Marks](marks.svg)

A warning triangle beside a board whose last write failed. A lock beside a board held open by another window of this browser (choosing it focuses that window). Two coloured dots beside a board in a live session. draft: not fixed by the document. The look of the lock and the dots.

### Switching clears undo

![Switching clears undo](switch-clears-undo.svg)

Where the board being left has undo history, the switcher offers *Snapshot it first*. It shows once per page load. draft: not fixed by the document. The place and the second button.

## Rules in the document

- PRD section 9.8, *Boards*: a board's title is its root node's title; renaming in the switcher and editing the root is one field.
- PRD section 9.6, *Undo*: a board switch clears the undo stack, and the switcher says so once.
- Other browsers never mark a board as held, because each peer edits its own copy.

## Still to be decided

- The look of the three marks.
