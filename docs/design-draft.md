# Bucket Tree — design draft

**This is the full design space.** Everything chosen or discussed, at
whatever level of detail we reached, whether or not it is scheduled.
Err toward keeping.

Material **graduates** from this file into `docs/design.md` by being
rewritten into requirement form. Graduation is a rewrite, not a copy —
the same rule as promotion out of `docs/.research/`.

## Graduation marker

Markdown checkboxes, one per item.

- `- [ ]` — lives in this draft only.
- `- [x]` — has been rewritten into `docs/design.md`.

Chosen because it renders natively on GitHub, survives any editor, and
is greppable, which is the property that actually matters:

```sh
grep -c '^- \[ \]' docs/design-draft.md    # still in draft
grep -c '^- \[x\]' docs/design-draft.md    # graduated
```

---

# 1. The product

A single static HTML page for sorting text items into nested containers.
No build step at runtime, no server, no accounts, no dependencies.

The job is: push many items — rules, notes, requirements — into
categories quickly, and get clean JSON out. Agents drive it through
`window.BT` as a first-class interface, not an afterthought.

---

# 2. Passes

Scope, in order. Only pass one is settled; later passes will be
re-scoped as we learn.

- [ ] **Pass 1 — the card and the store.** File split (done); autosave
      with per-board keys and the version guard; the ribbon; flow
      control moved into it; collapse means children only; text
      tri-state; density lens and the "set all cards to" verb.
      Plus three live defects, listed below.
- [ ] **Pass 1 also carries the live defects**, because each is a state
      the user cannot get out of and all three are small:
      the show-more bug; Escape not closing the modal; collapse hiding
      the body and footer when it should hide children only.
- [ ] **Quota failure handling is proposed for pass one** — see 10.5
      for why the failure path is part of the autosave feature rather
      than an enhancement to it. **Awaiting confirmation**; it is the
      only pass-one scope change of any size.
- [ ] **Pass 2 — input.** Focus model, binding table, `?` overlay,
      multi-select, arrow navigation, multi-select drag.
- [ ] **Pass 3 — classification.** Palettes, tags, and the single
      filter concept that consumes both.
- [ ] **Pass 4 — sidebar parity.** Create, delete, indent-only drag.
- [ ] **Pass 5 — save and share.** The panel, three save paths, the
      share link, the travel toggles.
- [ ] **Pass 6 — multi-board UI.** Switcher, board CRUD.
- [ ] **Later** — concurrency, then merge.

**Why pass one is the card and the store.** Tags, colours and the
filter all render *into* the ribbon and the card, so building them
before the ribbon exists means building their surfaces twice. And the
storage shape must be per-board before anything writes to storage, or
every later feature writes to the wrong key. Both are load-bearing for
everything after them and depend on nothing before them.

The show-more fix joins pass one for a different reason: it is the only
item in the backlog that is a **live defect** rather than a missing
feature.

---

# 3. Data model and identity

- [ ] **Node shape.**

  ```
  { id: <uuidv7>, title: <string>, body: <string>,
    render: { layout, text, color, tintSubtree },
    tags: [ <tag id> ],
    children: [ ...nodes ] }
  ```

  `render` and `tags` are omitted entirely when default, so exports
  stay lean.

- [ ] **Ids are UUIDv7 with a monotonic counter.** *Reason:* plain v7
      is not sort-stable within a millisecond, and
      `sortChildren(id, 'created')` is a plain string sort that depends
      on it. The counter occupies `rand_a` per RFC 9562's monotonic
      random method. Verified by creating 2000 ids in a tight loop and
      asserting `sort()` returns them in creation order.

- [ ] **Cards display the last 6 hex characters.** *Reason:* the tail,
      not the head — v7 heads are near-identical for nodes created
      seconds apart, so a prefix would not distinguish them.

- [ ] **Every id argument also accepts the 6-char tail or `'root'`.**
      *Reason:* this is the only thing that keeps uuids from being
      miserable to type or to script.

- [ ] **The root is a real node with a real uuid.** *Reason:* "top
      level" then means "child of root", so move, delete and detach
      have one code path instead of two.

- [ ] **`render` lives on the node; view state does not.** *Reason:*
      layout and text state belong to the bucket and must survive
      export. Camera, selection and collapse are per-viewer.

- [ ] **`touch(nodeId, field)` plumbing lands now; fractional indexing
      is deferred.** *Reason:* the stamp's value is the habit, not the
      data — twelve call sites today versus twenty-five later, and new
      code copies the pattern it sees. Fractional indexing is deferred
      because `BT.move(id, parentId, index)` is the seam that survives
      the change, so nothing written now needs rewriting. Adding it
      inertly would mean maintaining two orderings with nothing reading
      one of them, which is an indicator that cannot be wrong.

- [ ] **Merge is a separate entry point, never a flag on
      `importJSON`.** *Reason:* the two have opposite collision
      semantics, and a parameter makes the dangerous one reachable by
      accident.

---

# 4. The card

## 4.1 Chrome layout

Before (current code), with the flow glyph in the header:

```
┌──────────────────────────────────────────────────────────┐
│ ⋮⋮  a68abe   Rule: no direct pushes to m…   2  ⇄  ▾  ✕ │
├──────────────────────────────────────────────────────────┤
│ All changes land through a pull request with at least    │
│ one approving review. Emergency hotfixes may bypass …    │
│ ▾ show more                                              │
├──────────────────────────────────────────────────────────┤
│ + child   duplicate   sort A→Z   sort by age             │
└──────────────────────────────────────────────────────────┘
```

After, with a ribbon under the title and flow moved into it as words:

