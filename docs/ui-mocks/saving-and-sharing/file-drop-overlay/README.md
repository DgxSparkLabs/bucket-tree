# File drop overlay

The cover shown over the page while the user drags a file over it.

## When it shows

While a file is dragged over the page. One loader serves three routes: the picker, a drop anywhere and pasted JSON.

## Situations

### Add to this board

![Add to this board](add-to-this-board.svg)

A dashed blue frame with the file name, *Add its buckets to this board* and *hold ⇧ Shift to open as a new board*.

### Shift held

![Shift held](shift-held.svg)

The overlay swaps live: *Open as a new board*, and it names the other way. The overlay always names both.

### Not JSON

![Not JSON](not-json.svg)

The overlay turns neutral grey and refuses the drop: *Only .json files can be opened*. It names the file. There is no error dialog.

### Several files

![Several files](several-files.svg)

*One file at a time.* A drop while a modal is open is refused and the modal keeps focus. draft: not fixed by the document. The look of this picture follows the not-JSON picture.

## Rules in the document

- PRD section 9.7, *Opening a file*.
- Replacing the current board is never reachable by drag. It stays an explicit action with its own confirmation.

## Still to be decided

- The wording for a refused drop in a modal.
