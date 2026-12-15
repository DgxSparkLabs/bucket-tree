# Set all cards menu

One action that writes a text state to every card of the board.

## When it shows

It sits in the overflow menu of the toolbar, one level down on purpose, so that reaching it is a deliberate step.

## Situations

### The menu open

![The menu open](menu-open.svg)

*Set all cards to* opens a sub-menu with the states: *Full text*, *3 lines*, *No text*. The sub-menu names states and never says "toggle" or "cycle". An action that overwrites 84 cards says which value it writes.

### The toast after it

![The toast after it](toast.svg)

*Set 84 cards to No text* with *Undo*. There is no confirmation window. The toast and Undo are enough. The count is the cards in scope, not the cards that changed. The action is one undo step.

## Rules in the document

- PRD section 9.1, *Setting many cards at once*.
- In a live session the action reaches every peer. A card someone is typing in stays open until they leave it.
- The toolbar action always means every card on the board. It does not follow the filter.

## Still to be decided

- The look of the toast (colours, position). The document gives the words only: draft, not fixed by the document.
- The look of the toolbar and its more button: draft.
