# Keyboard rebind panel

The panel where the user records their own keys. It opens from *Assign keys…* in the [keyboard overlay](../keyboard-overlay/).

## When it shows

When the user wants to change a key. Bindings are user data and travel with an export if the user ticks them.

## Situations

### List

![List](list.svg)

Groups (*Board*, *Panels & layout*) with the action, its key, a restore arrow (dim when it is the default) and a pencil to record. Unassigned actions read *— unassigned*. *Reset all* is at the top.

### Recording

![Recording](recording.svg)

After the pencil, the key box reads *press a chord…* and *Esc* cancels.

### Conflict

![Conflict](conflict.svg)

*Ctrl+D is already 'duplicate' in BOARD.* with *Use it here and unbind duplicate* and *Cancel*. Conflicts are never resolved silently.

### Reserved chord

![Reserved chord](reserved-chord.svg)

*Ctrl+T opens a browser tab and never reaches the page. Pick another combination.* Chords the browser claims are refused with the reason.

## Rules in the document

- PRD section 9.11, *Keyboard*. A rebound action shows a lit restore arrow. Layout actions are defined but unassigned; `Alt+Shift+Arrow` is the first suggestion.

## Still to be decided

- The look of the lit restore arrow (the picture shows it in the dim state only).
