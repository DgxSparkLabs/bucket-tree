# Remove a snapshot

Object: checkpoint. Back to the [checkpoint actions](README.md).

## What it does

The user deletes one saved snapshot.

## Human way

Verdict: yes.

- The `✕` on a row of the Checkpoints panel. [panel-checkpoints](../../ui-mocks/persistence/panel-checkpoints/), [PRD §9.6 Checkpoints](../../PRD.md#checkpoints).

## Program way

Verdict: no.

None yet — gap. No member of §11 reaches the result. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.6 Checkpoints](../../PRD.md#checkpoints): the space-free-up dialog also lists checkpoints.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- Checkpoints are local to this browser.

## Open points

- Whether removal asks first is not stated.
