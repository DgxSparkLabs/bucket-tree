# Text

The title and the body of a bucket, and how much of the body a card shows (its text state).

Its definition is in [PRD](../../PRD.md#91--the-card). Its screens are in the [UI mocks](../../ui-mocks/cards/README.md). Back to the [action list](../README.md).

This folder holds 6 actions on the text.

| Action | What it does | Human way | Program way | File |
|---|---|---|---|---|
| Cycle the text state of a card | The user chooses how much of a card body shows: none, three lines or full. | yes | yes | [text-cycle-state.md](text-cycle-state.md) |
| Edit a bucket body | The user changes the body text of a bucket. | yes | yes | [text-edit-body.md](text-edit-body.md) |
| Edit a bucket title | The user changes the title of a bucket. | yes | yes | [text-edit-title.md](text-edit-title.md) |
| Set the text state of every card | The user sets one text state on every card of the board in one step. | yes | partly (via `update`, once per item) | [text-set-all-cards.md](text-set-all-cards.md) |
| Set the text state of the selected cards | The user sets one text state on the selected cards only. | yes | partly (via `update`, once per item) | [text-set-of-selection.md](text-set-of-selection.md) |
| Show more or less of one card body | The user expands or folds one card body with a link under the text. | yes | yes | [text-show-more-or-less.md](text-show-more-or-less.md) |