```
┌──────────────────────────────────────────────────────────┐
│ ⋮⋮  a68abe   Rule: no direct pushes to main    2  ▾  ✕ │
├──────────────────────────────────────────────────────────┤
│ + child │ ⧉ dup │ Sort ▾ │ Flow: row │ Full text │ ●    │
├──────────────────────────────────────────────────────────┤
│ All changes land through a pull request with at least    │
│ one approving review. Emergency hotfixes may bypass …    │
│ ▾ show more                                              │
└──────────────────────────────────────────────────────────┘
```

- [ ] **The ribbon sits under the title**, holding + child, duplicate,
      Sort ▾, Flow, the text control and the colour chip. *Reason:*
      the header is scarce and shared with the title, which is the
      thing you actually read.
- [ ] **Flow moves from the header into the ribbon as words** —
      "Flow: row" / "Flow: column". *Reason:* a word states the target
      and the current state; `⇄` states neither.
- [ ] **Header keeps** grip, short id, title, child count, collapse
      chevron, delete.
- [ ] **Sort collapses into one `Sort ▾` menu** — A→Z, Z→A, oldest,
      newest, most children. Maps onto the existing
      `sortChildren(id, key, dir)` with no new API.

## 4.2 The glyph-family rule

- [ ] **One glyph family per meaning, enforced as a rule.**
      - Chevrons mean container open/closed, and nothing else.
      - Words carry text state.
      - Arrows mean direction.

  *Reason:* three separate controls once all read as "open this". This
  rule exists to stop that recurring.

## 4.3 Collapse and text state

- [ ] **Collapse hides children only.** The body stays readable.
      *Reason:* chosen deliberately against my recommendation; a
      readable body on a folded category is worth the extra height.
      **Note: current code contradicts this** — it also hides the body
      and the footer.
- [ ] **Collapse state persists** — it is view state that belongs in
      the saved blob alongside zoom and pan, and restores as last used.
- [ ] **Per-card text state is `render.text` ∈ `hidden` | `clamped` |
      `full`,** default `clamped`, omitted when default.
- [ ] **"Compact this card" is the `hidden` value, not separate
      state.** *Reason:* it was going to be a fourth field that
      duplicated the third.
- [ ] **When text is hidden the ribbon hides with it and returns on
      hover.** *Reason, stated as a rule:* **no control may hide the
      only affordance that undoes it.** This is the item-2 bug
      generalised.

## 4.4 The six rendered forms

The whole rendered space, because density and card state compose by
`min` rather than multiplying out:

```
  text=hidden        text=clamped        text=full
  ┌──────────────┐   ┌──────────────┐    ┌──────────────┐
  │ ⋮⋮ id Ttl  ▾ │   │ ⋮⋮ id Ttl  ▾ │    │ ⋮⋮ id Ttl  ▾ │
  └──────────────┘   ├──────────────┤    ├──────────────┤
                     │ ribbon…      │    │ ribbon…      │
   (ribbon appears   ├──────────────┤    ├──────────────┤
    on hover)        │ three lines  │    │ all of it,   │
                     │ of body, cl… │    │ however long │
                     └──────────────┘    │ it runs      │
                                         └──────────────┘

  × 2, for children shown or hidden (the header chevron)  = 6 forms
```

## 4.5 Density lens versus the set verb

- [ ] **Density is a lens, not a mutation.** `View: Comfortable |
      Compact | Titles`, a segmented control in the view cluster next
      to zoom, visibly highlighted whenever it is not Comfortable.
- [ ] **Precedence, in one sentence:** *density sets a ceiling, and
      each card draws the smaller of its own text setting and that
      ceiling.* Ordered `hidden < clamped < full`, so it is a `min`.
      "Comfortable" is `ceiling = full`, which is the identity element
      rather than a special case.
- [ ] **"Set all cards to…" is a separate menu verb** that writes every
      card, undoable as a single entry, reporting scope in a toast
      ("Set 84 cards to Titles — Undo"). No confirmation dialog.
      *Reason:* a verb that looks like a mode is the entire hazard;
      modes live in toolbars, verbs live in menus and report what they
      did.
- [ ] **What the verb writes travels; the lens is a share toggle.**
      *Reason:* the verb's output is now card content; the lens is a
      view you can lift.

---

# 5. Canvas and viewport

- [ ] **Nesting is DOM nesting.** No coordinates, no layout engine of
      ours. *Reason:* containers never overlap and auto-fit, so
      flexbox is the layout engine and "grows to fit" is free.
- [ ] **Zoom and pan are one CSS transform on a wrapper.**
- [ ] **`will-change: transform` is applied during a gesture and
      dropped ~180ms after the last transform.** *Reason:* a
      permanently promoted compositor layer is rasterised once and then
      bitmap-scaled, so zoomed text is an enlarged image rather than
      re-drawn glyphs. Removing it entirely makes panning janky.
      Verified by watching `getComputedStyle(world).willChange` move
      from `transform` to `auto`, not by looking at a screenshot.
- [ ] **Pan snaps to whole pixels on settle**, so glyphs land on the
      pixel grid.
- [ ] **`#world` needs `width: max-content`.** *Reason:* an absolutely
      positioned box shrink-to-fits against the viewport, so a `nowrap`
      row overflows it and every measurement comes back clipped —
      `fitView` silently under-shot by 21 percentage points before this.
- [ ] **`#canvas` carries a 64px gutter.** *Reason:* functional, not
      decorative — it is shrink-to-fit, so a full board otherwise
      leaves no empty background and a card can never be dragged back
      out to the top level.
- [ ] **Board rows do not wrap.** A board is one row, a list is one
      column. *Reason:* wrapping makes "grows to fit its items" depend
      on the parent's width, which is the opposite of a container
      sizing itself to its contents.
- [ ] **Drag uses pointer events, not HTML5 DnD.** *Reason:* HTML5
      drag images and drop coordinates misbehave inside a
      `transform: scale()`; `elementFromPoint` respects transforms
      natively, so hit-testing stays correct at any zoom. Verified by
      dropping correctly into a nested container at 47% zoom.

