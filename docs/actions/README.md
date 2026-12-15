# Actions

This folder lists every action a person or a program can do in Bucket Tree. It works like the [UI mocks](../ui-mocks/README.md): one file per action.

Each file says what the action does and how a person does it. The person's way links to the UI mocks. Each file also says how an agent or a program does it. The program's way links to the API in [PRD §11](../PRD.md#11--the-api). Each file keeps the PRD rules that define the action.

Pull from this folder when you need every possible action. A missing way shows as *None yet — gap*. The gaps are in [GAPS](GAPS.md).

There are 156 action files, in 18 folders. Each folder holds the actions on one object and has its own index. Objects with many actions split into intent folders.

## Naming

The folders are the objects the actions act on. Every action file starts with its object, then the verb, then any detail: `bucket-add-child`, `meaning-switch-palette`, `root-empty-trash`. The objects are full words, listed below. Sorting by name groups the actions on one thing together. Inside a big object, intent folders (create, move, remove and restore) group the files; the file name still starts with the object.

## One rule for the two ways

One action is one file. When an action has several surfaces (the canvas and the Outline, for example), the surfaces are listed as human ways inside that one file.

Every file opens each way with a line `Verdict: ...`. The README columns repeat that line (a script reads one value per way).

- **Human way: yes** means the PRD or a mock README names a gesture, key or control for it. **partly: control not named** means the PRD names the surface (a modal, a notice) and neither it nor a mock names the control that does the act. **no** means none is named.
- **Program way: yes** means one member of [PRD §11](../PRD.md#11--the-api), or a short fixed combination named in the file, does the whole action.
- **Program way: partly (via X)** means X reaches the result or part of it, but §11 has no verb for the action, or lists the member and leaves it undefined. The file says what is missing.
- **Program way: no** means no member of §11 reaches the result. A program has no way at all.

Names that look alike: *layout* in `setLayout` and `toggleLayout` means how the children of one bucket sit (row or column). *Named layout* in the Layout folder means the arrangement of panels.

The answer to *Several people and undo* is not filled yet. Each file carries a fixed line for the multiplayer and undo review to fill. Where the undo rule differs by kind of act (field edit, move, make), the file says which.

Where two files route to one member (for example `state-load-saved` and `board-replace-with-file` both use `setState`, and `board-wipe` and `root-clear` both use `clear`), they stay two files because the dialog or modal that starts them is different. The question of whether the two are one act is in GAPS (c).
## The objects

- [Board](board/README.md): One document, with its Trash and Archive. 22 actions.
- [Bucket](bucket/README.md): The unit of content. 22 actions.
- [Selection](selection/README.md): The buckets you picked. 6 actions.
- [Text](text/README.md): Title, body and text state. 6 actions.
- [Tag](tag/README.md): Labels from the tag library. 8 actions.
- [Meaning](meaning/README.md): Meanings, palettes, colours and tries. 14 actions.
- [Reference](reference/README.md): Chips that point to a bucket. 5 actions.
- [Panel](panel/README.md): Dockable surfaces. 12 actions.
- [Layout](layout/README.md): The arrangement of panels. 5 actions.
- [Key](key/README.md): Key bindings. 4 actions.
- [View](view/README.md): Zoom, pan, focus and density. 8 actions.
- [Filter](filter/README.md): Search and filter of the board. 9 actions.
- [Root](root/README.md): Main root, Trash and Archive. 6 actions.
- [Checkpoint](checkpoint/README.md): Snapshots of the board. 4 actions.
- [File](file/README.md): Files and share links. 11 actions.
- [Session](session/README.md): Live co-editing. 5 actions.
- [Change](change/README.md): Undo and redo. 2 actions.
- [Notice](notice/README.md): Messages and popups on the board. 7 actions.
