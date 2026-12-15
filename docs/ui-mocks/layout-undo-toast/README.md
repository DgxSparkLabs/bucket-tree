# Layout undo toast

The short message that offers *Undo* after a layout change.

## When it shows

After a layout action such as closing a panel. It stays for six seconds. It is the same toast system as delete.

## Situations

### Closed a panel

![Undo toast](toast.svg)

The text *Closed "References"* and an *Undo* button.

## Rules in the document

- PRD section 9.4, *Layout undo is a separate stack*.
- The layout stack holds twenty steps and never touches the document. The document stack holds one hundred and twenty.
- Layout undo ships without a key, so this toast is the route to it. The button must always be there.
- It covers splits, closes, resizes, panel moves, tabbing, zoom and named-layout application.

## Still to be decided

- The toast's position on the screen and its colour. The picture is a dark bar: draft, not fixed by the document.
- The text for other actions (for example a split). Only the close text is given.