---

# 6. Sidebar

## 6.1 The two drop models we compared

**Three-band** (rejected). Each row splits vertically, and the middle
of a row is a distinct "drop into this bucket" target:

```
   ┌───────────────────────────────────────────────┐
   │ ▾ Inbox                                       │  row 1
   │···············································│  before row 2 (30%)
   │   • Rule A                                    │  INTO Rule A  (40%)
   │···············································│  after row 2  (30%)
   │   • Rule B                                    │  row 3
   │ ▾ Accepted                                    │  row 4
   │   ▾ Testing                                   │  row 5
   │     • Rule C                                  │  row 6
   └───────────────────────────────────────────────┘
```

**Indent-only** (chosen). No "into" band; every drop is between two
rows and depth comes from horizontal position:

```
   ┌───────────────────────────────────────────────┐
   │ ▾ Inbox                                       │
   │───────────────────────────────────────────────│  gap
   │   • Rule A                                    │
   │───────────────────────────────────────────────│  gap
   │   • Rule B                                    │
   │───────────────────────────────────────────────│  gap
   │ ▾ Accepted                                    │
   └───────────────────────────────────────────────┘

   To put X inside Inbox you drop in the gap BELOW Inbox
   and push the pointer right until the line indents.
```

Depth selection in a gap, for a row at depth 3:

```
   legal depths here are 1 to 4
   pointer x    depth   resulting parent
      8px         1       root
     22px         2       Accepted
     36px         3       Testing
     50px         4       Rule C   (becomes its first child)
```

- [ ] **Indent-only is chosen.** *Reason:* re-sequencing in the outline
      is more common than re-parenting, and indent-only makes every
      position reachable with one uniform gesture. Chosen against my
      recommendation, deliberately.
- [ ] **Depth is clamped to `[depth(next row), depth(row above) + 1]`.**
      Filing into a bucket is the rightmost position in the gap
      beneath it, so "drop into" is reachable without a band.
- [ ] **A live hint beside the insertion line names the outcome** —
      "→ into Testing, position 2". *Reason:* this is the compensation
      for asking the user to aim horizontally.
- [ ] **Hover over a collapsed row auto-expands it** (tree view only,
      never the canvas), so a folded bucket is a reachable target.
- [ ] **Both views share one `DragController` and one `applyDrop`
      calling `BT.move`.** Neither view gets its own move logic.
      *Reason:* the resolution step is where two views drift apart; a
      shared funnel makes divergence structurally impossible.
- [ ] **`canDrop(srcIds, parentId)` lives in one place**, called by
      both resolvers, so a drop illegal on the canvas is illegal in the
      outline.
- [ ] **Neither view re-renders mid-drag.** Every mutation currently
      calls `render()`; the controller sets a flag suppressing that
      until drop, or rows move under the cursor.
- [ ] **`resolveTreeDrop(rows, x, y, excludeIds)` takes rows as a
      parameter**, making it a pure function testable headlessly with
      no DOM and no layout. *Reason:* it is the riskiest new logic —
      off-by-one at subtree boundaries is where every tree-DnD
      implementation bleeds — so it is deliberately shaped to be the
      most testable part.
- [ ] **Property to assert:** for any x and y over any rows array, the
      resulting parent is an ancestor-or-self of the row above, and
      applying the move leaves a legal tree.

## 6.2 Parity

- [ ] Create, delete and drag-to-move are all available from the
      outline, via row-hover `+` and `✕` plus a sidebar toolbar button
      for top-level.
- [ ] **Sidebar and canvas collapse independently.** *Reason:* folding
      the outline you are reading should not reshape the board you are
      dragging on. Verified by clicking each control and watching only
      one of the two counts move.

---

# 7. Filter and search

- [ ] **One filter concept, two renderers.** The sidebar composes the
      query; the canvas shows the result. There is no second
      sidebar-local filter. *Reason:* two filters would let the outline
      and the board disagree about what exists, which is far harder to
      notice than a disagreement about where a card landed.
- [ ] **Controls:** regex on/off, case-sensitive on/off, scope
      (titles / body / both), colour, tag.
- [ ] **AND across kinds, OR within a kind.** Faceted-search
      semantics, which people already know from issue trackers.
- [ ] **The active query renders as a sentence** above the results,
      generated from the query object so it cannot drift:

  ```
  text "push"  AND  colour (red OR amber)  AND  tag (review)
  84 buckets → 6 match, in 3 categories          [ Clear ]
  ```

- [ ] **Non-matches dim and keep their place; hiding is opt-in.**
      *Reason:* in a tree, context is information — a rule matching
      "secret" means something different under Accepted than under
      Rejected.
- [ ] **A non-matching parent of a match renders pass-through**, never
      hidden, or the match becomes unreachable.
- [ ] **Dimmed cards remain valid drop targets**, or filtering breaks
      sorting, which is the product.
- [ ] **Matches auto-expand the path to them**, and the pre-filter
      collapse state is restored when the filter clears.
- [ ] **An invalid regex keeps the last valid result set**, tints the
      input, and shows the parse error. **Never render "0 matches" for
      an unparseable pattern** — indistinguishable from a real empty
      result, and it will read as data loss.
- [ ] **Bulk operations are scoped by the filter** and must state the
      count before acting ("select 6 buckets").
- [ ] **Ids always match, regardless of the scope toggle.** A short id
      or full uuid typed into the query matches that bucket even when
      scope is set to titles-only. *Reason:* an id match is
      unambiguous and can never be a false positive, so excluding it
      would only ever surprise. The current filter box already behaves
      this way and it should not regress.
- [ ] Debounce plus a precomputed lowercase index; regex over hundreds
      of bodies on every keystroke needs both from the start.

