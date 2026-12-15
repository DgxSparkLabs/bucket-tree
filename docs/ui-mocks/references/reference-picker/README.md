# Reference picker

The list that opens when the user types two square brackets in a body.

## When it shows

While the user edits a bucket body and types `[[`.

## Situations

### After two brackets

![After two brackets](after-two-brackets.svg)

A list of buckets: icon, live title and short id. *Enter* inserts `[[a68abe]]`. *Tab* inserts `[[a68abe|Rejected]]` with the label selected.

### Filtered

![Filtered](filtered.svg)

Typing `[[rev` filters by title or by id with the same matcher as the filter.

## Rules in the document

- PRD section 9.9, *References*: references are stored as text; ids are stable; a unique prefix resolves.

## Still to be decided

- The empty state when no bucket matches.
