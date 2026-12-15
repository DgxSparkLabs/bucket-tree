# Screen hierarchy

How a screen is built, from the workspace down to one panel. This is a map of the parts, not a window the user sees.

## When it shows

It is never drawn on the screen. It names the five levels so that every other picture can say which level it belongs to.

## Situations

### The five levels

![The five levels](nesting.svg)

Each level sits inside the one above it.

- **Workspace**: your boards, and what outlives any one of them: the tag library, the key bindings, the layout, the panel roster.
- **Board**: one document, one storage key, one lock. This browser's view document has its own key.
- **Layout**: a tree of splits that ends in leaves. See [panel layout](../../panels-and-layout/layout-panel/).
- **Leaf**: one rectangle. It holds one or more panels as tabs.
- **Panel**: one instance of one panel kind. See [panel kinds](../diagram-panel-kinds/).

## Rules in the document

- PRD section 9.0, *What a screen is made of*: everything in section 9 is either a panel or something drawn inside one.

## Still to be decided

- Nothing. The document gives no look for this map. The boxes in the picture are a draft: not fixed by the document.
