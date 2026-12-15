# Search options

The small panel behind the gear button in the filter bar. It tells the search where to look and how to match.

## When it shows

When the user clicks the gear next to the search box.

## Situations

### The options

![The options](default.svg)

*Search in…* has three switches: the board (on), Archive, Trash. *Match* has *regular expression* and *case sensitive*. *Scope* is one of *titles and body* (the start), *titles only*, *body only*.

### Archive and Trash on

![Archive and Trash on](archive-and-trash-on.svg)

Archive and Trash have separate switches because finding an old bucket and finding a deleted bucket are different questions.

### Other choices

![Other choices](regex-and-titles-only.svg)

A regular expression, case sensitive, and titles only.

### A result from another root

![A result from another root](result-from-other-root.svg)

A match in Archive or Trash shows the icon of that root, so a result never leaves the user unsure where it lives.

## Rules in the document

- PRD section 9.3, *Filtering*: the three groups and their items are as in the picture.
- A leading # in the text is dropped and the rest is matched against ids, from the start or from the end of an id.
- A regular expression that does not parse: see [filter bar](../bar-filter/).

## Still to be decided

- Whether the board switch can be turned off. The document shows it ticked and does not say.
- The look of the panel (shadow, width, how it opens). Draft: not fixed by the document.
