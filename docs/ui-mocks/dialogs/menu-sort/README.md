# Sort menu

The menu that sorts the children of a bucket.

## When it shows

When the user opens *Sort* on a bucket that has children. With fewer than two children the menu is disabled with a reason, not hidden, so its place stays easy to learn.

## Situations

### Open

![Sort menu open](open.svg)

Five entries, each with its key on the right: *A → Z* (title asc), *Z → A* (title desc), *Oldest first* (created asc), *Newest first* (created desc), *Most children* (children desc). A line, then a box *Include sub-buckets*, off by default.

### Disabled

![Sort menu disabled](disabled.svg)

Fewer than two children. All entries are grey. A line explains why.

## Rules in the document

- PRD section 9.5, *Sorting*.
- Equal keys keep their order, so sorting twice by the same key changes nothing.
- *Include sub-buckets* applies the same key and direction to every descendant in one undo step.
- The filter is ignored when sorting, and the menu says so.
- *Most children* is the only entry that must carry its direction.

## Still to be decided

- The words of the filter note, and where in the menu it sits. The picture does not show it: the document says the menu says so but not how. Not fixed by the document.
- The words of the reason for the disabled state (*Needs at least two buckets to sort.*) are a draft: not fixed by the document.
- Where the *Sort* button sits: the document does not say.
