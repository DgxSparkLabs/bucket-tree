# Outline panel structure

The three parts the Outline panel stacks, in a fixed order. This folder shows the structure and the two-panel rule. The rows, the first run and the filtered view are in [outline panel](../../outline/panel-outline/).

## When it shows

Whenever an Outline panel is open. The order is the design.

## Situations

### Three parts in a fixed order

![Three parts in a fixed order](three-parts.svg)

From the top: the panel header, then 1 the legend (what the colours mean), then 2 the filter bar (the query and its readout), then 3 the tree. Below a visual break at the foot of the tree are the rails for the Archive and the Trash.

The three parts are bundled on purpose. The legend is the key to the colours in the tree, and the filter changes what the tree shows. They are read together. If they ever must separate, the legend becomes a fourth panel kind and the document records it.

There is no separate sidebar. The sidebar of earlier drafts is this panel.

### Two Outline panels

![Two Outline panels](two-outline-panels.svg)

Two Outline panels are allowed. Each keeps its own scroll, its own collapse set and its own rail states. They share the legend counts and the filter query, because the counts belong to the board and the query belongs to the viewer.

## Rules in the document

- PRD section 9.0, *The Outline panel owns the legend and the filter bar*.
- Related folders: [list-legend](../../outline/list-legend/), [filter bar](../../outline/bar-filter/), [root rails and panels](../diagram-root-rails-and-panels/).

## Still to be decided

- The look of the readout line ("3 of 25 shown" in the picture). The document says the filter has a readout and gives no wording. The wording is a draft: not fixed by the document.
- The look of the visual break above the rails.
