# UI mocks

Pictures of the UI elements of the product. Elements are grouped in one folder per screen area. Each area has its own index, and each element has its own folder.

A reader should not have to guess how an element looks. Each folder holds:

- one SVG file per situation of the element (for example, a dialog with no match, a close match and an exact match);
- a README with the picture of each situation, when the element shows, the rules in the document that define it, and what is still to be decided.

The pictures show the element alone. They have no call notes and no question text. A version in this folder is stable. When a rule changes, the picture changes in the same commit.

## Naming

Every element folder starts with its kind, then what it is: `dialog-open-file`, `panel-checkpoints`, `toast-layout-undo`. The kinds are full words: dialog, panel, popup, menu, toast, bar, notice, chip, button, box, overlay, picker, list, card, header, indicator, diagram, layout. No short forms. Sorting by name then groups the elements of one kind together.

## How the PRD links here

Each place in the PRD that defines an element has one line, `Picture: [name](ui-mocks/area/name/)`. A requirement that needs a look points to the folder and names the situation file.

## Areas

| Area | What it holds | Elements |
|---|---|---|
| [screen-structure](screen-structure/) | How a screen is built: the parts, the panels and what they own (PRD 9.0). | 5 |
| [cards](cards/) | The bucket drawn as a card, its menu and the controls that act on cards (PRD 9.1). | 4 |
| [colours](colours/) | The colour of a card and the meanings, palettes and dialogs behind it (PRD 9.1, colour sections). | 11 |
| [canvas](canvas/) | The canvas panel: header, movement, empty states, drops and selection (PRD 9.2). | 5 |
| [outline](outline/) | The Outline panel and the controls that belong to it (PRD 9.3). | 9 |
| [panels-and-layout](panels-and-layout/) | How panels are arranged, opened, moved and saved as layouts (PRD 9.4). | 5 |
| [dialogs](dialogs/) | Dialogs and menus that ask the user before or while an action runs (PRD 9.5). | 4 |
| [persistence](persistence/) | Saving in the browser, checkpoints and what the user sees when saving or loading goes wrong (PRD 9.6). | 7 |
| [saving-and-sharing](saving-and-sharing/) | Every way to save or send a board (PRD 9.7). | 3 |
| [boards](boards/) | Working with more than one board (PRD 9.8). | 4 |
| [references](references/) | Links from one bucket to another (PRD 9.9). | 3 |
| [feedback](feedback/) | How the product tells the user something (PRD 9.10). | 1 |
| [keyboard](keyboard/) | Keys and key assignment (PRD 9.11). | 2 |
| [live-session](live-session/) | Merging and live sessions (PRD 10). | 5 |
| [remove-and-unwrap](remove-and-unwrap/) | What Trash and Unwrap do to a bucket and its children. | 1 |

The pictures are the source of truth for how each part looks. The document has no text drawings of screens.
