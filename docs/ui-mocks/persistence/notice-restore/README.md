# Restore notices

Two short messages that say what a restore did.

## When it shows

Right after a restore. The person who restored gets a toast. Every other person in a live session gets a notice.

## Situations

### To the person who restored

![To the person who restored](to-the-person-who-restored.svg)

A dark toast: *Restored 'before the big reorg'. 7 buckets moved to Trash.* with *Undo*. *Undo* applies the undo step of the restore, as Ctrl+Z does.

### To the other people in the session

![To the other people in the session](to-other-peers.svg)

A notice: *Dana restored 'before the big reorg'. 3 of your buckets are in Trash.* with *Show them*. *Show them* opens the Trash panel filtered to that person's buckets. The count is only that person's own buckets. The look (blue notice) is a draft.

## Rules in the document

- PRD section 9.6, *Checkpoints*: both messages are view-only. They are never saved and never undone, like every toast (section 9.10).

## Still to be decided

- How long the peer notice stays. The document gives no lifetime for it.
