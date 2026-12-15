# Select matches

The button in the filter bar that turns the matches of a query into a selection. The count is in the label, so the user sees the number before the click.

## When it shows

When a query is active. The button is always in the filter bar, so its place can be learned.

## Situations

### 1. Nothing typed

![1. Nothing typed](1-nothing-typed.svg)

The button is disabled and its label gives the reason: *Select — filter first*.

### 2. Typing

![2. Typing](2-typing.svg)

The line reads *84 buckets → 6 match, in 3 categories*. The buttons are *Select 6* and *Clear*.

### 3. Clicked

![3. Clicked](3-clicked.svg)

The line reads *6 selected* with *Deselect* and *Clear filter*. *Enter* in the box does the same. *Shift+Enter* adds the matches to a selection.

### 4. Act

![4. Act](4-act.svg)

The bulk actions say the number: *Tag 6…*, *Colour 6…*, *Move 6 to…*. Dragging any one of the six moves all six.

### 5. The filter is cleared

![5. The filter is cleared](5-filter-cleared-selection-stays.svg)

The selection stays. The user can now work with the six buckets in their place on the board.

### Zero results

![Zero results](6-no-matches.svg)

*84 buckets → no matches* with *Clear*. The select button is disabled: *Select — no matches*. The canvas does not dim.

## Rules in the document

- PRD section 9.3, *Selecting matches*: a button beside Clear, always present, disabled with a stated reason when there is nothing to select.
- A menu item was rejected (two clicks for the main use) and a bare key was rejected (it cannot show a count before it acts).
- The selection is the one selection of the board. See [canvas selection](../../canvas/indicator-canvas-selection/).

## Still to be decided

- The look of the disabled button and the place of the button row. The document gives the words and the order. The drawing is a draft.
- The look of the bulk action buttons in step 4. The document gives only their words.