---

# 8. Classification

## 8.1 Colours

- [ ] **Palette-reference model.** `render.color` is a palette key,
      never a hex value. *Reason:* recolouring the palette recolours
      every bucket at once, colours carry meaning, and filtering by
      colour becomes possible. Raw hex per bucket gives none of that
      and becomes forty unrelated colours within a week.
- [ ] **Palettes are user data** — add, rename, recolour, delete, set
      active — and they travel with the document. Three defaults ship
      as a starting point, one of them colourblind-safe.
- [ ] **Card colour is single-valued:** a 4px edge stripe plus a tinted
      header, never a full fill. *Reason:* at five nested levels,
      filled cards turn to mud and destroy text contrast.
- [ ] **Text colour is derived from the chosen hex by luminance**, or
      custom colours produce unreadable cards.
- [ ] **No inheritance by default;** `render.tintSubtree` opts in. A
      descendant's own colour always wins; otherwise the nearest
      ancestor with `tintSubtree` supplies it. Inherited renders as the
      stripe only, own colour as stripe plus header tint. *Reason:*
      inheritance by default means dragging a card silently recolours
      it, and you lose the distinction between chosen and derived.
- [ ] **Keys are stable ids; labels are free text.** Renaming must
      break nothing.
- [ ] **A dangling key is never silently dropped:** neutral render plus
      a marker, and the legend offers create / remap / clear.
- [ ] **`1`–`9` applies palette entry N to the selection, `0` clears.**
      This is the path that scales — with twelve cards selected,
      pressing `3` recolours all of them.

## 8.2 Tags

- [ ] **`state.tags` is a flat array with parent pointers; nodes carry
      `tags: [id]`.** *Reason:* the bucket tree *is* the document, so
      nesting is its natural form; the tag tree is an **index** into
      the document, looked up by id constantly while rendering chips,
      so flat-with-parent keeps that O(1) and makes reparenting a
      single field write.
- [ ] **Two independent axes, not a choice.** Ticking behaves as a
      **selection shortcut** (ticking a parent ticks its children, and
      you can untick one), and a separate **"include child tags"**
      filter toggle gives hierarchical match on demand.
- [ ] **With "include child tags" on, ticking a parent does not
      auto-tick children;** they render as *covered*. *Reason:* the two
      modes must look different or you cannot tell which one you are
      in.
- [ ] **Indeterminate is a readout, never a clickable third state.**
      It means "something below me is ticked but I am not". Cycling
      through it makes the next click unpredictable.

  ```
  ▾ ☑ Review              ticked: this tag and (if enabled) below
    ☑ Design
    ☐ Code
  ▾ ⊟ Process             indeterminate: a descendant is ticked
    ☑ Naming              but this tag is not
    ☐ Style
  ```

- [ ] **The tag picker is also the bulk editor.** Opened over a
      multi-selection its boxes show tri-state across the selection;
      clicking sets all. This composes with multi-select by
      construction rather than coincidence.
- [ ] **`T` opens the picker on the current selection.**
- [ ] **Tags and colours stay separate concepts sharing one internal
      "labelled reference" primitive** — stable id, free-text label,
      optional parent, usage counting, rename, dangling repair.
      *Reason for not unifying:* a bucket has one colour and many tags,
      and that cardinality cannot be reconciled; colour is
      perceptually scarce (~7 distinguishable) while tags are
      unbounded; and hierarchy is meaningful for tags but not for
      colours.
- [ ] **Tags do not inherit down the bucket tree.** Same argument as
      colour. Filtering may offer "include children of matches".
- [ ] **Deleting a tag in use** states the count and offers remove /
      remap / cancel. Deleting a tag with children offers promote or
      delete-subtree, defaulting to promote.

## 8.3 Where definitions live

- [ ] **A global library, with every board embedding a copy of the
      definitions it references plus their parent chains.**
      *Reason:* per-board only means the same concept gets a different
      id on every board, so cross-board filtering becomes impossible
      forever; global only breaks the self-contained export we
      deliberately built.
- [ ] **On open, the local library wins for display;** embedded copies
      are never silently rewritten, because that would corrupt a
      document just by looking at it.
- [ ] **Definitions you do not have are offered for adoption** —
      "This board uses 4 tags you don't have — [Add to my tags] /
      [Keep board-only]".
- [ ] **Embedded copies refresh from the global library on every
      save**, so an opened-and-saved board self-heals; a board never
      opened keeps its old labels, which is correct because it is a
      file.
- [ ] **A reference with no embedded definition** falls back to the
      dangling-key repair flow: pale "unknown" chip showing the raw id,
      create / remap / drop, never a silent discard.

---

# 9. Keyboard

## 9.1 Focus model

- [ ] **Three contexts, resolved in order: TEXT → TREE → BOARD.**
      In TEXT (`isContentEditable`, `INPUT`, `TEXTAREA`) only `Escape`,
      `Tab` and `Ctrl+Enter` are ours. Everything else belongs to the
      text field, absolutely.
- [ ] **Selection is the keyboard cursor.** It already exists and is
      already visible, so there is no second concept.
- [ ] **`#viewport` gets `tabindex="0"`,** making the tab order
      toolbar → board → sidebar. Focusing the board with nothing
      selected selects the first top-level bucket. *Reason:* this is
      the only way a keyboard-only user gets a first selection.
- [ ] With multi-select, the selection becomes an ordered set; the
      cursor is the most recent member.

## 9.2 Bindings

Navigation:

- [ ] `↑` `↓` previous / next sibling
- [ ] `←` collapse, or jump to parent if already collapsed
- [ ] `→` expand, or jump to first child if already expanded
- [ ] `Home` `End` first / last sibling
- [ ] `Shift+↑` `Shift+↓` extend the selection
- [ ] `Escape` clear selection, then blur the board

