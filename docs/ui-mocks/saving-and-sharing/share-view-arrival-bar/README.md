# Shared view bar

The bar that tells the user a link arrived with a view that is not the default.

## When it shows

When a link opens with anything non-default: a filter, folds, a density, a focus or a camera. It can be dismissed.

## Situations

### Default

![Default](default.svg)

*Shared view: filtered to 6 of 84 · 12 collapsed · view set to Compact* with *Show everything*. The counts are there so that a filtered link does not read as data loss.

### An item was dropped

![An item was dropped](item-dropped.svg)

If the recipient has no panel that can take an item (for example a focus and no canvas), the bar names it as dropped. The wording is a draft.

## Rules in the document

- PRD section 9.7, *Saving and sharing* and *Where a sender's view lands on a recipient's panels*.
- *Show everything* clears every arrived item at once and puts back the recipient's own values, not the product defaults. It is one button on purpose.

## Still to be decided

- The exact wording for a dropped item.
