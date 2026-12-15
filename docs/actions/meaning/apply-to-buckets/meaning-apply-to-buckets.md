# Give buckets a meaning (colour)

Object: meaning, intent: apply to buckets. Back to the [apply to buckets actions](README.md).

## What it does

The user sets the colour meaning of the selected buckets.

## Human way

Verdict: yes.

- Click the colour chip in the card header, or card menu `Colour 6…`. Pick a meaning. Keys 1 to 9 apply the first nine meanings. [chip-colour](../../../ui-mocks/colours/chip-colour/), [menu-colour](../../../ui-mocks/colours/menu-colour/), [menu-colour-multi-selection](../../../ui-mocks/colours/menu-colour-multi-selection/), [PRD §9.1 The colour picker](../../../PRD.md#the-colour-picker).

## Program way

Verdict: partly (via `update`, once per item).

- `update(id, {render: {color: '<meaning id>'}})` once per id. §11 has no call for a whole selection in one step. [PRD §8.6 The field schema](../../../PRD.md#86--the-field-schema).

## Rules

- [PRD §9.1 The colour picker](../../../PRD.md#the-colour-picker): the popover shows the meanings of the board in the colours of the shown palette.
- [PRD §9.1 The colour picker](../../../PRD.md#the-colour-picker): a bucket carries exactly one colour. `None` removes it.
- [PRD §8.1 Shape](../../../PRD.md#81--shape): `render.color` is a meaning id, never a hex.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: every action on the Board meanings screen is one undo step ([PRD §9.5 Board meanings](../../../PRD.md#board-meanings)).
- [PRD §9.1 The colour picker](../../../PRD.md#the-colour-picker): every colour action is one undo step.
- Meanings, palettes and tries are shared state in a live session ([PRD §9.5 Board meanings](../../../PRD.md#board-meanings)). Meanings and palettes belong to the board ([PRD §9.6 Persistence](../../../PRD.md#96--persistence)).

## Open points

None found in the PRD.
