# Legend

The strip at the top of the Outline panel. It lists the meanings of the board, shows how many buckets have each, and filters by colour when the user clicks a chip.

## When it shows

Always at the top of the Outline panel, before the tree. The pencil opens the [board meanings](../../colours/list-board-meanings/) screen.

## Situations

### 1. Idle

![1. Idle](1-idle.svg)

Chips are plain and the counts are live. There is one chip for each meaning (its name and icon, in the shown palette's colour), and a chip for buckets with no colour.

### 2. One colour

![2. One colour](2-one-colour.svg)

The chip lights. The query gets *colour is Rejected* and the count reads *84 → 4 match*.

### 3. A second colour

![3. A second colour](3-two-colours.svg)

Colours join with OR. *colour (Rejected OR Needs ex.)*, 7 match.

### 4. Text too

![4. Text too](4-with-text.svg)

The text box joins with AND across the kinds: *text "push" AND colour (…)*, 2 match.

### 5. Chip off

![5. Chip off](5-chip-off.svg)

Click a lit chip again and it goes off. The query updates at once.

### 6. Set from another surface

![6. Set from another surface](6-set-elsewhere.svg)

A colour filter set anywhere else lights the chip too. There is one query for the whole board.

### 7. First run

![7. First run](7-first-run.svg)

The legend lists the ready meanings Inbox, Rejected and Accepted, each with 0 buckets.

## Rules in the document

- PRD section 9.3, *The legend*: a key, a dashboard and a control. Counts are per bucket. A bucket has one colour, so the counts add up to the total of the board.
- The query is one object that every view reads. See [filter bar](../bar-filter/).
- The pencil opens the board meanings screen (section 9.5).

## Still to be decided

- The look of a lit chip. The document says the chip *lights* and gives no look. The blue outline is a draft.
- The order of the chips. The document does not say.
