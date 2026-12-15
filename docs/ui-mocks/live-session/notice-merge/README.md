# Merge notice

The notice that says a merge replaced something of the user's own.

## When it shows

After a merge that discarded anything. It counts only what was replaced, never what was added or merged cleanly. It stays until dismissed.

## Situations

### Notice

![Notice](notice.svg)

*2 edits from another copy replaced yours* with *see them*.

### What the merge replaced

![What the merge replaced](what-the-merge-replaced.svg)

One row per field or edge: the bucket, what the user's side held (*yours*), what replaced it (*kept*) and *Restore*. *Restore* is an ordinary edit with a new stamp, not a rollback.

## Rules in the document

- PRD section 10, *After a merge, the user is told what it cost*: nothing here is a conflict dialog. The merge never waits for a decision.
- The list is kept until the next merge and is not written to the document.

## Still to be decided

- Where the notice appears on the screen.
