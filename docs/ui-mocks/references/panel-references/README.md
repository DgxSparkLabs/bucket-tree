# References panel

A tree of what one bucket links to and what links to it. It is a tree from a focus, not a graph.

## When it shows

The user opens it as a panel. It shares the one filter concept as a third renderer.

## Situations

### Tree

![Tree](tree.svg)

Focus box, *centre on card*, *show* (outgoing, incoming, both), *depth*, and *filter*. The tree shows each node with its icon, title and short id. A cycle is marked *↩ cycle* and stops. A node beyond the depth shows *… 4 more (depth limit)* with *expand*. A node in Trash shows *in Trash*. Incoming links sit under their own heading. The footer shows the counts and *Select all 9*.

### No focus chosen

![No focus chosen](no-focus.svg)

*Select a bucket to see what it links to and what links to it.* and a hint that teaches the syntax: *Write [[a68abe]] in a body to make a link.*

### Focused, nothing to show

![Focused, nothing to show](nothing-to-show.svg)

*No outgoing references.* The incoming section stays, empty: a missing section and an empty one are different claims.

### Focused on a bucket since trashed

![Focused on a bucket since trashed](focus-in-trash.svg)

The panel follows the bucket into Trash. A line says *This bucket is in Trash.* with *Restore it* and *Focus something else*. The references below still resolve.

## Rules in the document

- PRD section 9.9, *References*: depth is a control; direction is a toggle; *Select all N* feeds multi-selection.

## Still to be decided

- The look of the *both* view and the incoming list when the user chooses *incoming* or *both*.
