# Tag picker

The list where the user ticks tags for the chosen buckets, finds a tag and makes a new one. It also has the tag choice in the filter.

## When it shows

When the user presses T with buckets selected, or clicks + on the tag row of a card.

## Situations

### 1. Default

![1. Default](1-default.svg)

A search box on top, then the tag tree. A tag has a box; a tag under another is indented. *+ Create "rev"* shows at the bottom only when no tag has exactly that name.

### 2. Many cards selected

![2. Many cards selected](2-many-cards-selected.svg)

Each tag shows how many of the chosen buckets carry it: *on all 6* (ticked), *on 4 of 6* (half mark), *on none* (empty). A click applies the tag to all, a second click removes it from all. A line says that tags do not change the card colour.

### 3. No tags yet

![3. No tags yet](3-no-tags.svg)

*No tags. Type a name and press Create.*

### 4. Searching a deep tree

![4. Searching a deep tree](4-deep-search.svg)

The tree is flat while a search is active. It scrolls. Each hit shows its parent path: *Design ← Review*.

### 5. Include child tags

![5. Include child tags](5-include-child-tags-off-and-on.svg)

The same tag tree in the filter, with the setting off and on. Off: ticking a parent ticks the children and the user may untick one. On: ticking a parent *covers* the children with a ring that cannot be unticked.

### 6. A tag that does not exist

![6. A tag that does not exist](6-unknown-tag-chip.svg)

A bucket that points to an unknown tag shows a pale chip with the raw id. The user can create the tag, point it to another tag, or drop it.

## Rules in the document

- PRD section 9.3, *Tags*: a tag is one of exactly three kinds of criteria with text and colour. Tags have parents. *Include child tags* is one setting for the whole tag criterion.
- Ticking a parent in the picker is a shortcut. The half mark is a readout, never a control, so that a third click has no meaning to guess.
- A tag chip may have a small colour so a long list is easy to scan. The card colour does not change.
- Deleting a tag: see [tag delete dialogs](../tag-delete-dialogs/).

## Still to be decided

- The look of the tag colour on a chip. The document says it may exist and gives no look.
- The look of the pale chip and the place of its three buttons. The words are in the document. The drawing is a draft.
- The look of the popup box. Draft: not fixed by the document.
