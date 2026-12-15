# Outline panel

The panel with the whole board as a list: the legend at the top, the filter bar under it, then one row for each bucket, and at the bottom the Archive and Trash rails.

## When it shows

It is one of the panels of the board. It is the list view of the same buckets that the canvas shows.

## Situations

### The panel

![The panel](default.svg)

Rows are one line each, indented 4 px plus 14 px for each level. A row has a chevron, a colour icon, the title and the number of buckets inside. A bucket with no colour has a blank space where the icon goes, so titles stay lined up. Below a break are the *Archive* and *Trash* rails, folded.

### First run

![First run](first-run.svg)

The legend is there and lists the ready meanings Inbox, Rejected and Accepted, each at 0. The rails show at zero and are grey. Their place is learned before it is needed.

### With a filter

![With a filter](with-filter.svg)

The filter bar shows the query as a sentence and the number of matches. The legend chip of the colour is lit. A bucket above a match keeps its place in a muted style that is not the match style and not the no-match style.

## Rules in the document

- PRD section 9.3, *The Outline panel*: a flat list of rows with absolute indent, 4 + level × 14 px; a folded row leaves its buckets out of the page.
- A click on a row selects the bucket and moves the canvas to it. A click on the chevron only folds the row.
- The blank icon space of a bucket with no colour has the same width as a coloured one.
- The rails below the break are folded at the start and are shown even at zero, in grey.
- Parts of this panel have their own folders: [list-legend](../list-legend/), [filter bar](../bar-filter/), [search options](../popup-search-options/), [select matches](../button-select-matches/), [Trash and Archive panels](../panel-trash-and-archive/), [drop in the outline](../indicator-outline-drop/).

## Still to be decided

- The look of the muted ancestor row and of the no-match row in the outline. The document says what they are for and gives no look. The picture is a draft.
- The look of the icons of the buckets. They are drawn as plain shapes here; the document shows emoji.
- The look of the break between the list and the rails.