Structure:

- [ ] `Enter` edit the title · `Shift+Enter` edit the body
- [ ] `Ctrl+Enter` — **one meaning in both contexts: "done here, give
      me the next one."** In the board it creates a sibling and starts
      editing it; in a text field it commits, creates a sibling, and
      starts editing that. Held down, it is a fast capture loop.
- [ ] `Ctrl+Shift+Enter` new child, editing its title
- [ ] `F2` / `Shift+F2` aliases for edit title / edit body
- [ ] `Alt+↑` `Alt+↓` reorder within siblings
- [ ] `Alt+←` outdent · `Alt+→` indent
- [ ] `Ctrl+D` duplicate · `Delete` soft-delete to Trash
- [ ] `Ctrl+X` `Ctrl+C` `Ctrl+V` cut / copy / paste

View:

- [ ] `Space` collapse or expand the selection's children
- [ ] `Shift+Space` full text / 3 lines
- [ ] `X` expand or collapse the selected subtree recursively
- [ ] `E` / `Shift+E` expand all / collapse all, canvas
- [ ] `L` toggle flow direction; **with no selection, acts on the
      board**
- [ ] `1`–`9` palette entry N · `0` clear colour
- [ ] `F` centre on the selection · `/` focus the filter · `?` overlay
- [ ] `Shift+1` fit the board · `Shift+0` reset view to 100% at origin.
      *Reason:* the first keyboard proposal bound `0` and `1` to reset
      and fit, then `1`–`9` were reassigned to palette entries and the
      zoom bindings were silently lost. Shifting them keeps the digit
      row's "view" association without colliding with colour.
      **Implementation note:** bind on `event.code` (`Digit1`,
      `Digit0`), because `event.key` for a shifted digit is `!` and `)`
      and varies by keyboard layout.
- [ ] `Ctrl+Z` / `Ctrl+Shift+Z` undo / redo

## 9.3 Browser defaults

- [ ] `Space` and arrows: `preventDefault` in BOARD only — we pan a
      viewport, we do not scroll a document.
- [ ] `Ctrl+D`: `preventDefault`, overriding bookmark. Figma and Sketch
      both take it. Real muscle-memory risk, accepted.
- [ ] **`Ctrl+E` is avoided** — Chrome takes it for omnibox search.
      That is why recursive expand is `X`.
- [ ] **`Ctrl+A` is not bound.** Tempting for "select all siblings",
      but it would break text selection.
- [ ] `Ctrl+C` / `Ctrl+V` intercepted only when the board has focus and
      no text range is selected, so copying text out of a card still
      works.
- [ ] **The `?` overlay is generated from the binding map**, so it
      cannot go stale.

---

# 10. Saving, sharing, persistence

## 10.1 The three paths plus a link

- [ ] **All three ship, with their trade-offs at the point of choice.**
      *Reason (the governing principle):* where several options are all
      legitimate, the app presents them with the trade-off explained at
      the point of choice, and the user picks. We do not pre-decide and
      hide the rest.
- [ ] **A — download a file, upload via GitHub's web UI.** Readable
      JSON, no size ceiling, two manual steps.
- [ ] **B — a prefilled new-file URL carrying raw JSON.** One click to
      a commit page, readable diff, capped by URL length.
- [ ] **C — the same, compressed.** Reaches far more buckets; the
      committed file is an opaque blob with no diff.
- [ ] **The share link is `index.html#s=<gzip+base64>`.** Fragments are
      never sent to a server, so this is private as well as
      account-free — worth stating in the README as a property.
- [ ] **No GitHub token, ever.** Not opt-in, not behind "advanced".
      *Reason:* rejected on setup cost, not leak risk. A user will do a
      few manual steps every time rather than one painful setup once.

The prefill URL shape, verified working:

```
https://github.com/<owner>/<repo>/new/<branch>?filename=<name>&value=<content>
```

There is **no gist equivalent** — `gist.github.com` ignores
`description`, `content`, `value` and `filename`. Tested logged in;
every field came back empty.

## 10.2 The save surface

