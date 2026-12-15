# Keyboard overlay

The list of keys, opened with `?`. It is made from the same map that registers the keys, so it cannot go stale.

## When it shows

When the user presses `?`. It opens scoped to the focused panel.

## Situations

### Scoped to the Outline

![Scoped to the Outline](scoped-to-outline.svg)

Sections: *This panel*, *Anywhere*, *In a text field — only three are ours* and *Available, not assigned*. The last section says every unassigned action works by mouse. A filter box and *Assign keys…* are at the top.

### Scoped to the board

![Scoped to the board](scoped-to-board.svg)

The same overlay with the *This panel* section for the board: arrows, *Enter*, *Ctrl+Enter*, and *1–9* for meanings. draft: not fixed by the document. The document draws only the Outline version. The Board rows follow the Board list in the same section.

## Rules in the document

- PRD section 9.11, *Keyboard*: three contexts, resolved in order: text field, focused panel, global.
- Focus is not selection: moving focus between panels changes only where keys go.

## Still to be decided

- The full list of keys per panel kind.
