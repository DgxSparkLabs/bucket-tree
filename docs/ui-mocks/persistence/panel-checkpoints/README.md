# Checkpoints panel

The panel that lists the named snapshots of one board. A snapshot is a durable copy that survives a refresh.

## When it shows

The user opens it from the panel menu. It is a panel like the others and can be docked or popped out. It always names the board it belongs to.

## Situations

### List

![List](list.svg)

The header shows *+ Snapshot now* and the count and size, for example *3 of 10 · 640 KB*. Each row has a name, the bucket count, the size and the age, a *Restore* button and a remove button (✕). Restore opens the [restore dialog](../dialog-restore/).

### No snapshots

![No snapshots](empty.svg)

The list reads *No snapshots. A snapshot is a named copy that survives a refresh — undo does not.*

### At the cap of ten

![At the cap of ten](at-the-cap.svg)

A new snapshot names the one it will remove instead of removing it silently. draft: not fixed by the document. The place and the wording of the note are a draft; the rule is that the oldest is named.

### Storage full

![Storage full](storage-full.svg)

The *+ Snapshot now* button is disabled and the panel points at freeing space. draft: not fixed by the document. The wording of the reason is a draft.

## Rules in the document

- PRD section 9.6, *Checkpoints*: a checkpoint is a named, manual, durable copy of one board, ten at most, taken with one click.
- A restore deletes nothing: buckets made since then move to Trash, and the restore is one undo step.
- Restoring a board whose tags no longer exist raises the standard dangling-reference banner.

## Still to be decided

- Where the panel sits by default.
- The exact wording for the cap note and the storage-full reason.
