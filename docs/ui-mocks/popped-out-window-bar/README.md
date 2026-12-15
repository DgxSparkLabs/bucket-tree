# Popped-out window bar

The strip in a popped-out panel window that shows if it is connected to the window that holds the board.

## When it shows

In every popped-out panel window. One window writes at a time. A follower sends intents and the writer applies them. Ownership is never taken silently.

## Situations

### Connected

![Connected](connected.svg)

A green dot and *connected to "Q3 Rules"* with *Dock back*.

### Writer

![Writer](writer.svg)

An amber dot: this window is the writer.

### Disconnected

![Disconnected](disconnected.svg)

A grey dot: the main window closed. *Take ownership* and *Dock back*. The panel content stays visible and dimmed rather than blank.

## Rules in the document

- PRD section 10, *Within one origin, one window writes at a time*.
- Selecting in a popped-out panel moves the main canvas only if its *follow selection* toggle is on.

## Still to be decided

- The place of the *follow selection* toggle. The document names the toggle and does not draw it.
- The words of the writer state.

## Two windows and their link

![Writer and follower](writer-and-follower.svg)

Window A is the writer. It shows the Outline and the Canvas and owns the document. Window B is a follower. It shows the References panel and renders from the writer. They talk over a BroadcastChannel and share one lock. The saved copy in the browser storage is the durable one. The follower sends intents; the writer applies them and sends state back.