```
┌── Save & share ──────────────────────────────────────────┐
│                                                          │
│  Download file                            [ Download ]   │
│  Readable JSON, any size. Drag it into the repo on       │
│  github.com to commit it.                                │
│                                                          │
│  Commit to repo                           [ Open ▸  ]    │
│  Opens GitHub with the file already filled in; you       │
│  press Commit. Readable, diffable.                       │
│  ▓▓▓▓▓░░░░░░░░░░░  2.5 KB of 6 KB                        │
│                                                          │
│  Commit compressed                        [ Open ▸  ]    │
│  Same, but squeezed so bigger boards fit. The file in    │
│  the repo becomes an unreadable blob — no diffs, and     │
│  only this app can open it.                              │
│  ▓░░░░░░░░░░░░░░░  1.2 KB of 6 KB                        │
│                                                          │
│  Share link                               [ Copy    ]    │
│  A URL carrying the whole board. No account needed.      │
│  ▓▓░░░░░░░░░░░░░░  2.5 KB — very long URLs break in      │
│                    some chat apps                        │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

- [ ] **The meter is the argument.** "Limited by URL length" is
      abstract and needs a sentence forever; "2.5 KB of 6 KB" is
      concrete and moves as the board grows, so the constraint teaches
      itself.
- [ ] **Failure states speak up, success states stay quiet.** Over
      budget, the bar turns red, the button disables, and the line
      reads "Too big for a URL — use Download."
- [ ] **The compressed option keeps its warning permanently**, because
      its cost is true at every size and cannot be made conditional.
- [ ] **The sidebar's own Copy JSON / Load JSON buttons are removed**
      when this panel lands. *Reason:* two doors to one feature, one of
      them offering fewer options, is worse than one door. No
      capability is lost — the toolbar already does the same thing.

## 10.3 What travels

- [ ] **A toggle panel, not our decision.** Order and factory defaults:
      1. Collapse state — **on**
      2. Density lens — **on**
      3. Filter — **on** for links, **off** for files
      4. Focus on selected bucket — **off** (offered only when
         something is selected)
      5. Camera — **off**
- [ ] **Camera means a stored world-space rectangle refitted to the
      recipient's viewport**, never raw zoom and pan. *Reason:* raw
      values are simply wrong on a different screen size; a rectangle
      carries the same intent correctly.
- [ ] **Per-card `render.*`, palettes and tags are not toggles** — they
      are document data and always travel.
- [ ] **One panel component for both destinations.** Rows that cannot
      apply are greyed with a one-line reason rather than removed, so
      you learn the panel once.
- [ ] **The recipient is told what arrived**, dismissible, naming every
      non-default thing applied:

  ```
  Shared view: filtered to 6 of 84 buckets · 12 buckets collapsed
  · view set to Compact                        [ Show everything ]
  ```

  *Reason:* a link that opens filtered and collapsed with no indication
  is indistinguishable from data loss.
- [ ] **Toggle choices are remembered per board, with a global
      fallback, stored in localStorage and never in the document.**
      *Reason:* they describe the act of sharing, not the board; if
      they travelled, the recipient would inherit your sharing
      preferences.

## 10.4 Autosave and storage

- [ ] **Autosave to localStorage, debounced.** No saved state shows the
      demo; under multi-board, no boards creates one demo board.
- [ ] **Per-board keys from day one**, with one board as the degenerate
      case:

  ```
  buckettree.index          → [ {id, title, updated}, … ]
  buckettree.board.<uuid>   → the document
  ```

  *Reason:* a write becomes proportional to the board you touched;
  listing boards does not require parsing every document; and it is
  already the shape the per-board lock needs.
- [ ] **A version stamp plus a "this save came from a different
      version — discard?" guard.** Five lines that turn a white screen
      into a button. The index needs its own version too.
- [ ] **The active filter is not restored on refresh.** The query text
      and toggles are, so re-running is one keystroke. *Reason:* a
      board that loads filtered, hiding most of its content, is
      visually indistinguishable from data loss — the worst possible
      first impression for a feature whose promise is "your work is
      still here".
- [ ] **The Demo button gets the same confirm-with-export modal as
      "Delete everything".** *Reason:* identical blast radius — it
      replaces the entire document — and once autosave exists it
      overwrites immediately rather than merely in memory. The
      reasoning that produced that modal applies unchanged; it was
      simply never applied to the second button that does the same
      thing.

## 10.5 Quota handling — designed here, belongs in pass one

`localStorage` is roughly 5 MB per origin, and `setItem` throws
`QuotaExceededError`. With autosave this is a silent data-loss path.

- [ ] **Every write is wrapped**, checking for `QuotaExceededError`
      (name, or legacy code 22).
- [ ] **A failed write never fails silently.** A persistent bar
      appears and stays until a write succeeds:

  ```
  ⚠ Autosave failed — browser storage is full. Your work exists
    only in this tab.   [ Download a backup ]  [ Free up space ]
  ```

- [ ] **In-memory state is never discarded** on a failed write.
- [ ] **Autosave backs off after a failure** rather than retrying on
      every debounce, and retries on the next explicit user action.
- [ ] **"Free up space" offers checkpoints first**, as the most likely
      bulk, then other boards, each with its size.
- [ ] **`navigator.storage.estimate()` where available** shows usage
      before it becomes a crisis.
- [ ] **Per-board keys limit the blast radius** — a failed write on one
      board cannot corrupt another.

**Why this is pass one and not later:** autosave is in pass one, and
shipping autosave without its failure path is shipping silent data
loss. The failure path is part of the feature, not an enhancement to
it.

---

# 11. Multi-tab concurrency

## 11.1 The three claims

- [ ] **Claim 1 — two tabs viewing, one editing, the other updates
      live.** Cheap.
- [ ] **Claim 2 — two tabs edited alternately, nothing lost.** Cheap.
- [ ] **Claim 3 — two tabs edited simultaneously, merged.** Not cheap;
      see 11.3.

**The seam, stated once:** claims 1 and 2 only ever **replace** one
document with another, and replacement is always defined. Claim 3 must
**combine** two documents, which requires a rule for every pair of
conflicting operations — and for trees, one pair has no correct answer
at all.

The invariant that makes 1 and 2 cheap: at most one replica has
diverged from the saved state at any moment, so the adopting side is
discarding nothing.

## 11.2 What we build

- [ ] Every save carries `{rev, tabId}`, `rev` monotonic.
- [ ] The writer saves debounced, then broadcasts `{rev, tabId}` over
      `BroadcastChannel`, with the `storage` event as fallback.
- [ ] Other tabs adopt silently when `incoming.rev > myRev` **and** they
      are idle — no focused contenteditable, no drag in flight.
- [ ] When not idle, a small non-modal chip: *"newer version in another
      tab · [load]"*. Last-write-wins, but visibly.
- [ ] **Web Locks for leader election, per board, degrading to plain
      LWW when `navigator.locks` is absent.** Known hazards: holding a
      lock blocks bfcache in Chrome; "agent terminated" is
      unspecified; the common election library has shipped fixes for
      dead electors and stuck elections.
- [ ] The chip appears **only** in genuine concurrency, never as
      ambient dread.

## 11.3 The two-tab divergence trace

Both tabs synced at revision 7:

```
   root
   ├─ A
   └─ B
```

```
   t=0   Tab 1 ── rev 7 ──┐                ┌── rev 7 ── Tab 2
                          │                │
   t=1   move B into A    │                │
         local: root>A>B  │                │
                          │                │
   t=2                    │                │    move A into B
                          │                │    local: root>B>A
                          │                │
   t=3   save ────────────┴───► MERGE ◄────┴──────────── save
