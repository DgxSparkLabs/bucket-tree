# Live session notices

The short messages in a live session that tell the user that something changed under them.

## When it shows

In a live session, when the user's own action is overruled while they watch, or when the user's session ends. A toast is for what happened. A bar is for what is still true.

## Situations

### Left the session

![Left the session](left-session-bar.svg)

After switching or deleting the board: *You left the live session on 'Q3 Rules'. Open its link again to rejoin.*

### Undo partly skipped

![Undo partly skipped](undo-partly-skipped.svg)

*Undid colour on Review. Title not undone: Dana changed it after you.* with *show it*. A partial undo is never shown as a whole one.

### Two moves of one bucket

![Two moves of one bucket](move-lost-toast.svg)

A toast: *Sam moved Review to Rejected just after you* with *Move it back*. The later stamp won.

### A cycle

![A cycle](cycle-skipped-toast.svg)

The person whose move was skipped gets the notice, naming the other person and the bucket, with no *Move it back* button. It says *at the same moment* only when the two moves did not see each other. When the other move came first it ends *… because 'B' is already inside 'A'.* It never says *after*.

### Edited bucket trashed

![Edited bucket trashed](edited-bucket-trashed.svg)

A bar: *Dana moved this to Trash. Your edits are kept there.* with *Restore it*. The user's open field stays open.

## Rules in the document

- PRD section 10, *Live co-editing*: *The session*, *Undo with several people* and *Conflicts people can see*. The toast and the bar follow the rules of section 9.10.

## Still to be decided

