# Panel kinds

The six kinds of panel a board can show, and how many of each can be open.

## When it shows

It is a reference table, not a window. A panel kind is chosen when the user adds a panel; see [panel picker](../../panels-and-layout/panel-picker/).

## Situations

### The roster

![The roster](roster.svg)

| Kind | What it shows | How many |
|---|---|---|
| Canvas | a root, spatially, from a focus | 1 or more, always |
| Outline | the whole document as rows | 0 or more |
| References | one bucket's link neighbourhood | 0 or more |
| Trash | the trash root alone | 0 or more |
| Archive | the archive root alone | 0 or more |
| Checkpoints | the board's saved checkpoints | 0 or more |

A panel is a renderer bound to a root, or to a focus inside one. A second canvas is a second renderer over the same root with its own focus. A Trash panel is the same renderer bound to a different root.

Checkpoints is the one exception. It lists saved states of the whole board, which is history, not content. It is a panel because it uses the same tiling, tabs and pop-out as every other list. It is marked as the exception (dashed in the picture) so that nobody later changes it into a root.

Only Canvas is required. Closing the last panel of any other kind is allowed.

## Rules in the document

- PRD section 9.0, *What a screen is made of*: the roster and the Checkpoints exception.

## Still to be decided

- The icons of the kinds. The document gives names only. The letter boxes in the picture are a draft: not fixed by the document.
