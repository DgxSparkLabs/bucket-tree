# Actions

This folder lists every action a person or a program can do in Bucket Tree. It works like the [UI mocks](../ui-mocks/README.md): one file per action.

Each file says what the action does and how a person does it. The person's way links to the UI mocks. Each file also says how an agent or a program does it. The program's way links to the API in [PRD §11](../PRD.md#11--the-api). Each file keeps the PRD rules that define the action.

Pull from this folder when you need every possible action. A missing way shows as *None yet — gap*. The gaps are in [GAPS](GAPS.md).

There are 156 action files, in 16 groups.

## One rule for the two ways

One action is one file. When an action has several surfaces (the canvas and the Outline, for example), the surfaces are listed as human ways inside that one file.

Every file opens each way with a line `Verdict: ...`. The README columns repeat that line (a script reads one value per way).

- **Human way: yes** means the PRD or a mock README names a gesture, key or control for it. **partly: control not named** means the PRD names the surface (a modal, a notice) and neither it nor a mock names the control that does the act. **no** means none is named.
- **Program way: yes** means one member of [PRD §11](../PRD.md#11--the-api), or a short fixed combination named in the file, does the whole action.
- **Program way: partly (via X)** means X reaches the result or part of it, but §11 has no verb for the action, or lists the member and leaves it undefined. The file says what is missing.
- **Program way: no** means no member of §11 reaches the result. A program has no way at all.

Names that look alike: *layout* in `setLayout` and `toggleLayout` means how the children of one bucket sit (row or column). *Named layout* in the Layout group means the arrangement of panels.

The answer to *Several people and undo* is not filled yet. Each file carries a fixed line for the multiplayer and undo review to fill. Where the undo rule differs by kind of act (field edit, move, make), the file says which.

Where two files route to one member (for example `load-saved-state` and `replace-board-with-file` both use `setState`, and `wipe-board` and `clear-root` both use `clear`), they stay two files because the dialog or modal that starts them is different. The question of whether the two are one act is in GAPS (c).

## Buckets

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Add a child bucket | The user makes a new bucket inside a chosen bucket. | yes | yes | [add-child-bucket.md](add-child-bucket.md) |
| Add a sibling bucket | The user makes a new bucket next to the selected one and starts typing in it. | yes | yes | [add-sibling-bucket.md](add-sibling-bucket.md) |
| Duplicate buckets | The user makes a copy of the selected buckets next to the originals. | yes | yes | [duplicate-bucket.md](duplicate-bucket.md) |
| Set how children are laid out (row or column) | The user chooses whether the children of a bucket sit in a row or in a column. | yes | partly (via `setLayout`, `getLayout`, `toggleLayout`) | [toggle-child-flow.md](toggle-child-flow.md) |
| Clear one render field, or all of them | A program clears one display field of a bucket, or the whole display object. | no | yes | [clear-render-field.md](clear-render-field.md) |

## Text

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Edit a bucket title | The user changes the title of a bucket. | yes | yes | [edit-title.md](edit-title.md) |
| Edit a bucket body | The user changes the body text of a bucket. | yes | yes | [edit-body.md](edit-body.md) |
| Cycle the text state of a card | The user chooses how much of a card body shows: none, three lines or full. | yes | yes | [cycle-text-state.md](cycle-text-state.md) |
| Show more or less of one card body | The user expands or folds one card body with a link under the text. | yes | yes | [show-more-or-less.md](show-more-or-less.md) |
| Set the text state of every card | The user sets one text state on every card of the board in one step. | yes | partly (via `update`, once per item) | [set-all-cards-text.md](set-all-cards-text.md) |
| Set the text state of the selected cards | The user sets one text state on the selected cards only. | yes | partly (via `update`, once per item) | [set-text-of-selection.md](set-text-of-selection.md) |

## Moving

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Move a bucket | The user moves a bucket to a new parent, or to a new place among its siblings. | yes | yes | [move-bucket.md](move-bucket.md) |
| Move several buckets at once | The user moves a whole selection to one place in a single drop. | yes | partly (via `move` on each id) | [move-many-buckets.md](move-many-buckets.md) |
| Sort the children of a bucket | The user sorts the children of one bucket by a key. | yes | yes | [sort-children.md](sort-children.md) |
| Cut a bucket | The user cuts a bucket so a later paste moves it. | no | yes | [cut-bucket.md](cut-bucket.md) |
| Copy a bucket | The user copies a bucket so a later paste makes a duplicate. | yes | yes | [copy-bucket.md](copy-bucket.md) |
| Paste a bucket | The user pastes the clipboard as a move or as a duplicate, depending on what was done before. | yes | yes | [paste-bucket.md](paste-bucket.md) |
| Cancel a drag | The user stops a drag in flight. | yes | no | [cancel-drag.md](cancel-drag.md) |
| Move the selection to a chosen bucket from a button | The user moves every selected bucket into one bucket with the bulk button, without dragging. | yes | partly (via `move`, once per item) | [move-selection-to-bucket.md](move-selection-to-bucket.md) |

## Trash and archive

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Move buckets to Trash | The user removes buckets from the board. | yes | yes | [move-to-trash.md](move-to-trash.md) |
| Unwrap a bucket | The user removes one level of grouping. | yes | yes | [unwrap-bucket.md](unwrap-bucket.md) |
| Archive buckets | The user puts finished buckets away to keep them. | yes | yes | [archive-bucket.md](archive-bucket.md) |
| Restore buckets from Trash | The user brings a bucket back from Trash to where it came from. | yes | yes | [restore-from-trash.md](restore-from-trash.md) |
| Restore buckets from Archive | The user brings an archived bucket back to the board. | yes | yes | [restore-from-archive.md](restore-from-archive.md) |
| Bring back the children of an unwrapped bucket | The user puts the children of a restored bucket back inside it. | yes | partly (via `move` on each child) | [bring-back-unwrapped-children.md](bring-back-unwrapped-children.md) |
| Empty Trash | The user deletes everything in Trash for good. | yes | yes | [empty-trash.md](empty-trash.md) |
| Clear a root | A program moves every child of one root to Trash. | no | yes | [clear-root.md](clear-root.md) |

## Tags

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Add a tag to buckets | The user puts a tag on the selected buckets. | yes | no | [add-tag-to-buckets.md](add-tag-to-buckets.md) |
| Remove a tag from buckets | The user takes a tag off the selected buckets. | yes | no | [remove-tag-from-buckets.md](remove-tag-from-buckets.md) |
| Create a tag | The user makes a new tag, optionally under another tag. | yes | no | [create-tag.md](create-tag.md) |
| Rename a tag | The user changes the name of a tag. | no | no | [rename-tag.md](rename-tag.md) |
| Move a tag under another tag | The user changes the parent of a tag. | no | no | [reparent-tag.md](reparent-tag.md) |
| Set the colour of a tag chip | The user gives a tag a small colour so a long list is easy to scan. | no | no | [set-tag-colour.md](set-tag-colour.md) |
| Delete a tag | The user removes a tag. | yes | no | [delete-tag.md](delete-tag.md) |
| Repair a tag the library does not have | The user fixes a bucket whose tag id has no definition. | yes | no | [repair-unknown-tag.md](repair-unknown-tag.md) |

## Meanings and palettes

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| See the list of meanings | The user sees every meaning of the board with its icon and its colour in the shown palette. | yes | yes | [list-meanings.md](list-meanings.md) |
| Add a meaning | The user adds a new meaning with a name, an icon and a colour. | yes | yes | [add-meaning.md](add-meaning.md) |
| Rename a meaning | The user changes the name of a meaning. | yes | yes | [rename-meaning.md](rename-meaning.md) |
| Remove a meaning | The user deletes a meaning. | yes | yes | [remove-meaning.md](remove-meaning.md) |
| Reorder the meanings | The user changes the order of the meanings. | yes | yes | [reorder-meanings.md](reorder-meanings.md) |
| Set the colour of a meaning in a palette | The user changes the colour a meaning has in the shown palette. | yes | yes | [set-meaning-colour-in-palette.md](set-meaning-colour-in-palette.md) |
| Switch the board palette | The user chooses which colour theme the board shows. | yes | yes | [switch-palette.md](switch-palette.md) |
| Make a new palette | The user makes a new colour theme, with colours copied from another palette or empty. | yes | no | [new-palette.md](new-palette.md) |
| Delete a palette | The user removes a palette. | no | no | [delete-palette.md](delete-palette.md) |
| Give buckets a meaning (colour) | The user sets the colour meaning of the selected buckets. | yes | partly (via `update`, once per item) | [apply-meaning-to-buckets.md](apply-meaning-to-buckets.md) |
| Clear the colour of buckets | The user removes the colour from the selected buckets. | yes | yes | [clear-colour.md](clear-colour.md) |
| Try a custom colour on a bucket | The user picks any colour for a bucket. | yes | no | [try-custom-colour.md](try-custom-colour.md) |
| Name the tries | The user gives names to colours that were tried, so they become real meanings. | yes | no | [name-the-tries.md](name-the-tries.md) |
| Merge look-alike colours | The user joins tries or meanings that look alike into one meaning. | yes | no | [merge-look-alike-colours.md](merge-look-alike-colours.md) |

## References

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Insert a reference to another bucket | The user writes a link to another bucket inside a body. | yes | yes | [insert-reference.md](insert-reference.md) |
| Follow a reference chip | The user acts on a reference chip shown in a body. | yes | partly (via `get`, `path`, `find`) | [follow-reference-chip.md](follow-reference-chip.md) |
| Repair an unknown or ambiguous reference | The user fixes a chip whose target is missing or matches two buckets. | yes | no | [repair-unknown-reference.md](repair-unknown-reference.md) |
| Show what a bucket links to | The user sees a tree of the references to and from one bucket. | yes | no | [show-references-tree.md](show-references-tree.md) |
| Select every bucket in a references tree | The user turns the shown references into a selection to move or act on together. | yes | partly (via `select`) | [select-all-references.md](select-all-references.md) |

## View

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Select buckets | The user selects one bucket, adds to the selection, or selects a range. | yes | yes | [select-bucket.md](select-bucket.md) |
| Extend the selection with the keyboard | The user grows the selection one bucket at a time without the mouse. | yes | partly (via `select`) | [extend-selection.md](extend-selection.md) |
| Walk through the tree with the arrow keys | The user walks through the tree with the keyboard. | yes | partly (via `select`, `parent`, `children`) | [navigate-with-arrows.md](navigate-with-arrows.md) |
| Clear the selection | The user deselects everything. | yes | partly (via `select`) | [clear-selection.md](clear-selection.md) |
| Collapse or expand a bucket | The user folds or unfolds the children of a bucket in this view. | yes | yes | [collapse-or-expand-bucket.md](collapse-or-expand-bucket.md) |
| Collapse or expand everything | The user folds or unfolds every bucket at once. | no | yes | [collapse-or-expand-all.md](collapse-or-expand-all.md) |
| Set the density of the canvas | The user chooses how much every card shows, as a ceiling over the cards. | yes | no | [set-density.md](set-density.md) |
| Filter by text | The user types a query. | yes | partly (via `find`) | [filter-by-text.md](filter-by-text.md) |
| Filter by colour | The user shows only buckets with chosen meanings. | yes | no | [filter-by-colour.md](filter-by-colour.md) |
| Filter by tag | The user shows only buckets with chosen tags. | yes | no | [filter-by-tag.md](filter-by-tag.md) |
| Include child tags in the filter | The user chooses whether a ticked tag also matches the tags below it. | yes | no | [include-child-tags.md](include-child-tags.md) |
| Search Archive and Trash | The user adds Archive or Trash to the places the filter looks in. | yes | no | [search-archive-and-trash.md](search-archive-and-trash.md) |
| Hide buckets that do not match | The user hides non-matching buckets instead of dimming them. | yes | no | [hide-non-matching.md](hide-non-matching.md) |
| Clear the filter | The user removes the query, or one kind of criterion. | yes | no | [clear-filter.md](clear-filter.md) |
| Select the filter matches | The user turns the matches of a query into a selection, then works with the set. | yes | partly (via `find`, `select`) | [select-filter-matches.md](select-filter-matches.md) |
| Zoom the canvas | The user zooms in or out on a canvas. | yes | yes | [zoom-canvas.md](zoom-canvas.md) |
| Pan the canvas | The user moves the view across the canvas. | yes | yes | [pan-canvas.md](pan-canvas.md) |
| Reset the view | The user returns the canvas to zoom 1 at its starting position. | yes | yes | [reset-view.md](reset-view.md) |
| Fit the whole board in view | The user zooms and pans so the whole board is visible. | yes | yes | [fit-view.md](fit-view.md) |
| Centre the view on a bucket | The user brings a bucket to the middle of the canvas. | yes | partly (via `focusNode`) | [centre-on-selection.md](centre-on-selection.md) |
| Focus a canvas on one bucket | The user makes one canvas panel show only one bucket and its subtree. | yes | no | [focus-canvas-on-bucket.md](focus-canvas-on-bucket.md) |
| Go back to the whole board | The user ends the focus of a canvas panel. | yes | no | [leave-canvas-focus.md](leave-canvas-focus.md) |
| Close a modal or a popover | The user closes the top layer: a modal, then a popover or picker. | yes | no | [close-modal-or-popover.md](close-modal-or-popover.md) |
| Open a root rail in place | The user opens the Archive or Trash rail at the foot of the Outline to see what it holds. | yes | no | [expand-root-rail.md](expand-root-rail.md) |
| Set how and where the search looks | The user chooses where the search looks, how it matches, and in which fields. | yes | partly (via `find`) | [set-search-options.md](set-search-options.md) |

## Layout

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Resize a panel | The user changes the size of a panel by dragging its divider. | yes | no | [resize-panel.md](resize-panel.md) |
| Hide or show a panel | The user closes a panel or brings a closed one back. | yes | no | [hide-or-show-panel.md](hide-or-show-panel.md) |
| Split a panel | The user splits a cell so two panels sit side by side. | yes | no | [split-panel.md](split-panel.md) |
| Put panels in tabs | The user stacks two panels as tabs in one cell. | yes | no | [tab-panels.md](tab-panels.md) |
| Zoom one panel to fill the space | The user enlarges one panel and returns later. | yes | no | [zoom-panel.md](zoom-panel.md) |
| Open a panel in a new window | The user moves a panel into its own window. | yes | no | [pop-out-panel.md](pop-out-panel.md) |
| Save the current layout under a name | The user keeps the arrangement of panels as a named layout. | yes | no | [save-named-layout.md](save-named-layout.md) |
| Apply a named layout | The user switches to a saved arrangement of panels. | yes | no | [apply-named-layout.md](apply-named-layout.md) |
| Reset the layout | The user returns the panels to the default arrangement. | yes | no | [reset-layout.md](reset-layout.md) |
| Remember a layout for one board | The user keeps a separate layout for one board. | yes | no | [remember-layout-for-board.md](remember-layout-for-board.md) |
| Undo a layout change | The user takes back a split, close, resize or move of panels. | yes | no | [undo-layout-change.md](undo-layout-change.md) |
| Rebind a key | The user gives an action a new key chord. | yes | no | [rebind-key.md](rebind-key.md) |
| Reset all key bindings | The user returns every key to its default. | yes | no | [reset-key-bindings.md](reset-key-bindings.md) |
| Show the keys that work here | The user lists the keys for the focused panel. | yes | no | [show-keyboard-overlay.md](show-keyboard-overlay.md) |
| Choose another panel when a leaf names one this build lacks | The user picks a panel for a spot whose saved panel does not exist in this build. | yes | no | [choose-another-panel.md](choose-another-panel.md) |
| Dock a popped-out panel back | The user brings a popped-out panel back into the main window. | yes | no | [dock-panel-back.md](dock-panel-back.md) |
| Move focus to the next or previous panel | The user moves keyboard focus between panels. | yes | no | [focus-next-panel.md](focus-next-panel.md) |
| Follow the selection from a popped-out window | The user chooses whether selecting a bucket in a popped-out panel moves the canvas of the main window to it. | yes | no | [follow-selection-in-window.md](follow-selection-in-window.md) |
| Take ownership of the board in a popped-out window | The user makes a popped-out window the one that writes, after the main window closed. | yes | no | [take-board-ownership.md](take-board-ownership.md) |
| Open a panel from the panel picker | The user opens a panel in an empty spot, moves an open panel there, or adds a second canvas or Outline. | yes | no | [open-a-panel-from-the-picker.md](open-a-panel-from-the-picker.md) |
| Open the key assignment panel | The user opens the panel where keys are recorded. | yes | no | [open-key-assignment-panel.md](open-key-assignment-panel.md) |
| Resolve a key conflict | The user decides what happens when a new chord is already in use, or the browser keeps it. | yes | no | [resolve-key-conflict.md](resolve-key-conflict.md) |

## Boards

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Switch to another board | The user opens another board from the list. | yes | yes | [switch-board.md](switch-board.md) |
| Create a new board | The user starts a new empty board. | yes | yes | [create-board.md](create-board.md) |
| Rename a board | The user changes the title of a board. | yes | yes | [rename-board.md](rename-board.md) |
| Duplicate a board | The user copies a whole board, with its Trash and Archive, as a new board. | no | no | [duplicate-board.md](duplicate-board.md) |
| Delete a board | The user removes a whole board for good. | yes | yes | [delete-board.md](delete-board.md) |
| Search the board list | The user finds a board by name. | yes | partly (via `boards`) | [search-boards.md](search-boards.md) |

## Saving and sharing

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Download the board as a file | The user saves the board as a JSON file. | yes | yes | [download-file.md](download-file.md) |
| Commit the board to a repo | The user sends the board to a GitHub repo, as plain or compressed text. | yes | no | [commit-to-repo.md](commit-to-repo.md) |
| Copy a share link | The user copies a link that carries the whole board and, if chosen, a view. | yes | no | [copy-share-link.md](copy-share-link.md) |
| Choose what a link or file carries | The user ticks which parts of the board and the view go with a file or a link. | yes | no | [choose-what-travels.md](choose-what-travels.md) |
| Open a share link | The user opens a link someone sent. | yes | partly (via `importJSON`, `mergeJSON`) | [open-share-link.md](open-share-link.md) |
| Drop the view that arrived with a link | The user returns to their own view after opening a shared one. | yes | no | [show-everything-after-shared-view.md](show-everything-after-shared-view.md) |
| Add a file to the board as new buckets | The user brings the buckets of a file into the board as copies. | yes | yes | [add-file-to-board.md](add-file-to-board.md) |
| Merge a file into the board | The user updates matching buckets from a file and adds the new ones. | yes | yes | [merge-file-into-board.md](merge-file-into-board.md) |
| Open a file as a separate board | The user opens a file as its own board with a new identity. | yes | yes | [open-file-as-new-board.md](open-file-as-new-board.md) |
| Replace the board with a file | The user makes the board equal to the incoming one. | yes | partly (via `setState`) | [replace-board-with-file.md](replace-board-with-file.md) |
| Drop a file on the page | The user drags a .json file onto the page. | yes | yes | [drop-file-on-page.md](drop-file-on-page.md) |
| Export one bucket and its subtree as JSON | The user, or a program, gets the JSON text of one bucket with everything under it. | partly: control not named | yes | [export-subtree-as-json.md](export-subtree-as-json.md) |
| Load a saved state | The user, or a program, replaces the whole state with a state pasted in. | partly: control not named | partly (via `setState`) | [load-saved-state.md](load-saved-state.md) |
| Wipe the board | The user empties the board through the Wipe modal. | partly: control not named | partly (via `clear`) | [wipe-board.md](wipe-board.md) |

## Live session

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Start a live session | The board owner opens a session. | yes | no | [start-live-session.md](start-live-session.md) |
| Join a live session | The user opens the session link and joins. | yes | no | [join-live-session.md](join-live-session.md) |
| Leave a live session | The user stops taking part. | partly: control not named | no | [leave-live-session.md](leave-live-session.md) |
| Set the name shown in a session | The user types the name others see beside their cursor. | no | no | [set-presence-name.md](set-presence-name.md) |
| Move a bucket back after a conflict | The user undoes the loss of their own move when another person moved the same bucket just after. | yes | partly (via `move`) | [move-it-back.md](move-it-back.md) |
| Try the live-session relay again | The user asks again after the app could not reach the relay. | yes | no | [retry-relay.md](retry-relay.md) |

## History and undo

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Undo | The user takes back their last change to the board. | yes | yes | [undo.md](undo.md) |
| Redo | The user brings back a change they undid. | yes | yes | [redo.md](redo.md) |
| Take a snapshot of the board | The user saves a named copy of the board that survives a refresh. | yes | no | [take-checkpoint.md](take-checkpoint.md) |
| Restore a snapshot | The user returns the board to a saved snapshot. | yes | no | [restore-checkpoint.md](restore-checkpoint.md) |
| Show the buckets a restore moved | The user looks at what a restore sent to Trash. | yes | no | [show-restored-buckets.md](show-restored-buckets.md) |
| Remove a snapshot | The user deletes one saved snapshot. | yes | no | [remove-checkpoint.md](remove-checkpoint.md) |
| Retry after a failed save | The app retries a save that failed because storage is full. | yes | partly (via `saveNow`) | [retry-save.md](retry-save.md) |

## Notices

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Dismiss the merge notice | The user closes the merge notice. | partly: control not named | no | [dismiss-merge-notice.md](dismiss-merge-notice.md) |
| Put my version back after a merge | The user puts back one of their own edits that a merge replaced. | yes | no | [put-my-version-back.md](put-my-version-back.md) |
| Restore a bucket that a co-editor trashed under you | The user brings back a bucket that another person moved to Trash while the user was editing it. | yes | yes | [restore-bucket-trashed-under-editor.md](restore-bucket-trashed-under-editor.md) |
| See what a merge replaced | The user opens the list of the edits of their own that a merge replaced. | yes | no | [see-what-merge-replaced.md](see-what-merge-replaced.md) |
| Show what an undo skipped | The user sees which parts of their undo did not apply because someone else changed them. | yes | no | [show-what-undo-skipped.md](show-what-undo-skipped.md) |
| Undo a palette switch that a co-editor made | The user switches the board back to the palette it had before another person switched it. | yes | partly (via `showPalette`) | [undo-co-editor-palette-switch.md](undo-co-editor-palette-switch.md) |

## Errors and recovery

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Download first, before a big or final act | The user saves a copy of the board before an act that moves many buckets to Trash or deletes for good. | yes | partly (via `toJSON`) | [download-first.md](download-first.md) |
| Handle a board that cannot be read | The user chooses what happens to a stored board that cannot be read. | yes | no | [handle-unreadable-board.md](handle-unreadable-board.md) |
| Handle a board saved by a different version | The user chooses what happens to a stored board that another version of the app saved. | yes | no | [handle-version-mismatch.md](handle-version-mismatch.md) |
| Load the demo board | The user replaces the board with the demo board. | yes | no | [load-demo-board.md](load-demo-board.md) |
| Read the raw text of a link that could not be read | The user sees the raw text of a share link that the app could not decode. | yes | no | [read-raw-text-of-unreadable-link.md](read-raw-text-of-unreadable-link.md) |
| Download a backup from the failed-save bar | The user saves the board as a file while the browser cannot store it. | yes | partly (via `toJSON`) | [download-backup-from-failed-save.md](download-backup-from-failed-save.md) |
| Free up space | The user frees browser storage when the board can no longer be saved. | yes | partly (via `emptyTrash`, `deleteBoard`) | [free-up-space.md](free-up-space.md) |

## Reading and watching

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Read the structure from the page | An agent reads the tree from the page itself, without running code and without pictures. | no | yes | [read-structure-from-page.md](read-structure-from-page.md) |
| Read the tree as indented text | An agent reads the whole tree, or one subtree, as indented text. | no | yes | [read-tree-as-text.md](read-tree-as-text.md) |
| Watch for changes | An agent asks to be told each time the board changes. | no | yes | [watch-for-changes.md](watch-for-changes.md) |
| Ask what a drop would do | An agent asks what a drop at a point on the screen would do, before it does anything. | no | yes | [aim-before-dropping.md](aim-before-dropping.md) |
| Check the board and count its buckets | An agent checks that the board is well formed and counts what is on it. | no | yes | [check-and-count-board.md](check-and-count-board.md) |
| List the roots and find the root of a bucket | An agent lists the roots of the board and asks which root holds a bucket. | no | yes | [list-roots-and-find-root.md](list-roots-and-find-root.md) |
| Read a bucket and its place in the tree | An agent reads one bucket, where it sits, and what is around it. | no | yes | [read-a-bucket.md](read-a-bucket.md) |
| Read the whole board as data | An agent gets the whole board as one object, or as JSON text. | no | yes | [read-board-as-data.md](read-board-as-data.md) |
| Work with ids and the version | An agent makes, reads and decodes ids, and reads the version of the app. | no | yes | [work-with-ids.md](work-with-ids.md) |
