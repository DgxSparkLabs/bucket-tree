# Insert a reference to another bucket

Object: reference. Back to the [reference actions](README.md).

## What it does

The user writes a link to another bucket inside a body.

## Human way

Verdict: yes.

- Type `[[` in a body to open the picker, then pick a bucket. `[[a68abe]]` or `[[a68abe|the example]]`. [picker-reference](../../ui-mocks/references/picker-reference/), [PRD §9.9 References](../../PRD.md#99--references).

## Program way

Verdict: yes.

- `setBody(id, text)` with `[[short-id]]` text. `resolveId(id)` checks a target. [PRD §9.9 References](../../PRD.md#99--references), [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.9 References](../../PRD.md#99--references): references are stored as text and parsed at render time. The body is the source of truth.
- [PRD §9.9 References](../../PRD.md#99--references): a unique prefix resolves, so `[[a68]]` works when unambiguous.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Undoable: it changes what a save writes to the board, so it enters the undo stack ([PRD §9.6 Undo](../../PRD.md#undo--what-enters-it-and-what-happens-at-a-board-switch)). In a live session, undo reverts a field only if it still holds what you wrote ([PRD §10 Undo with several people](../../PRD.md#undo-with-several-people)).

## Open points

None found in the PRD.
