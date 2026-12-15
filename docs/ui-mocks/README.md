# UI mocks

Pictures of the UI elements of the product. One folder per element.

A reader should not have to guess how an element looks. Each folder holds:

- one SVG file per situation of the element (for example, a dialog with no match, a close match and an exact match);
- a README with the picture of each situation, when the element shows, the rules in the document that define it, and what is still to be decided.

The pictures show the element alone. They have no call notes and no question text. A version in this folder is stable. When a rule changes, the picture changes in the same commit.

## How the PRD links here

Each place in the PRD that defines an element has one line, `Picture: [name](ui-mocks/name/)`. A requirement that needs a look points to the folder and names the situation file.

## Colour elements (PRD 9.1, colour sections)

| Folder | What it is | Situations |
|---|---|---|
| [colour-chip](colour-chip/) | The coloured square on a bucket card | named meaning, try, no colour, meaning without colour in the palette |
| [colour-menu](colour-menu/) | Pop-up next to the chip | with tries, no tries, meaning without colour |
| [custom-colour-dialog](custom-colour-dialog/) | Try any colour | no match, very close, exact |
| [name-colours-dialog](name-colours-dialog/) | Name and merge tries | unticked, ticked, keep choice, after merge, board after Save |
| [board-meanings](board-meanings/) | The list of meanings | list, no colour in palette, same colour, empty |
| [add-meaning-popup](add-meaning-popup/) | Add a meaning | open, board full |
| [delete-meaning-popup](delete-meaning-popup/) | Delete a meaning | move buckets, leave with no colour |
| [palette-switcher](palette-switcher/) | Switch and make palettes | button, menu, new palette (two), edit table |
| [empty-colour-box](empty-colour-box/) | Dashed box with a + | box, in the menu, after a click |
| [palette-switch-notice](palette-switch-notice/) | A co-editor switched the palette | notice |

## Other elements, by PRD section

Every screen part the document defines has a folder. Looks the document does not fix are marked draft inside each folder.

### 9.0 What a screen is made of

| Folder | What it is |
|---|---|
| [screen-hierarchy](screen-hierarchy/) | How a screen is built, from the workspace down to one panel |
| [panel-kinds](panel-kinds/) | The six kinds of panel a board can show, and how many of each can be open |
| [panel-ownership](panel-ownership/) | What one panel owns, and what all panels share |
| [outline-panel-structure](outline-panel-structure/) | The three parts the Outline panel stacks, in a fixed order |
| [root-rails-and-panels](root-rails-and-panels/) | The Archive and the Trash show twice: as a rail at the foot of the Outline, and as a panel of their own |

### 9.1 The card

| Folder | What it is |
|---|---|
| [card](card/) | A bucket drawn as a card |
| [card-menu](card-menu/) | The menu of actions for the selected card or cards |
| [density-control](density-control/) | A control in the view cluster of the toolbar |
| [set-all-cards-menu](set-all-cards-menu/) | One action that writes a text state to every card of the board |
| [colour-menu-multi-selection](colour-menu-multi-selection/) | The colour menu when more than one card is selected |

### 9.2 The canvas

| Folder | What it is |
|---|---|
| [canvas-header](canvas-header/) | The top bar of a canvas panel |
| [canvas-navigation](canvas-navigation/) | The controls to move and zoom the canvas: wheel, drag, and a small toolbar with zoom out, zoom in, *Reset view* and *Fit* |
| [canvas-empty-states](canvas-empty-states/) | The canvas when there is nothing to draw, or when the user cannot see what to draw |
| [canvas-drop-indicator](canvas-drop-indicator/) | What the canvas shows while the user drags a bucket, and after the drop |
| [canvas-selection](canvas-selection/) | How a selection of buckets looks and how it is built |

### 9.3 The Outline panel

| Folder | What it is |
|---|---|
| [outline-panel](outline-panel/) | The panel with the whole board as a list: the legend at the top, the filter bar under it, then one row for each bucket, and at the bottom the Archive and Trash rails |
| [legend](legend/) | The strip at the top of the Outline panel |
| [filter-bar](filter-bar/) | The search box, the options button and the lines under it |
| [search-options](search-options/) | The small panel behind the gear button in the filter bar |
| [select-matches](select-matches/) | The button in the filter bar that turns the matches of a query into a selection |
| [tag-picker](tag-picker/) | The list where the user ticks tags for the chosen buckets, finds a tag and makes a new one |
| [tag-delete-dialogs](tag-delete-dialogs/) | The questions the product asks before it deletes a tag that is in use, or that has tags under it |
| [trash-and-archive-panels](trash-and-archive-panels/) | Two panels that show what was removed (Trash) and what was put away to keep (Archive) |
| [outline-drop-indicator](outline-drop-indicator/) | What the Outline panel shows while the user drags buckets in the list |

