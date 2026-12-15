# Filter bar

The search box, the options button and the lines under it. It is the one place where the user sees and changes the query for the whole board.

## When it shows

Always in the Outline panel, under the legend. Every view of the board (the Outline panel and each canvas) uses the same query.

## Situations

### 1. Nothing typed

![1. Nothing typed](1-nothing-typed.svg)

The box is empty. The line reads *84 buckets*. The Select button is there and disabled. Its label gives the reason: *Select — filter first*.

### 2. A query

![2. A query](2-active-query.svg)

A sentence made from the query, for example *text "push" AND colour (Rejected, Needs ex.)*, then the count of matches and the buttons *Select 6* and *Clear*.

### 3. No matches

![3. No matches](3-no-matches.svg)

The line reads *84 buckets → no matches* with *Clear*. The canvas does not dim.

### 4. A regular expression that does not parse

![4. A regular expression that does not parse](4-bad-regex.svg)

The last valid result stays on screen. The border of the box is tinted and the parse error is printed under it. It never shows *0 matches* while the user is still typing.

### 5. A tag in the query was deleted

![5. A tag in the query was deleted](5-tag-deleted.svg)

The bar says so once: *tag 'security' was deleted; the filter now reads …*.

### 6. Text, colour and tag

![6. Text, colour and tag](6-three-kinds.svg)

There are exactly three kinds: text, colour, tag. Kinds join with AND. Values of one kind join with OR.

## Rules in the document

- PRD section 9.3, *Filtering*: different kinds of criteria join with AND, several values of one kind with OR. The sentence is made from the query object.
- The query also matches ids. A leading # is dropped and a part of the id matches from the start or from the end.
- A match inside a folded bucket opens the way to it. The folds come back when the filter is cleared.
- On the canvas, buckets that do not match dim and keep their place, with a *hide non-matching* switch. A bucket above a match has its own muted style. Dimmed cards stay valid places to drop.
- The gear opens [search options](../popup-search-options/). The Select button is in [select matches](../button-select-matches/). The chips are in the [list-legend](../list-legend/).

## Still to be decided

- The red border and the words of the error. The document says *tint the border* and *print the parse error*. The words come from the parser.
- The place and the look of the *hide non-matching* switch. The document names it and gives no place.
- The look of the notice for a deleted tag. The text is in the document. The box is a draft.
