# Same board dialog

The question when an incoming board has the same identity as one the user already has.

## When it shows

When a file is opened, or a share link is pasted, for a board already in the index. A link for a board the user does not have opens without asking.

## Situations

### File

![File](file-opened.svg)

*You already have this board.* It shows the user's copy and the file's copy. Three choices: *Merge into the board you have* (default), *Open as a separate board (a new identity)*, *Replace the board you have*.

### Link

![Link](link-opened.svg)

*This link is a copy of "Q3 Rules".* The same three choices, and the line *Nothing is written until you choose.* Replace is never the default.

### Replace chosen

![Replace chosen](replace-chosen.svg)

When *Replace* is selected the dialog names how many buckets move to Trash: *6 buckets will move to Trash.*

## Rules in the document

- PRD section 9.8, *Boards* and *Booting with a share link*.
- Replace is offered on a link and on the file dialog, but not on a drop. It is one undo step and deletes nothing.
- The fragment is cleared from the address once the question is answered.

## Still to be decided

- The buttons of the dialog. The document draws only the choices.
