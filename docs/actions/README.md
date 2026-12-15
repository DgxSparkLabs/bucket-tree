# Actions

This folder lists every action a person or a program can do in Bucket Tree. It works like the [UI mocks](../ui-mocks/README.md): one file per action.

Each file says what the action does and how a person does it. The person's way links to the UI mocks. Each file also says how an agent or a program does it. The program's way links to the API in [PRD §11](../PRD.md#11--the-api). Each file keeps the PRD rules that define the action.

Pull from this folder when you need every possible action. A missing way shows as *None yet — gap*. The gaps are in [GAPS](GAPS.md).

There are 156 action files, in 16 groups. Each group has its own folder and its own index.

## Naming

Every action file starts with the thing it acts on, then the verb, then any detail: `bucket-add-child`, `palette-switch`, `trash-empty`. The things are full words: bucket, text, tag, meaning, palette, colour, reference, board, panel, layout, view, selection, trash, archive, checkpoint, file, link, session, undo, notice, key. No short forms. Sorting by name then groups the actions on one thing together.

## One rule for the two ways

One action is one file. When an action has several surfaces (the canvas and the Outline, for example), the surfaces are listed as human ways inside that one file.

Every file opens each way with a line `Verdict: ...`. The README columns repeat that line (a script reads one value per way).

- **Human way: yes** means the PRD or a mock README names a gesture, key or control for it. **partly: control not named** means the PRD names the surface (a modal, a notice) and neither it nor a mock names the control that does the act. **no** means none is named.
- **Program way: yes** means one member of [PRD §11](../PRD.md#11--the-api), or a short fixed combination named in the file, does the whole action.
- **Program way: partly (via X)** means X reaches the result or part of it, but §11 has no verb for the action, or lists the member and leaves it undefined. The file says what is missing.
- **Program way: no** means no member of §11 reaches the result. A program has no way at all.

Names that look alike: *layout* in `setLayout` and `toggleLayout` means how the children of one bucket sit (row or column). *Named layout* in the Layout group means the arrangement of panels.

The answer to *Several people and undo* is not filled yet. Each file carries a fixed line for the multiplayer and undo review to fill. Where the undo rule differs by kind of act (field edit, move, make), the file says which.

Where two files route to one member (for example `state-load-saved` and `board-replace-with-file` both use `setState`, and `board-wipe` and `root-clear` both use `clear`), they stay two files because the dialog or modal that starts them is different. The question of whether the two are one act is in GAPS (c).
## The groups

- [Buckets](buckets/README.md): 5 actions.
- [Text](text/README.md): 6 actions.
- [Moving](moving/README.md): 8 actions.
- [Trash and archive](trash-and-archive/README.md): 8 actions.
- [Tags](tags/README.md): 8 actions.
- [Meanings and palettes](meanings-and-palettes/README.md): 14 actions.
- [References](references/README.md): 5 actions.
- [View](view/README.md): 25 actions.
- [Layout](layout/README.md): 22 actions.
- [Boards](boards/README.md): 6 actions.
- [Saving and sharing](saving-and-sharing/README.md): 14 actions.
- [Live session](live-session/README.md): 6 actions.
- [History and undo](history-and-undo/README.md): 7 actions.
- [Notices](notices/README.md): 6 actions.
- [Errors and recovery](errors-and-recovery/README.md): 7 actions.
- [Reading and watching](reading-and-watching/README.md): 9 actions.