```

Both operations were legal when made. Tab 1 checked "is A inside B?"
— no. Tab 2 checked "is B inside A?" — no. Applying both:

```
   parent(B) = A   and   parent(A) = B

   root          A ⇄ B  ← a detached ring, unreachable from root
   (empty)
```

Not a tree. No third state satisfies both intentions, so any merge must
**discard one user's intention entirely**, and which one is a policy,
not a computation.

Contrast with a title conflict: last-write-wins loses an edit, but the
result is a valid document containing something a human typed. Here the
result is something nobody typed and is not a legal structure — and the
invalidity is created by the merge, not present in either input.

- [ ] **Simultaneous editing of the same bucket is explicitly out of
      scope**, and that limit is visible rather than silent.

---

# 12. Multi-board

- [ ] **A board is a unit of persistence, sharing and concurrency, not
      of hierarchy.** Each board is a document with its own root node;
      root stays special *within* a board. Boards do not nest — a
      container of boards would just be a board with more nesting.
- [ ] **No runtime dependency between multi-board and concurrency in
      either direction.** The coupling is storage keying and lock
      scope; make both per-board immediately and ship order is free.
- [ ] **A board's id is its root node's uuid.** Importing a board whose
      root collides needs a rule: replace / keep both with a new root
      id / cancel.
- [ ] **A share link carries one board.** A set of boards is a
      workspace, which is a larger feature — and the 6 KB budget
      settles it independently.
- [ ] **Moving a subtree between boards is the paste path, not merge.**
      The ids are moving, not meeting a copy of themselves. The tag and
      palette definitions it references must travel with it.
- [ ] **API:** `BT.boards()`, `BT.currentBoard()`, `BT.openBoard(id)`,
      `BT.createBoard({title})`, `BT.deleteBoard(id)`. A `data-board`
      attribute on the root element lets a browser-driving agent read
      the current board without `eval`.
- [ ] **The switcher goes in the top bar, not the sidebar.** The
      sidebar is within-board navigation; mixing scopes there is the
      same mistake as conflating "collapse children" with "collapse
      card".
- [ ] **Deleting a board cannot be undone** by the per-document undo
      stack, so it needs its own confirmation carrying the same
      export-first affordance as "delete everything".
- [ ] **Undo is one capped stack per board, held in memory, discarded
      when a board is closed — not when it is switched away from.**
      *Reason:* switching away and back to find your history gone would
      be surprising, and switching is cheap and frequent. Holding every
      board's history forever would not be surprising, but it would be
      unbounded, so "close" is the natural boundary.
- [ ] **"Load state JSON" offers both replace-this-board and
      create-a-new-board, defaulting to create.** *Reason:* both are
      legitimate, so both are presented at the point of choice — and
      between two legitimate options the destructive one is never the
      default.

---

# 13. Multi-select — designed here, stays in pass two

Multi-select promises that one drag moves the whole selection. The drag
layer as specified cannot express that: both resolvers take
`excludeId`, singular, and the controller tracks a single `drag.id`.

- [ ] **`excludeId` becomes `excludeIds: Set<string>`** in both
      resolvers and in `canDrop`.
- [ ] **`canDrop(srcIds, parentId)` refuses** if `parentId` is in
      `srcIds` or is a descendant of any member.
- [ ] **The move set is normalised to top-most nodes first.** If both a
      parent and its descendant are selected, the descendant is dropped
      from the set — moving the parent already moves it. Without this,
      a node is moved twice and the second move operates on a stale
      parent.
- [ ] **Source order is preserved at the destination.** Sort the
      top-most set into document order, then insert sequentially at
      `index`, `index+1`, … *Reason:* least surprising when a selection
      spans several parents.
- [ ] **`BT.moveMany(ids, parentId, index)` is added**, so the drag
      layer makes one call and undo naturally records one entry.
- [ ] The ghost reads "N buckets" rather than a title.

**Why this stays in pass two:** it is an extension of the drag layer
that only matters once multi-select exists, and multi-select is a pass
two feature. Nothing in pass one is blocked by it. `BT.move`'s
signature is unchanged, so the pass-four sidebar drag inherits it for
free.

---

# 14. Build and loading — resolved

- [ ] **Split into `index.html` + `app.js` + `app.css`.**
- [ ] **Classic `<script>` tags, not ES modules.** *Reason:* modules
      are blocked over `file://` by CORS, and "open index.html" is the
      entire pitch. This is the constraint the split is built around,
      not a detail of it.
- [ ] **A ~20-line node concatenator produces the single-file build.**
      The built file goes to GitHub Releases only and is never
      committed.
- [ ] **`.gitattributes` pins `* text=auto eol=lf`.** *Reason:*
      `core.autocrlf` is a per-machine setting, so without this the
      committed bytes depend on who commits. Two concrete
      consequences: the single-file build artifact would differ by
      platform, and a contributor with different settings could
      introduce CRLF into an LF repo.
- [ ] **`package.json` and `package-lock.json` stay untracked.**
      *Reason:* they are local artifacts of `npm i jsdom`, which is
      exactly what the README tells you to run, and the repo root
      should keep saying it has no dependencies. **Accepted cost:**
      jsdom's version can drift, so the headless suite is not
      bit-reproducible across machines. Revisit if a jsdom upgrade
      ever breaks the suite.
- [ ] **The test harness fetches `app.js` and `app.css` over a real
      `file://` URL** (`resources: 'usable'`) rather than inlining
      them. *Reason:* inlining would test the concatenation, not the
      thing that ships. It asserts `window.BT` appeared after load,
      and that assertion was falsified on purpose by renaming
      `app.js` — before that, "88 passed" was not evidence the
      external script had loaded at all.