### 9.4 Panels and layout

| Folder | What it is |
|---|---|
| [panel-layout](panel-layout/) | How the screen is split into panels: the default arrangement, a second canvas, the one-panel tab mode for narrow windows, panels folded to rails, and a panel this version does not have |
| [panel-interactions](panel-interactions/) | How a panel looks while the user focuses it, resizes it, drags it or zooms it |
| [panel-picker](panel-picker/) | The small menu that opens in an empty or chosen spot and lists the panels the user can open there |
| [layouts-menu](layouts-menu/) | The menu of named layouts, with save, reset and the per-board checkbox |
| [layout-undo-toast](layout-undo-toast/) | The short message that offers *Undo* after a layout change |

### 9.5 Dialogs

| Folder | What it is |
|---|---|
| [open-file-dialog](open-file-dialog/) | The dialog that asks how to bring a file's buckets into the board |
| [destructive-dialogs](destructive-dialogs/) | The three levels of confirmation, from no dialog to a dialog that warns that nothing can undo the action |
| [sort-menu](sort-menu/) | The menu that sorts the children of a bucket |
| [restore-from-trash](restore-from-trash/) | How the user gets a bucket back from Trash, and gets its former children back |

### 9.6 Persistence

| Folder | What it is |
|---|---|
| [checkpoints-panel](checkpoints-panel/) | The panel that lists the named snapshots of one board |
| [restore-dialog](restore-dialog/) | The question the user answers before a checkpoint is restored |
| [restore-notices](restore-notices/) | Two short messages that say what a restore did |
| [autosave-failed-bar](autosave-failed-bar/) | The warning that the browser could not save the board |
| [free-up-space-dialog](free-up-space-dialog/) | The list of what the user can free when storage is full |
| [version-mismatch-dialog](version-mismatch-dialog/) | A box that appears when a stored board was saved by another version of the app |
| [unreadable-board-dialog](unreadable-board-dialog/) | A box that appears when the stored board cannot be read |

### 9.7 Saving and sharing

| Folder | What it is |
|---|---|
| [save-and-share-panel](save-and-share-panel/) | The one panel with every way to save or send a board, with the trade-off next to each |
| [share-view-arrival-bar](share-view-arrival-bar/) | The bar that tells the user a link arrived with a view that is not the default |
| [file-drop-overlay](file-drop-overlay/) | The cover shown over the page while the user drags a file over it |

### 9.8 Boards

| Folder | What it is |
|---|---|
| [link-unreadable-bar](link-unreadable-bar/) | The bar shown when a share link cannot be decoded |
| [board-switcher](board-switcher/) | The control in the toolbar that shows the current board and lists all boards |
| [delete-board-dialog](delete-board-dialog/) | The question before a whole board is deleted |
| [same-board-dialog](same-board-dialog/) | The question when an incoming board has the same identity as one the user already has |

### 9.9 References

| Folder | What it is |
|---|---|
| [reference-picker](reference-picker/) | The list that opens when the user types two square brackets in a body |
| [reference-chips](reference-chips/) | How `[[a68abe]]` shows while the user reads a body |
| [references-panel](references-panel/) | A tree of what one bucket links to and what links to it |

### 9.10 System feedback

| Folder | What it is |
|---|---|
| [system-feedback](system-feedback/) | The seven ways the product tells the user something, and the rule for which to use |

### 9.11 Keyboard

| Folder | What it is |
|---|---|
| [keyboard-overlay](keyboard-overlay/) | The list of keys, opened with `?` |
| [keyboard-rebind-panel](keyboard-rebind-panel/) | The panel where the user records their own keys |

### 10 Merging and live sessions

| Folder | What it is |
|---|---|
| [merge-notice](merge-notice/) | The notice that says a merge replaced something of the user's own |
| [popped-out-window-bar](popped-out-window-bar/) | The strip in a popped-out panel window that shows if it is connected to the window that holds the board |
| [live-session-notices](live-session-notices/) | The short messages in a live session that tell the user that something changed under them |
| [live-session-diagram](live-session-diagram/) | How browsers in a live session connect through the relay |
| [presence](presence/) | How the user sees where the other people in a live session are |

### Remove and unwrap

| Folder | What it is |
|---|---|
| [remove-versus-unwrap](remove-versus-unwrap/) | What Trash and Unwrap each do to a bucket and its children |

The pictures are the source of truth for how each part looks. The document has no text drawings of screens.
