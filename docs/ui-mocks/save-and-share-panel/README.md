# Save and share panel

The one panel with every way to save or send a board, with the trade-off next to each.

## When it shows

The user opens it from the toolbar. It shows all paths together and does not hide any.

## Situations

### Default

![Default](default.svg)

Rows: *Download file*, *Commit to repo* (meter *2.5 KB of 6 KB*), *Commit compressed* (meter, and a permanent warning that the file becomes an unreadable blob), *Share link* (meter, with the *What travels* box of toggles), *Live session* with *Start*, and *Open a file*.

### Board too big for a URL

![Board too big for a URL](board-too-big.svg)

Over the ceiling the bar turns red, the button is disabled and the row reads *Too big for a URL — use Download.* The compressed row keeps its own warning.

### Relay not reachable

![Relay not reachable](relay-down.svg)

*Start* is disabled. The row reads *Can't reach the relay right now. Your board is fine; only starting a session needs it.* with *Try again*.

### Link copied

![Link copied](link-copied.svg)

After *Copy*, the button reads *Copied ✓* in place for two seconds. In an insecure context the link text is selected and the user is told to press Ctrl+C.

### What travels, for a file or a commit

![What travels, for a file or a commit](what-travels-for-a-file.svg)

The view rows (collapse, filter, density, focus, camera) are greyed with the line *not saved in files — a file carries the board; how you look at it stays in your browser.* The Archive and Trash rows stay live. draft: not fixed by the document. This picture shows the box alone, because the document does not say where the greyed box sits.

## Rules in the document

- PRD section 9.7, *Saving and sharing*: the meter is the argument; a path that cannot carry the board disables itself and says why.
- No GitHub token, ever.
- What travels is a set of toggles, remembered per board in this browser's view document, not in the board.
- Camera is a stored rectangle refitted to the recipient's screen.

## Still to be decided

- The colour of the meter bars (blue, red over the ceiling) is a draft.
- The six-kilobyte figure is measured for the GitHub endpoint only. The link ceiling is not known.
