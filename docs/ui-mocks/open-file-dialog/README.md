# Open file dialog (merge)

The dialog that asks how to bring a file's buckets into the board.

## When it shows

When the user opens a file or pastes board text that has buckets. The number of buckets already on the board is shown before the user chooses.

## Situations

### Some buckets are already on the board

![Merge choices](merge-choices.svg)

Title *Open "rules-export.json"*. Text *41 buckets in this file. 38 of them are already on this board.* Three choices: *Merge* (update the 38, add the 3 new ones, default), *Add as copies* (41 new buckets with new ids), *Skip existing* (add the 3, leave the 38 alone). A fold-out *What merge would change (38)* lists rows such as "Rule: fail first, title differs" and "… 35 more". A ticked box *Snapshot the board first*. Buttons *Cancel* and *Merge*.

### No bucket is already there

![No collisions](no-collisions.svg)

The choices collapse to *41 new buckets.* The button reads *Add*.

### Every bucket is already there

![All collide](all-collide.svg)

The text reads *Every bucket in this file is already here. Merge will update 41.*

### The text cannot be read

![Parse failure](parse-failure.svg)

The error shows in the dialog, under the pasted text. The pasted text stays.

![Unrecognised shape](unrecognised-shape.svg)

A file of the wrong shape says what was expected: a node, a list of nodes, or a board.

## Rules in the document

- PRD section 9.5, *Opening a file, and merging*.
- Paste and merge are two separate entry points with opposite collision rules. Merge treats a matching id as the same bucket seen again and updates it.
- A merge never turns into a paste. There is no switch for it.

## Still to be decided

- The wording and layout of the two error cases are drafts: not fixed by the document. The document says "inline" and what was expected, nothing more.
- Whether *Merge* is disabled in the unrecognised-shape case: draft, not fixed by the document. The picture shows it greyed out.
- How a file with only some collisions reads when the fold-out is closed: the picture shows it open, as the document draws it.
