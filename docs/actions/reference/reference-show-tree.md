# Show what a bucket links to

Object: reference. Back to the [reference actions](README.md).

## What it does

The user sees a tree of the references to and from one bucket.

## Human way

Verdict: yes.

- References panel: a focus box, `centre on card`, `show` (outgoing, incoming, both), `depth`, `filter`. [panel-references](../../ui-mocks/references/panel-references/), [PRD §9.9 References](../../PRD.md#99--references).
- A branch cut off by the depth limit ends in a row "… N more (depth limit)" with an *expand* control. Expand shows that branch one level deeper. [panel-references](../../ui-mocks/references/panel-references/).

## Program way

Verdict: no.

- None yet — gap. `find(query, {fields})` and `descendants` read the tree. No member reads references. [PRD §11 The API](../../PRD.md#11--the-api).

## Rules

- [PRD §9.9 References](../../PRD.md#99--references): a tree from a focus. Cycles are marked and stop. Depth is a control. Direction is a toggle.
- [PRD §9.9 References](../../PRD.md#99--references): the panel follows a focus into Trash.

## Several people and undo

Category: to be filled from the multiplayer and undo review

- View only. The focus is per panel and never shared.

## Open points

- The look of the *both* view is not fixed.
