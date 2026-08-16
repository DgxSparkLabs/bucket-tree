# Merging trees

**Read this before touching concurrency or import-merge.** It exists so
nobody has to repeat the research behind
[issue #3](https://github.com/DgxSparkLabs/bucket-tree/issues/3).

Bucket Tree's document is a tree whose defining operation is **moving a
subtree to a new parent**. That one operation is what makes merging hard,
and it is why most of the collaborative-editing ecosystem does not apply
to us: plenty of libraries merge maps, lists and text, and very few move
a subtree.

---

## The distinction that actually matters

The literature does not split into "CRDT" and "not CRDT". It splits by
**what the merge function is allowed to read.** That single question
decides which half of the field is available to us.

We have two sync channels with very different guarantees:

- **Tabs.** Same machine, same origin. `BroadcastChannel`, the
  `storage` event, and [Web
  Locks](https://developer.mozilla.org/en-US/docs/Web/API/Web_Locks_API)
  give us reliable, ordered, low-latency delivery between 2–5 replicas.
- **Files.** Someone downloads a board, edits it, and sends it back
  hours later — or commits it to a repo, or pastes a share link. There
  is **no channel at all**, no session, and no guarantee that any
  operation history survived the trip.

Approaches that need an operation log work for tabs and are unusable for
files. Approaches that read metadata stored *inside the document* work
for both.

---

## Approaches that read an operation log

**Kleppmann, Mulligan, Gomes and Beresford — [*A Highly-Available Move
Operation for Replicated
Trees*](https://martin.kleppmann.com/papers/move-op.pdf)** (2022). Every
move carries a timestamp; replicas agree on one global order. When a move
arrives out of order, a replica *undoes* the moves that came after it,
applies the new one, and *redoes* the rest. A move that would create a
cycle is simply ignored by `do_op` — and because it may become valid
later after a reordering, ignored operations must stay in the log
forever.

**Nair, Meirim, Pereira, Ferreira and Shapiro — [*A coordination-free,
convergent, and safe replicated tree*](https://arxiv.org/abs/2103.04828)**
(2021). No rollback at all. It proves that concurrent *up-moves* — toward
the root — are always safe, so only down-moves need arbitration. That
buys monotonic reads, which the undo/redo approach does not have.

**Anjana, Chandrassery and Peri — [*An Efficient Approach to Move
Elements in a Distributed Geo-Replicated
Tree*](https://arxiv.org/abs/2203.10285)** (CCGrid 2022). Same family,
but applies a single compensating operation instead of undoing a prefix
of the log. The paper reports roughly 68× faster handling of remote
moves than the undo/redo scheme.

**Why log truncation does not rescue these for us.** Kleppmann's own
truncation rule requires *causal stability*: a known replica set,
monotonic per-replica clocks, and FIFO links between every pair. A static
page with no server and no accounts has none of the three.

---

## Approaches that read in-document metadata

These need no log, no server, no causal delivery — and, critically, **no
common ancestor**. They are the half of the field available to us.

**Evan Wallace — [*CRDT: Mutable Tree
Hierarchy*](https://madebyevan.com/algos/crdt-mutable-tree-hierarchy/)**.
Each node carries an *edge map* of `parent → counter`, merged per entry
by last-write-wins. The tree is derived at render time, and nodes caught
in a cycle are deterministically reattached rather than lost. This is a
genuine state-based movable-tree CRDT, and it is the closest published
relative of what we would build.
[BinaryMuse/yrs_tree](https://github.com/BinaryMuse/yrs_tree) implements
it on top of Yjs.

**Matthew Weidner — [*CRDT Survey, Part
2*](https://mattweidner.com/2023/09/26/crdt-survey-2.html)** (2023).
Catalogues five policies for handling cycles. Policy 5 — hide the
highest-timestamp edge in each cycle at render time, without mutating
state — needs only a parent pointer and a timestamp per node. It is the
cheaper cousin of Wallace's edge map.

**Figma — [*How Figma's multiplayer technology
works*](https://www.figma.com/blog/how-figmas-multiplayer-technology-works/)**
(Wallace, 2019). Stores the parent link on the child together with a
fractional index, as one atomic property. Cycles are rejected
server-side; transient client-side cycles are handled by hiding the
affected objects. Note the dependency on a server, which we do not have —
but the parent-link-plus-fractional-index representation is directly
relevant.

**Mozilla — [*Dogear: merging bookmark
trees*](https://mozilla.github.io/dogear/merging.html)**. The production
bookmark merger behind Firefox Sync. It merges two trees using per-item
timestamps, with **no operation log and no base snapshot** — an existence
proof that snapshot-only tree merging ships in the real world. It is also
honest about the cost, describing in its own words that some conflicts
cause changes to revert on one side, "which is a form of data loss".

**Tao, Shapiro and Rancurel** (SYSTOR 2015) are the outlier worth knowing
about: they preserve *all* conflicting moves, so the result is a DAG
rather than a tree. Not what we want, but it clarifies that "pick a
winner" is a choice and not a necessity. *(Cited from the research pass;
I could not verify a stable public URL, so it is named rather than
linked.)*

**Lindholm's 3DM** (DocEng 2004) is state-based, three-way and
move-aware for XML — but it **requires the base document**, which a
share link and a downloaded file do not have. The file-synchroniser
lineage is the same shape: see [Cox and Josephson's *tra*
work](https://swtch.com/tra/) on vector time pairs, and [Benjamin
Pierce's Unison
papers](https://www.cis.upenn.edu/~bcpierce/papers/index.shtml) on
retained archives.

---

## What each requires, and where each breaks

Requirements first, because this is the disqualifying filter:

- **Log-reading approaches** (Kleppmann, Nair, Anjana, Loro) need a
  retained operation log or a causal channel that identifies concurrent
  operations. Usable for **tabs**, unusable for **files**.
- **Metadata-reading approaches** (Wallace, Weidner, Dogear) need only
  per-node fields inside the document. Usable for **both**.
- **Base-requiring approaches** (3DM, three-way merge generally) need a
  common ancestor. Usable **only where a repo supplies one** — not for a
  file or a link.

What a user actually sees when each one fails:

- **Kleppmann.** Your colleague's drag is silently undone with no
  message. Late-arriving low-timestamp operations make nodes visibly
  jump between parents.
- **Nair.** A losing move cascades: every later move that depended on it
  also silently loses.
- **Wallace.** His own documented "spooky action" — moving B under D can
  reactivate a dormant edge and yank an unrelated node A somewhere else,
  unless the counter-bumping rule is implemented correctly.
- **Dogear.** A colleague fixes a title while you rewrite the body; the
  newer writer wins **both** fields.
- **Delete-and-recreate**, which is what our `importJSON` effectively
  does today: two copies of the subtree, with later edits landing on only
  one. See [issue
  #1](https://github.com/DgxSparkLabs/bucket-tree/issues/1).

---

## The library survey, measured

Only one surveyed library supports moving a subtree at all.

| library | tree move? | size (gzipped) |
|---|---|---|
| [Loro](https://github.com/loro-dev/loro) | **yes, native** | 1.51 MB |
| [Yjs](https://github.com/yjs/yjs) | no | 63 KB |
| [Automerge](https://github.com/automerge/automerge) | no | — |
| [reptree](https://github.com/mitkury/reptree) | yes, no ordering | 10.6 KB |

Loro's support was confirmed in its own test suite rather than from
documentation. Its size is the problem: **1.51 MB against a 65 KB
application**, roughly 23×. Its durable format is binary, and two
independently created documents merge to a union with *two roots* — so a
hand-edited JSON re-import concatenates rather than merges, which would
cost us the readable export that users edit by hand.

Yjs has no tree move. [PR #357, "Experimental move
feature"](https://github.com/yjs/yjs/pull/357), has been open and
unmerged since December 2021.

Automerge has no tree move. [Issue #352, "Moving objects inside and
between lists"](https://github.com/automerge/automerge/issues/352), has
been open since April 2022; [PR
#706](https://github.com/automerge/automerge/pull/706) remains in draft.

[reptree](https://github.com/mitkury/reptree) (MIT, zero dependencies) is
the interesting one: a real Kleppmann move operation that merges from
plain JSON operation arrays with no server, in 10.6 KB. **Its gap is
disqualifying as-is** — `moveNode(nodeId, parentId)` takes no index, so
there is no sibling ordering, and ordering is the product for a sorting
tool. Adding
[fractional-indexing](https://github.com/rocicorp/fractional-indexing)
(CC0, 5.1 KB) makes it converge, at 15.7 KB total. Its real cost is that
the operation log grows without bound and has no compaction: 300 nodes is
203 KB, and after 3,000 moves it is 590 KB.

## The failure worth remembering

The common workaround for trees in Yjs — a flat map with parent pointers
— does not prevent cycles. Built and run against two concurrent
cycle-forming moves, it produced:

```
converged: true
nodes UNREACHABLE from root: [ 'A', 'B', 'L' ]
```

Three of four nodes still present in the document, no longer reachable
from the root, rendering as nothing. Nothing threw. **This is what total,
silent data loss looks like from inside a system reporting success**, and
it is why that pattern is on the rejected list.

---

## Cheapest history to retain, ranked

Merging two snapshots of a bare `{id, title, body, children}` document is
not merely hard, it is **impossible** — without a base or metadata you
cannot distinguish "A created X" from "B deleted X". With a small amount
of in-document metadata it becomes possible, and that has been published
twice independently plus shipped once.

1. **Per-node LWW metadata inside the blob.** A `[timestamp, replicaId]`
   pair per field, plus a parent edge map with a counter and a fractional
   index. A few KB at our size. Travels through email, a repo, or a URL
   fragment for free, because it *is* the document.
2. **A last-synced base snapshot in localStorage.** One extra local copy
   that never travels. Upgrades us to a true three-way merge that can
   *report* a genuine move/move conflict instead of arbitrating it
   silently. Complements 1 rather than replacing it.
3. **A per-document version vector.** A handful of integers; distinguishes
   fast-forward from diverged from stale.
4. **Ship the whole operation log.** Correct and proven, grows forever
   with no truncation available to us, and pulls in a large dependency.
   Rejected for a one-file app.

## What this means for our two channels

**Tabs need no CRDT at all.** With one writer elected via Web Locks there
is no concurrency, so no two locally-legal moves can ever form a cycle.
Leader election plus whole-document last-write-wins genuinely suffices,
and the [Web Locks
specification](https://w3c.github.io/web-locks/) describes our exact case
— a document editor open in two tabs, one holding the lock, another
taking over when it closes.

Three hazards to know before relying on it: holding a lock [blocks
bfcache in Chrome](https://github.com/w3c/web-locks/issues/81) (open);
[behaviour for terminated agents is
unspecified](https://github.com/w3c/web-locks/issues/24) (open); and the
most-used election library has shipped fixes for dead electors becoming
leader and for stuck elections after acquisition errors.

If `navigator.locks` is missing we simply do not elect, and the same LWW
rules needed for the file channel cover the tab channel too — one
mechanism, both channels.

## Undo

Our whole-document snapshot undo is **global undo** by construction: it
rewinds everything regardless of who did what. Every source surveyed
converges on that being the wrong shape once merging exists — mainstream
collaborative apps almost universally implement *local* undo, plus a
property called Undo-Redo Neutrality (undo repeatedly, copy the document,
redo back, and it must be unchanged). Figma's formulation is that an undo
modifies redo history at the time of the undo, and vice versa.

Recommendation: keep the snapshot stack while there is a single writer,
and the moment merging exists, re-express undo as *new timestamped
writes* restricted to the fields and edges this replica last wrote.

*(The undo literature here — Stewen and Kleppmann, PaPoC 2024, and Yu,
Elvinger and Ignat, OPODIS 2019 — is cited from the research pass. I
could not verify stable public URLs for either, so they are named rather
than linked.)*

## Gaps — what we could not read

Flagged as unread rather than paraphrased:

- **Da and Kleppmann, PaPoC 2024** (extending JSON CRDTs with move
  operations). Possibly the closest published relative of the design
  recommended above. Three retrieval attempts failed; two guessed arXiv
  identifiers resolved to unrelated papers, so nothing from it is
  represented here.
- **Hall et al., DocEng 2018.** Paywalled, unread.

Two disagreements in the literature are recorded rather than resolved:
rollback versus no-rollback, and whether a multi-parent (DAG) result is
ever acceptable.