- [ ] **`serve.js` must map `.css` to `text/css`.** *Reason:* Chrome
      refuses a stylesheet with any other MIME in standards mode, so
      the page rendered unstyled over http while looking perfect over
      `file://` — a difference visible in only one of the two ways you
      open it.

---

# 15. Measurements

Every number here cost real work to obtain and is the most expensive
material in this file to re-derive.

## 15.1 GitHub prefill URL ceiling

Measured by increasing `value` length against the real endpoint:

- 2,000 B → HTTP 302 (accepted, redirect to login)
- 6,000 B → HTTP 302 (accepted)
- 8,000 B → HTTP 502
- 12,000 B → HTTP 414 (URI too long)
- 32,000 B → HTTP 414

**Safe budget: ~6 KB of encoded URL.**

## 15.2 State size against that budget

Measured on real generated boards:

- 8 buckets — minified 1,691 B · url-encoded 2,537 B · gzip+b64+enc
  1,166 B
- 50 buckets — minified 11,886 B · url-encoded 17,014 B ·
  gzip+b64+enc 2,546 B
- 200 buckets — minified 42,826 B · url-encoded 60,854 B ·
  gzip+b64+enc 6,786 B

So raw-JSON prefill dies near **15 buckets**; compressed reaches
roughly **180**.

## 15.3 Collapsed card height, under "collapse hides children only"

- header ~33px · ribbon ~28px · body at 3 lines ~69px · borders ~5px
- **total ~135px**, against ~34px for a title-bar-only card.

Twenty collapsed top-level buckets: ~2,700px versus ~680px. This is
why the density lens exists as a separate control.

## 15.4 CRDT library survey

- **Loro** — the only surveyed library with native tree move, verified
  in its own test suite. **1.51 MB gzipped** against a **65 KB**
  application, i.e. 23×. Binary durable format; two independently
  created documents merge to a union with two roots, so a hand-edited
  JSON re-import concatenates rather than merges.
- **Yjs** — no tree move. PR 357 "Experimental move feature" open and
  unmerged since 2021-12-08 (verified). Author, 2022: *"definitely not
  in scope... I can't give a timeline."*
- **Automerge** — no tree move. Issue 352 open since 2022-04-23
  (verified). Maintainer, 2024: *"still in draft status."*
- **reptree** — MIT, zero dependencies, **10.6 KB gzipped**, real
  Kleppmann move op, merges from plain JSON op arrays with no server.
  **Gap: `moveNode(nodeId, parentId)` has no index — no sibling
  ordering.** With `fractional-indexing` (5.1 KB) it converges;
  15.7 KB total. Op log grows forever with no compaction: 300 nodes =
  203 KB, after 3,000 moves = 590 KB.
- **Fluid SharedTree** — has move, requires a relay service.
  Disqualified.
- **json-joy, collabs, diamond-types, cola** — no tree type.

## 15.5 The Yjs probe

The common workaround for trees in Yjs — a flat map with parent
pointers — was built and run against concurrent cycle-forming moves:

```
converged: true
nodes UNREACHABLE from root: [ 'A', 'B', 'L' ]
```

Three of four nodes still in the document, no longer reachable,
rendering as nothing. Nothing throws. **This is the single most
important measurement in this file**: it is what a silent, total
data-loss failure looks like from inside a system reporting success.

## 15.6 Read paths, verified CORS-open

- `raw.githubusercontent.com` → `Access-Control-Allow-Origin: *`
- `api.github.com/gists/<id>` → `Access-Control-Allow-Origin: *`,
  60 requests/hour unauthenticated

Both are token-free. The asymmetry is entirely on the write side.

---

# 16. Rejected, with reasons

Do not re-propose without new evidence.

- [ ] **A GitHub token.** Setup cost, not leak risk.
- [ ] **Compressed-blob-only saving.** Offered as one option of three
      with its cost stated, never as the default.
- [ ] **Adopting a CRDT library.** 1.51 MB against 65 KB, and a binary
      durable format costs the readable JSON export.
- [ ] **The Yjs flat-map tree pattern.** Reproduced silent data loss.
- [ ] **Three-band sidebar drops.** Re-sequencing beats re-parenting in
      the outline.
- [ ] **Colour inheriting by default.** Dragging would silently
      recolour.
- [ ] **Hiding non-matching buckets by default.** Context is
      information.
- [ ] **Unifying tags and colours.** Cardinalities cannot be
      reconciled.
- [ ] **Enter as "new sibling".** The form convention won; `Ctrl+Enter`
      carries the capture loop.
- [ ] **Pre-commit hooks and CI guards for the untracked files.**
      Discipline is the mechanism; every commit names its files.
- [ ] **A migration framework.** No users, no deployed state, nothing
      to corrupt. A version stamp is kept as cheap insurance.

---

# 17. Open

Resolved items have left this section and now live where they belong —
keybindings in 9.2, the save surface in 10.2, autosave and the Demo
button in 10.4, multi-board undo and JSON loading in 12, id matching in
7, and repo conventions in 14. The three live defects are scheduled in
pass one, in section 2, so they are no longer open questions.

## 17.1 Still open

- [ ] **Touch and mobile.** Pointer events mean drag may work, but
      **the compact-card ribbon reveal depends on hover**, which has no
      touch equivalent. Nothing else in the design considers touch.
- [ ] **Accessibility beyond colour.** We established that colour must
      never be the only signal, but nothing covers focus rings, ARIA
      roles on the outline (it is a tree widget and `role="tree"` is a
      real expectation), or reduced-motion.
- [ ] **Render cost at scale.** The renderer rebuilds via `innerHTML`
      on every mutation. With 500 cards plus autosave, this is
      unmeasured.
- [ ] **Corrupt localStorage.** The version guard covers a version
      mismatch; a truncated or unparseable value has no path.
