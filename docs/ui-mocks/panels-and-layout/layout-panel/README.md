# Panel layout

How the screen is split into panels: the default arrangement, a second canvas, the one-panel tab mode for narrow windows, panels folded to rails, and a panel this version does not have.

## When it shows

Always. The workspace is a tree of splits. Each leaf holds one or more panels as tabs. One layout serves the whole workspace, so changing board changes what the panels hold and never rearranges the screen.

## Situations

### Default: Outline, Canvas, References, Trash and Archive

![Default layout](default.svg)

Outline on the left, Canvas in the middle, References at the top right. Trash and Archive share one leaf at the bottom right as two tabs. The active tab has a blue top edge. Each panel has a header with its name and a three-dot menu.

### Two canvases of one board

![Two canvases](two-canvases.svg)

Two canvases of the same board, each focused on a different subtree. Panels are told apart by instance, so they are labelled *Canvas (A)* and *Canvas (B)*.

### Narrow window: tabbed mode

![Tabbed mode](tabbed-mode.svg)

Below 640 px the tiling is replaced by one visible panel and a tab bar. The tab bar is the only chrome this mode adds. The split tree is not changed, so widening the window restores the layout exactly.

![Tabbed mode with two canvases](tabbed-two-canvases.svg)

Every panel instance gets a tab, a second canvas included. Tabs are named by instance, not by kind.

### Panels folded to rails

![Rails](rails.svg)

When the window is too narrow for all panels, the least recently focused side panel folds to a 24 px rail with its name written along it. The canvas keeps its minimum width. Clicking a rail restores the panel to its last size.

### A panel this version does not have

![Unavailable panel](unavailable-panel.svg)

The leaf stays and reads *Panel 'timeline' is not available in this version* with a *Choose another* button. The leaf is never dropped silently.

## Rules in the document

- PRD section 9.4: four invariants. Every leaf holds at least one panel. At least one canvas always remains. Layout is view state kept per workspace and never travels in a share link.
- Minimum widths: Outline 180 px, Canvas 320 px, References 240 px, Trash 200 px, Archive 200 px. Divider 4 px, rail 24 px.
- Order of change as the window narrows: all three panels at 748 px or more; one side panel to a rail between 748 and 564 px; both side panels to rails between 564 and 368 px. Below 640 px tabbed mode wins over all of this.
- Crossing 640 px is instant, not animated. The focused panel becomes the active tab, or the canvas does if the focused panel was railed.
- A per-board layout exists only behind the checkbox in the Layouts menu: [menu-layouts](../menu-layouts/).

## Still to be decided

- Where Checkpoints sits in the default layout. The document lists it in the panel picker but not in the default tree. The picture leaves it out.
- The look of the panel headers (grey bar, bold name, three-dot menu) is a draft: not fixed by the document.
- The look of a rail (grey strip, name rotated) is a draft: not fixed by the document.
- The look of the *Panel not available* leaf (centred text and a button) is a draft: not fixed by the document.
