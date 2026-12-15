# Panel picker

The small menu that opens in an empty or chosen spot and lists the panels the user can open there.

## When it shows

When the user chooses to open a panel into a leaf (for example from the three-dot menu or a new empty split). Nothing is ever hidden: every panel is always listed.

## Situations

### Some panels are closed

![Some panels closed](some-closed.svg)

Title *Open a panel here*. Each row is a panel name. A panel that is already open shows *(open →)*. Canvas shows *(2 open)* when two canvases exist.

### All panels are open

![All open](all-open.svg)

Every row shows *(open →)*, and Canvas shows *+ a second*. A note reads *All panels are open. Choosing one moves it here.*

## Rules in the document

- PRD section 9.4, picture 5, *The panel picker*.
- Choosing an open panel moves it here. Choosing Canvas when one is open adds a second canvas.

## Still to be decided

- The exact order of the rows and whether the title shows in the all-open case: the document draws the title only in the first case. Draft, not fixed by the document.
- The arrow and row styling are drafts: not fixed by the document.
