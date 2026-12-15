# Open a root rail in place

Object: root. Back to the [root actions](README.md).

## What it does

The user opens the Archive or Trash rail at the foot of the Outline to see what it holds.

## Human way

Verdict: yes.

- Click the rail. It opens in place and lists what it holds. The panel for the root opens beside it and the rail stays. [diagram-root-rails-and-panels](../../ui-mocks/screen-structure/diagram-root-rails-and-panels/), [PRD §9.0 Roots appear twice](../../PRD.md#roots-appear-twice-and-that-is-the-design).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.0 Roots appear twice](../../PRD.md#roots-appear-twice-and-that-is-the-design): a rail is a doorway and a panel is the room. The rails are always there, even at zero.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Not undoable: it is view state.

## Open points

- The look of an expanded rail is a draft: the PRD says only that it expands in place (mock README).
