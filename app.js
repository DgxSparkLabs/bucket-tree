/* =======================================================================
 * BUCKET TREE  —  a nesting-container workbench with a scriptable API.
 *
 * AGENTS: everything is on `window.BT`. Start with:  BT.help()
 * Quick tour:   BT.outline()   BT.getState()   BT.create({title:'X'})
 *               BT.move(id, parentId, index)   BT.remove(id)
 *
 * IDs are UUIDv7 (RFC 9562): 48-bit big-endian Unix-ms timestamp up front, so
 * a plain string sort of ids == creation order. Every API that takes an id also
 * accepts a unique short form (the 6-char tail shown on each card) or the
 * literal 'root'.
 * ===================================================================== */
(function () {
'use strict';
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
const clone = o => JSON.parse(JSON.stringify(o));
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/* --------------------------------------------------------------- uuidv7 */
// Layout: unix_ts_ms(48) | ver(4)=7 | rand_a(12) | var(2)=0b10 | rand_b(62)
// rand_a is used as a monotonic counter within the same millisecond (RFC 9562
// "monotonic random" method) so ids created in a tight loop still sort in
// creation order — the property the whole tool leans on.
let _lastMs = 0, _seq = 0;
function uuid7() {
  let ms = Date.now();
  if (ms < _lastMs) ms = _lastMs;              // tolerate clock going backwards
  if (ms === _lastMs) { _seq++; if (_seq > 0xfff) { _seq = 0; ms = ++_lastMs; } }
  else { _seq = 0; _lastMs = ms; }
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  b[0] = Math.floor(ms / 2 ** 40) & 0xff;
  b[1] = Math.floor(ms / 2 ** 32) & 0xff;
  b[2] = Math.floor(ms / 2 ** 24) & 0xff;
  b[3] = Math.floor(ms / 2 ** 16) & 0xff;
  b[4] = Math.floor(ms / 2 ** 8) & 0xff;
  b[5] = ms & 0xff;
  b[6] = 0x70 | ((_seq >> 8) & 0x0f);          // version 7 + counter high nibble
  b[7] = _seq & 0xff;                          // counter low byte
  b[8] = (b[8] & 0x3f) | 0x80;                 // variant 10xx
  const h = []; for (let i = 0; i < 16; i++) h.push(b[i].toString(16).padStart(2, '0'));
  return h.slice(0, 4).join('') + '-' + h.slice(4, 6).join('') + '-' + h.slice(6, 8).join('') +
         '-' + h.slice(8, 10).join('') + '-' + h.slice(10, 16).join('');
}
/** Milliseconds encoded in a v7 id — free "created at" with no extra field. */
function uuid7Time(id) { return parseInt(String(id).replace(/-/g, '').slice(0, 12), 16); }
/** Short handle shown on cards. The TAIL, not the head: v7 heads are near-identical. */
const shortOf = id => String(id).slice(-6);

/* ---------------------------------------------------------------- state */
// A node is {id:uuidv7, title:str, body:str, render:{layout}, children:[node]}.
// The root is a real node with a real uuid; "top level" just means "child of root".
//
// `render` holds visual arrangement that BELONGS TO THE BUCKET and therefore
// travels with it through export/import — so a tree you reload or paste in looks
// the way you arranged it. Ephemeral per-viewer state (what is collapsed, where
// the camera is) stays in UI below and is saved separately under state.ui.
let S = { version: 3, root: null };
let rootId = null;
const LAYOUTS = ['board', 'list'];

// View state, deliberately kept OUT of the node schema so exported buckets stay clean.
// Canvas and sidebar keep INDEPENDENT collapse sets: collapsing the outline you are
// reading should not reshape the board you are dragging on.
const UI = {
  collapsedCanvas: new Set(), collapsedTree: new Set(), textOpen: new Set(),
  selected: null, zoom: 1, panX: 24, panY: 24, filter: ''
};
const collapsedSet = view => (view === 'tree' ? UI.collapsedTree : UI.collapsedCanvas);

let IDX = new Map();                 // id -> {node, parent, depth, index}
const undos = [], redos = [];
const listeners = [];
let clipboard = null;

/* --------------------------------------------------------------- index */
function reindex() {
  IDX = new Map();
  (function walk(n, p, d) {
    IDX.set(n.id, { node: n, parent: p, depth: d, index: p ? p.children.indexOf(n) : -1 });
    n.children.forEach(c => walk(c, n, d + 1));
  })(S.root, null, 0);
}

/** Canonicalise any id-ish thing: full uuid, unique tail/prefix, 'root', or null. */
function resolve(id) {
  if (id == null || id === 'root' || id === 0 || id === '0') return rootId;
  const s = String(id).toLowerCase();
  if (IDX.has(s)) return s;
  const keys = [...IDX.keys()];
  let m = keys.filter(k => k.endsWith(s));
  if (m.length === 1) return m[0];
  const flat = s.replace(/-/g, '');
  m = keys.filter(k => k.replace(/-/g, '').startsWith(flat));
  if (m.length === 1) return m[0];
  return null;
}
function rec(id) { const k = resolve(id); return k ? IDX.get(k) : null; }
function need(id, what) {
  const r = rec(id);
  if (!r) throw new Error('No such node: ' + id + (what ? ' (' + what + ')' : ''));
  return r;
}
function isDesc(ancestorId, id) {           // is `id` inside the subtree of `ancestorId`?
  const a = resolve(ancestorId);
  let r = rec(id);
  while (r && r.parent) { if (r.parent.id === a) return true; r = IDX.get(r.parent.id); }
  return false;
}

/* ------------------------------------------------------------- history */
function snapshot() {
  return JSON.stringify({ s: S, cc: [...UI.collapsedCanvas], ct: [...UI.collapsedTree],
                          t: [...UI.textOpen], sel: UI.selected });
}
function restore(str) {
  const o = JSON.parse(str);
  S = o.s; rootId = S.root.id;
  UI.collapsedCanvas = new Set(o.cc); UI.collapsedTree = new Set(o.ct);
  UI.textOpen = new Set(o.t); UI.selected = o.sel;
  reindex(); render(); emit('history');
}
function mark() { undos.push(snapshot()); if (undos.length > 120) undos.shift(); redos.length = 0; }
function commit(kind) { reindex(); render(); emit(kind || 'change'); }
function emit(kind) { listeners.forEach(f => { try { f(kind); } catch (e) { console.error(e); } }); }

/* ------------------------------------------------------------ mutation */
function mkNode(title, body, render) {
  const n = { id: uuid7(), title: title == null ? 'Untitled bucket' : String(title),
              body: body == null ? '' : String(body), children: [] };
  const r = shapeRender(render);
  if (r) n.render = r;                       // omitted entirely when default — keeps JSON lean
  return n;
}
/** Normalise a rendering-properties object; returns null when there is nothing to keep. */
function shapeRender(r) {
  if (!r || typeof r !== 'object') return null;
  const out = {};
  if (LAYOUTS.indexOf(r.layout) >= 0) out.layout = r.layout;
  return Object.keys(out).length ? out : null;
}
/** Effective child arrangement: explicit render.layout, else board at the root, list inside. */
function layoutOf(node) {
  return (node.render && node.render.layout) || (node.id === rootId ? 'board' : 'list');
}
function insertAt(parent, node, index) {
  const i = (index == null || index < 0 || index > parent.children.length)
    ? parent.children.length : Math.floor(index);
  parent.children.splice(i, 0, node);
  return i;
}
function detachRaw(id) {                     // splice out of its parent, return the node
  const r = need(id, 'detach');
  if (!r.parent) throw new Error('Cannot detach the root node');
  r.parent.children.splice(r.parent.children.indexOf(r.node), 1);
  return r.node;
}

/* ============================ PUBLIC API ============================== */
const BT = {};
BT.version = 3;
Object.defineProperty(BT, 'ROOT_ID', { get: () => rootId, enumerable: true });
BT.uuid7 = uuid7;
BT.shortId = id => shortOf(need(id, 'shortId').node.id);
BT.resolveId = id => resolve(id);
/** Creation time, decoded straight out of the v7 id. No stored timestamp needed. */
BT.createdAt = id => new Date(uuid7Time(need(id, 'createdAt').node.id));

/* --- read ------------------------------------------------------------ */
BT.getState  = () => clone({ version: S.version, root: S.root,
                             ui: { collapsedCanvas: [...UI.collapsedCanvas],
                                   collapsedTree: [...UI.collapsedTree],
                                   textOpen: [...UI.textOpen],
                                   zoom: UI.zoom, panX: UI.panX, panY: UI.panY } });
BT.get       = id => { const r = rec(id); return r ? clone(r.node) : null; };
BT.exists    = id => !!rec(id);
BT.parent    = id => { const r = need(id); return r.parent ? r.parent.id : null; };
BT.depth     = id => need(id).depth;
BT.count     = () => IDX.size - 1;
BT.children  = id => need(id).node.children.map(c => c.id);

/** Descendants of `id`, limited to relative levels [from..to]. from=1 => direct children. */
BT.descendants = function (id, from, to) {
  from = from == null ? 1 : from; to = to == null ? Infinity : to;
  const base = need(id).depth, out = [];
  (function walk(n) {
    n.children.forEach(c => {
      const rel = IDX.get(c.id).depth - base;
      if (rel >= from && rel <= to) out.push({ id: c.id, short: shortOf(c.id), title: c.title, level: rel, parent: n.id });
      if (rel < to) walk(c);
    });
  })(need(id).node);
  return out;
};

/** Ancestors of `id`, nearest-first, limited to relative levels [from..to]. from=1 => parent. */
BT.ancestors = function (id, from, to) {
  from = from == null ? 1 : from; to = to == null ? Infinity : to;
  const out = []; let r = need(id), lvl = 0;
  while (r.parent) {
    lvl++; r = IDX.get(r.parent.id);
    if (lvl >= from && lvl <= to) out.push({ id: r.node.id, short: shortOf(r.node.id), title: r.node.title, level: lvl });
    if (lvl >= to) break;
  }
  return out;
};

/** Root-to-node id chain. */
BT.path = id => { const a = BT.ancestors(id).map(x => x.id).reverse(); a.push(need(id).node.id); return a; };

/** Substring search over title+body (case-insensitive). Returns light records. */
BT.find = function (query, opts) {
  opts = opts || {}; const q = String(query).toLowerCase();
  const fields = opts.fields || ['title', 'body'], out = [];
  IDX.forEach(r => {
    if (r.node.id === rootId) return;
    if (fields.some(f => String(r.node[f] || '').toLowerCase().includes(q)))
      out.push({ id: r.node.id, short: shortOf(r.node.id), title: r.node.title, level: r.depth, parent: r.parent.id });
  });
  return out;
};

/** Indented text tree — the cheapest way for an agent to see the whole shape. */
BT.outline = function (id, maxBody) {
  const start = need(id == null ? rootId : id), mb = maxBody == null ? 40 : maxBody, lines = [];
  (function walk(n, d) {
    const b = (n.body || '').replace(/\s+/g, ' ').trim();
    lines.push('  '.repeat(d) + (d ? '- ' : '') + '[' + shortOf(n.id) + '] ' + n.title +
      (b ? '  — ' + (b.length > mb ? b.slice(0, mb) + '…' : b) : ''));
    n.children.forEach(c => walk(c, d + 1));
  })(start.node, 0);
  return lines.join('\n');
};

BT.stats = () => ({ nodes: IDX.size - 1, topLevel: S.root.children.length,
  maxDepth: Math.max(0, ...[...IDX.values()].map(r => r.depth)),
  rootId: rootId, selected: UI.selected, undo: undos.length, redo: redos.length });

/* --- create / edit --------------------------------------------------- */
/** create({title,body,render,parentId,index}) -> new id.
 *  parentId omitted => current selection, or root if nothing is selected.
 *  parentId: null / 'root' => explicitly the top level. */
BT.create = function (o) {
  o = o || {};
  const pid = ('parentId' in o) ? resolve(o.parentId)
            : (UI.selected == null ? rootId : UI.selected);
  const p = need(pid, 'create parent').node;
  mark();
  const n = mkNode(o.title, o.body, o.render);
  insertAt(p, n, o.index);
  UI.collapsedCanvas.delete(p.id); UI.collapsedTree.delete(p.id);
  commit('create');
  return n.id;
};

/** update(id, {title?, body?, render?}) -> updated node copy. */
BT.update = function (id, patch) {
  const n = need(id, 'update').node;
  mark();
  if (patch && patch.title != null) n.title = String(patch.title);
  if (patch && patch.body != null) n.body = String(patch.body);
  if (patch && 'render' in patch) {
    const r = shapeRender(patch.render);
    if (r) n.render = r; else delete n.render;
  }
  commit('update');
  return clone(n);
};
BT.setTitle = (id, t) => BT.update(id, { title: t });
BT.setBody  = (id, b) => BT.update(id, { body: b });

/* --- delete ---------------------------------------------------------- */
/** remove(id, {mode})  mode: 'subtree' (default, deletes children too) | 'promote'
 *  (children are spliced into the removed node's slot in its parent).
 *  Returns the array of deleted ids. Always leaves a valid tree. */
BT.remove = function (id, opts) {
  const r = need(id, 'remove');
  if (r.node.id === rootId) throw new Error('Cannot delete the root node');
  const mode = (opts && opts.mode) || 'subtree';
  const killed = mode === 'promote' ? [r.node.id]
    : [r.node.id].concat(BT.descendants(r.node.id).map(x => x.id));
  mark();
  const parent = r.parent, at = parent.children.indexOf(r.node);
  parent.children.splice(at, 1);
  if (mode === 'promote') parent.children.splice(at, 0, ...r.node.children);
  killed.forEach(k => { UI.collapsedCanvas.delete(k); UI.collapsedTree.delete(k); UI.textOpen.delete(k); });
  if (killed.includes(UI.selected)) UI.selected = null;
  commit('remove');
  return killed;
};

/* --- move ------------------------------------------------------------ */
/** move(id, parentId, index?) — detaches from its current parent and inserts under
 *  parentId at index (default: append). Rejects cycles. parentId null => root. */
BT.move = function (id, parentId, index) {
  const src = need(id, 'move').node.id;
  const dst = need(parentId, 'move target').node.id;
  if (src === rootId) throw new Error('Cannot move the root node');
  if (src === dst) throw new Error('Cannot move a node into itself');
  if (isDesc(src, dst)) throw new Error('Cannot move ' + shortOf(src) + ' into its own descendant ' + shortOf(dst));
  mark();
  const node = detachRaw(src);
  const at = insertAt(IDX.get(dst).node, node, index);
  UI.collapsedCanvas.delete(dst); UI.collapsedTree.delete(dst);
  commit('move');
  return { id: src, parent: dst, index: at };
};

/** detach(id) — pull a node out of its parent and park it at the top level. */
BT.detach = function (id) {
  const r = need(id, 'detach');
  if (r.parent && r.parent.id === rootId) return { id: r.node.id, parent: rootId, index: r.index };
  return BT.move(r.node.id, rootId);
};

/** reorder(id, index) — reposition among current siblings. */
BT.reorder = (id, index) => BT.move(id, BT.parent(id), index);

/** sortChildren(id, key, dir) — key: 'created' | 'title' | 'children'.
 *  'created' works by plain id sort, which is exactly why the ids are v7. */
BT.sortChildren = function (id, key, dir) {
  const n = need(id, 'sort').node, d = dir === 'desc' ? -1 : 1;
  key = key || 'created';
  const cmp = {
    created: (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0),
    title: (a, b) => a.title.localeCompare(b.title),
    children: (a, b) => a.children.length - b.children.length
  }[key];
  if (!cmp) throw new Error("sortChildren: key must be 'created', 'title' or 'children'");
  mark();
  n.children.sort((a, b) => cmp(a, b) * d);
  commit('sort');
  return n.children.map(c => c.id);
};

/** duplicate(id) — deep copy next to the original, with fresh ids. */
BT.duplicate = function (id) {
  const r = need(id, 'duplicate');
  if (r.node.id === rootId) throw new Error('Cannot duplicate the root node');
  const copy = reassign(clone(r.node));
  mark();
  insertAt(r.parent, copy, r.parent.children.indexOf(r.node) + 1);
  commit('duplicate');
  return copy.id;
};

/* --- import / export -------------------------------------------------- */
function reassign(node) {                    // fresh uuids for a whole detached subtree
  (function walk(n) { n.id = uuid7(); n.children.forEach(walk); })(node);
  return node;
}
function coerce(raw) {                       // accept: node | [nodes] | full state | {root:…}
  const v = typeof raw === 'string' ? JSON.parse(raw) : raw;
  if (Array.isArray(v)) return v.map(shape);
  if (v && v.root) return (v.root.children || []).map(shape);
  if (v && (v.title != null || v['title-text'] != null || v.children)) return [shape(v)];
  throw new Error('Unrecognised JSON: expected a node, an array of nodes, or a state object');
}
function shape(n) {                          // normalise one incoming node (ids kept if valid)
  if (!n || typeof n !== 'object') throw new Error('Node is not an object');
  const out = {
    id: (typeof n.id === 'string' && UUID_RE.test(n.id)) ? n.id.toLowerCase() : null,
    title: n.title != null ? String(n.title) : (n['title-text'] != null ? String(n['title-text']) : 'Untitled'),
    body: n.body != null ? String(n.body) : (n['body-text'] != null ? String(n['body-text']) : ''),
    children: (n.children || []).map(shape)
  };
  const r = shapeRender(n.render || n['rendering-properties']);
  if (r) out.render = r;
  return out;
}
/** Fill in missing ids and rewrite any that collide with the live tree or each other. */
function settleIds(nodes, taken) {
  let remapped = 0;
  nodes.forEach(function walk(n) {
    if (!n.id || taken.has(n.id)) { if (n.id) remapped++; n.id = uuid7(); }
    taken.add(n.id);
    n.children.forEach(walk);
  });
  return remapped;
}

/** exportNode(id) -> clean {id,title,body,children} subtree (no view state). */
BT.exportNode = id => clone(need(id, 'export').node);

/** importJSON(json, parentId?, index?) -> new top-level ids.
 *  Incoming uuids are PRESERVED when they are valid and free, and regenerated only
 *  on collision — so a subtree can travel between workspaces keeping its identity,
 *  while pasting the same subtree twice can never corrupt the tree. */
BT.importJSON = function (json, parentId, index) {
  const nodes = coerce(json);
  const pid = ('undefined' === typeof parentId) ? (UI.selected == null ? rootId : UI.selected) : resolve(parentId);
  const p = need(pid, 'import target').node;
  const remapped = settleIds(nodes, new Set(IDX.keys()));
  mark();
  const ids = [];
  nodes.forEach((n, k) => { ids.push(n.id); insertAt(p, n, index == null ? null : index + k); });
  UI.collapsedCanvas.delete(p.id); UI.collapsedTree.delete(p.id);
  commit('import');
  BT.lastImport = { ids: ids, remapped: remapped, into: p.id };
  return ids;
};

/** setState(json) — replace EVERYTHING. Accepts what getState() produced. */
BT.setState = function (json) {
  const v = typeof json === 'string' ? JSON.parse(json) : json;
  const src = (v && v.root) ? v.root : { title: 'Workspace', children: coerce(v) };
  mark();
  const kids = (src.children || []).map(shape);
  const rid = (typeof src.id === 'string' && UUID_RE.test(src.id)) ? src.id.toLowerCase() : uuid7();
  settleIds(kids, new Set([rid]));
  S = { version: 3, root: { id: rid, title: String(src.title || 'Workspace'), body: '', children: kids } };
  rootId = rid;
  // Root layout: from its own render block, or the legacy top-level ui.layout field.
  const rootRender = shapeRender(src.render || src['rendering-properties'] ||
                                 (v && v.ui && v.ui.layout ? { layout: v.ui.layout } : null));
  if (rootRender) S.root.render = rootRender;
  UI.collapsedCanvas = new Set(); UI.collapsedTree = new Set();
  UI.textOpen = new Set(); UI.selected = null;
  const u = v && v.ui;
  if (u) {
    if (Array.isArray(u.collapsed)) {                       // v2 states had one shared set
      UI.collapsedCanvas = new Set(u.collapsed); UI.collapsedTree = new Set(u.collapsed);
    }
    if (Array.isArray(u.collapsedCanvas)) UI.collapsedCanvas = new Set(u.collapsedCanvas);
    if (Array.isArray(u.collapsedTree)) UI.collapsedTree = new Set(u.collapsedTree);
    if (Array.isArray(u.textOpen)) UI.textOpen = new Set(u.textOpen);
    if (typeof u.zoom === 'number') UI.zoom = u.zoom;
    if (typeof u.panX === 'number') UI.panX = u.panX;
    if (typeof u.panY === 'number') UI.panY = u.panY;
  }
  commit('setState'); applyTransform();
  return BT.stats();
};
BT.toJSON = pretty => JSON.stringify(BT.getState(), null, pretty === false ? 0 : 2);
BT.clear = function () { mark(); S.root.children = []; UI.selected = null; commit('clear'); };

/* --- integrity -------------------------------------------------------- */
/** validate() -> {ok, errors[], warnings[]}. Cheap invariant check; run after imports. */
BT.validate = function () {
  const errors = [], warnings = [], seen = new Set();
  (function walk(n, d) {
    if (typeof n.id !== 'string' || !n.id) errors.push('missing/invalid id: ' + JSON.stringify(n.id));
    else {
      if (seen.has(n.id)) errors.push('duplicate id ' + n.id); else seen.add(n.id);
      if (!UUID_RE.test(n.id)) errors.push('id is not a UUID: ' + n.id);
      else if (n.id[14] !== '7') warnings.push('id ' + shortOf(n.id) + ' is not version 7 (not time-sortable)');
    }
    if (typeof n.title !== 'string') errors.push(shortOf(n.id) + ' title is not a string');
    if (typeof n.body !== 'string') errors.push(shortOf(n.id) + ' body is not a string');
    if (n.render && LAYOUTS.indexOf(n.render.layout) < 0)
      errors.push(shortOf(n.id) + ' render.layout is not board|list: ' + JSON.stringify(n.render.layout));
    if (!Array.isArray(n.children)) { errors.push(shortOf(n.id) + ' children is not an array'); return; }
    if (d > 60) { errors.push(shortOf(n.id) + ' depth > 60 (possible cycle)'); return; }
    n.children.forEach(c => walk(c, d + 1));
  })(S.root, 0);
  if (S.root.id !== rootId) errors.push('rootId out of sync with state.root.id');
  [...UI.collapsedCanvas].concat([...UI.collapsedTree]).forEach(i => {
    if (!seen.has(i)) warnings.push('stale collapsed id ' + shortOf(i));
  });
  return { ok: errors.length === 0, errors: errors, warnings: warnings };
};

/* --- history / clipboard ---------------------------------------------- */
BT.undo = () => { if (!undos.length) return false; redos.push(snapshot()); restore(undos.pop()); return true; };
BT.redo = () => { if (!redos.length) return false; undos.push(snapshot()); restore(redos.pop()); return true; };
BT.cut   = id => { const n = BT.exportNode(id); clipboard = n; BT.remove(n.id); return n.id; };
BT.copy  = id => { clipboard = BT.exportNode(id); return clipboard.id; };
BT.paste = (parentId, index) => clipboard ? BT.importJSON(clipboard, parentId, index) : [];

/* --- view ------------------------------------------------------------- */
BT.select = function (id) {
  UI.selected = id == null ? null : need(id, 'select').node.id;
  render(); emit('select'); return UI.selected;
};
BT.selected     = () => UI.selected;

/* Collapse is per-VIEW: 'canvas' (default), 'tree' (the sidebar), or 'both'.
   The two views are independent on purpose — folding the outline you are reading
   should not reshape the board you are dragging on. */
const views = v => (v === 'both' ? ['canvas', 'tree'] : [v === 'tree' ? 'tree' : 'canvas']);
BT.collapse = function (id, view) {
  const k = need(id, 'collapse').node.id;
  views(view).forEach(v => collapsedSet(v).add(k)); render(); return true;
};
BT.expand = function (id, view) {
  const k = need(id, 'expand').node.id;
  views(view).forEach(v => collapsedSet(v).delete(k)); render(); return true;
};
BT.toggleCollapse = function (id, view) {
  const k = need(id, 'toggle').node.id;
  return collapsedSet(view === 'tree' ? 'tree' : 'canvas').has(k) ? BT.expand(k, view) : BT.collapse(k, view);
};
BT.collapseAll = function (view) {
  views(view).forEach(v => IDX.forEach(r => {
    if (r.node.id !== rootId && r.node.children.length) collapsedSet(v).add(r.node.id);
  }));
  render();
};
BT.expandAll = function (view) { views(view).forEach(v => collapsedSet(v).clear()); render(); };
BT.isCollapsed = (id, view) => collapsedSet(view === 'tree' ? 'tree' : 'canvas').has(need(id).node.id);
BT.expandText   = id => { UI.textOpen.add(need(id).node.id); render(); };
BT.collapseText = id => { UI.textOpen.delete(need(id).node.id); render(); };

/** setLayout(id, 'board'|'list') — how THIS bucket arranges its children.
 *  Stored on the node under `render`, so it survives export/import. */
BT.setLayout = function (id, mode) {
  const n = need(id, 'setLayout').node;
  if (LAYOUTS.indexOf(mode) < 0) throw new Error("setLayout: mode must be 'board' or 'list'");
  mark();
  n.render = Object.assign({}, n.render, { layout: mode });
  commit('layout');
  return mode;
};
BT.getLayout    = id => layoutOf(need(id, 'getLayout').node);
BT.toggleLayout = id => BT.setLayout(id, BT.getLayout(id) === 'board' ? 'list' : 'board');
BT.setZoom      = z => { UI.zoom = Math.min(3, Math.max(0.15, Number(z))); applyTransform(); return UI.zoom; };
BT.zoomBy       = f => BT.setZoom(UI.zoom * f);
BT.pan          = (x, y) => { UI.panX = x; UI.panY = y; applyTransform(); return { x: UI.panX, y: UI.panY }; };
BT.resetView    = () => { UI.zoom = 1; UI.panX = 24; UI.panY = 24; applyTransform(); };
BT.fitView      = fit;
BT.focusNode    = focusNode;
BT.onChange     = fn => { listeners.push(fn); return () => listeners.splice(listeners.indexOf(fn), 1); };

BT.help = function () {
  const h = {
    '— ids —': 'UUIDv7 strings; any id argument also accepts the 6-char tail or "root"',
    'ROOT_ID / shortId(id) / createdAt(id)': 'root uuid / display handle / creation Date from the id',
    '— read —': '',
    'getState()': 'full state incl. view flags (deep copy)',
    'get(id)': 'one node (deep copy) or null',
    'outline(id?, maxBody?)': 'indented text tree — best first look',
    'children(id)': 'direct child ids',
    'descendants(id, from=1, to=Inf)': 'flat list of {id,short,title,level,parent} within relative levels',
    'ancestors(id, from=1, to=Inf)': 'nearest-first list of {id,short,title,level}',
    'path(id)': 'root-to-node id chain',
    'parent(id) / depth(id) / exists(id) / count()': 'scalars',
    'find(text, {fields})': 'substring search over title+body',
    'stats() / validate()': 'summary / invariant check {ok,errors,warnings}',
    '— write —': '',
    'create({title,body,render,parentId,index})': 'new bucket -> id (parentId defaults to selection)',
    'update(id, {title,body,render})': 'edit; also setTitle(id,t), setBody(id,b)',
    'remove(id, {mode})': "delete; mode 'subtree' (default) or 'promote' (children move up) -> deleted ids",
    'move(id, parentId, index?)': 'reparent + reorder in one call; rejects cycles',
    'detach(id)': 'pull out of its parent to the top level',
    'reorder(id, index)': 'reposition among siblings',
    'sortChildren(id, key, dir)': "key 'created' | 'title' | 'children'",
    'duplicate(id) / clear()': 'deep copy beside the original / delete every bucket',
    '— io —': '',
    'exportNode(id)': 'clean subtree JSON',
    'importJSON(json, parentId?, index?)': 'insert node/array/state; ids kept unless they collide -> new ids',
    'setState(json) / toJSON()': 'replace everything / serialise everything',
    'cut(id) / copy(id) / paste(parentId, index?)': 'internal clipboard',
    'undo() / redo()': 'snapshot history (120 deep)',
    '— view —': '',
    'select(id) / selected()': 'selection drives default create parent',
    'collapse(id, view) / expand(id, view) / toggleCollapse(id, view)': "view: 'canvas' (default) | 'tree' | 'both' — the two views collapse independently",
    'collapseAll(view) / expandAll(view) / isCollapsed(id, view)': 'same view scoping',
    'expandText(id) / collapseText(id)': 'un-clamp long body text',
    'setZoom(z) / zoomBy(f) / pan(x,y) / fitView() / resetView()': 'viewport',
    'focusNode(id)': 'centre the viewport on a node',
    'dropTargetAt(x, y, excludeId?)': 'what a drop at that screen point would do -> {parentId,index} | null',
    '— rendering properties (stored ON the node, survive export/import) —': '',
    'setLayout(id, "board"|"list")': 'how THIS bucket arranges its children: row or column',
    'getLayout(id) / toggleLayout(id)': 'effective layout (root defaults to board, nested to list)',
    'onChange(fn)': 'subscribe to mutations -> unsubscribe fn'
  };
  if (console.table) console.table(h);
  return h;
};
window.BT = BT;

/* ========================= RENDERING ================================== */
const world = $('#world'), canvas = $('#canvas'), viewport = $('#viewport'), tree = $('#tree');

// Blur fix, part 2. During a gesture we WANT the compositor layer (smooth, cheap).
// The moment the gesture stops we drop the hint, which makes Chrome throw away the
// stale bitmap and re-rasterise the text at the scale it is actually displayed at.
// Pan is snapped to whole pixels at the same moment so glyphs land on the pixel grid.
let rasterTimer = null;
function applyTransform() {
  world.style.willChange = 'transform';
  world.style.transform = 'translate(' + UI.panX + 'px,' + UI.panY + 'px) scale(' + UI.zoom + ')';
  $('#zoomlabel').textContent = Math.round(UI.zoom * 100) + '%';
  clearTimeout(rasterTimer);
  rasterTimer = setTimeout(settleRaster, 180);
}
function settleRaster() {
  UI.panX = Math.round(UI.panX); UI.panY = Math.round(UI.panY);
  world.style.transform = 'translate(' + UI.panX + 'px,' + UI.panY + 'px) scale(' + UI.zoom + ')';
  world.style.willChange = 'auto';
}
BT.settleRaster = settleRaster;                // exposed so tests can skip the debounce

function nodeEl(n, depth) {
  const lay = layoutOf(n);
  const el = document.createElement('div');
  el.className = 'node' + (UI.collapsedCanvas.has(n.id) ? ' collapsed' : '') +
                 (UI.selected === n.id ? ' sel' : '') + (UI.textOpen.has(n.id) ? ' tx' : '');
  el.dataset.id = n.id; el.dataset.short = shortOf(n.id);
  el.dataset.depth = Math.min(depth, 5); el.dataset.layout = lay;

  const head = document.createElement('div');
  head.className = 'node-head';
  head.innerHTML =
    '<span class="grip">⋮⋮</span>' +
    '<span class="idb" data-act="copyid" title="Click to copy the full UUID">' + shortOf(n.id) + '</span>' +
    '<div class="title" contenteditable="plaintext-only" data-field="title" data-ph="Untitled"></div>' +
    (n.children.length ? '<span class="badge-count">' + n.children.length + '</span>' : '') +
    '<button class="hbtn" data-act="layout" title="Children are arranged ' +
      (lay === 'board' ? 'horizontally — click for vertical' : 'vertically — click for horizontal') +
      '">' + (lay === 'board' ? '⇄' : '⇵') + '</button>' +
    '<button class="hbtn" data-act="collapse" title="Collapse / expand on the canvas">' +
      (UI.collapsedCanvas.has(n.id) ? '▸' : '▾') + '</button>' +
    '<button class="hbtn del" data-act="delete" title="Delete this bucket">✕</button>';
  $('.title', head).textContent = n.title;
  el.appendChild(head);

  const bw = document.createElement('div');
  bw.className = 'body-wrap';
  bw.innerHTML = '<div class="body" contenteditable="plaintext-only" data-field="body" ' +
                 'data-ph="Click to add text…"></div>' +
                 '<button class="more" data-act="more">' +
                 (UI.textOpen.has(n.id) ? '▴ show less' : '▾ show more') + '</button>';
  $('.body', bw).textContent = n.body;
  el.appendChild(bw);

  const kids = document.createElement('div');
  kids.className = 'children-area' + (lay === 'board' ? ' row' : '');
  kids.dataset.parent = n.id;
  if (!n.children.length) kids.innerHTML = '<span class="empty-hint">empty — drop buckets here</span>';
  n.children.forEach(c => kids.appendChild(nodeEl(c, depth + 1)));
  el.appendChild(kids);

  const foot = document.createElement('div');
  foot.className = 'node-foot';
  foot.innerHTML = '<button data-act="addchild">+ child</button>' +
                   '<button data-act="dup">duplicate</button>' +
                   (n.children.length > 1 ? '<button data-act="sorttitle">sort A→Z</button>' +
                                            '<button data-act="sortnew">sort by age</button>' : '');
  el.appendChild(foot);
  return el;
}

function render() {
  const keep = captureFocus();
  canvas.dataset.parent = rootId;
  canvas.className = 'children-area' + (layoutOf(S.root) === 'board' ? ' row' : '');
  canvas.innerHTML = '';
  if (!S.root.children.length)
    canvas.innerHTML = '<span class="empty-hint">No buckets yet — press “+ Bucket”.</span>';
  S.root.children.forEach(c => canvas.appendChild(nodeEl(c, 1)));
  renderTree();
  renderStatus();
  clampPass();
  restoreFocus(keep);
  applyFilter();
}

function clampPass() {                        // reveal "show more" only where text is truncated
  $$('.node', canvas).forEach(el => {
    const b = $('.body', el);
    el.classList.toggle('clamped', !el.classList.contains('tx') && b.scrollHeight > b.clientHeight + 1);
  });
}

function renderTree() {
  const frag = document.createDocumentFragment();
  (function walk(n, d) {
    n.children.forEach(c => {
      const row = document.createElement('div');
      row.className = 'trow' + (UI.selected === c.id ? ' sel' : '');
      row.dataset.id = c.id;
      row.style.paddingLeft = (4 + d * 14) + 'px';
      const has = c.children.length > 0;
      row.innerHTML = '<span class="chev' + (has ? '' : ' leaf') + '" data-act="chev">' +
          (has ? (UI.collapsedTree.has(c.id) ? '▶' : '▼') : '•') + '</span>' +
        '<span class="rid">' + shortOf(c.id) + '</span><span class="rt"></span>' +
        (has ? '<span class="rc">(' + c.children.length + ')</span>' : '');
      $('.rt', row).textContent = c.title;
      frag.appendChild(row);
      if (!UI.collapsedTree.has(c.id)) walk(c, d + 1);
    });
  })(S.root, 0);
  tree.innerHTML = ''; tree.appendChild(frag);
}

function renderStatus() {
  const s = BT.stats();
  $('#status').innerHTML =
    '<span>' + s.nodes + ' buckets</span><span>depth ' + s.maxDepth + '</span>' +
    '<span>' + (s.selected == null ? 'none selected' : 'selected ' + shortOf(s.selected)) + '</span>';
  $('#b-layout').textContent = 'Layout: ' + (layoutOf(S.root) === 'board' ? 'Board' : 'List');
}

function applyFilter() {
  const q = UI.filter.trim().toLowerCase();
  $$('.trow', tree).forEach(r => r.classList.remove('dim', 'match'));
  $$('.node', canvas).forEach(n => n.classList.remove('hit'));
  if (!q) return;
  const hits = new Set(BT.find(q).map(x => x.id));
  const byId = resolve(q.replace(/^#/, ''));
  if (byId && byId !== rootId) hits.add(byId);
  $$('.trow', tree).forEach(r => {
    const id = r.dataset.id;
    r.classList.toggle('match', hits.has(id));
    if (!hits.has(id)) r.classList.add('dim');
  });
  hits.forEach(id => {
    const el = canvas.querySelector('.node[data-id="' + id + '"]');
    if (el) el.classList.add('hit');
  });
}

/* --- keep the caret alive across full re-renders ---------------------- */
function captureFocus() {
  const a = document.activeElement;
  if (!a || !a.isContentEditable) return null;
  const n = a.closest('.node'); if (!n) return null;
  return { id: n.dataset.id, field: a.dataset.field };
}
function restoreFocus(k) {
  if (!k) return;
  const el = canvas.querySelector('.node[data-id="' + k.id + '"] [data-field="' + k.field + '"]');
  if (!el) return;
  el.focus();
  const r = document.createRange(); r.selectNodeContents(el); r.collapse(false);
  const s = getSelection(); s.removeAllRanges(); s.addRange(r);
}

/* ========================= INTERACTION ================================ */

/* --- inline text editing ---------------------------------------------- */
// Typing must NOT trigger a full re-render (it would nuke the caret), so we write
// straight to the model and patch just the sidebar label. Undo is snapshotted on
// focus and pushed on blur, so one edit session = one undo step, not one per key.
let editSnap = null;
canvas.addEventListener('focusin', e => {
  if (e.target.dataset && e.target.dataset.field) editSnap = snapshot();
});
canvas.addEventListener('input', e => {
  const f = e.target.dataset && e.target.dataset.field; if (!f) return;
  const id = e.target.closest('.node').dataset.id;
  IDX.get(id).node[f] = e.target.textContent;
  if (f === 'title') {
    const t = tree.querySelector('.trow[data-id="' + id + '"] .rt');
    if (t) t.textContent = e.target.textContent;
  }
});
canvas.addEventListener('focusout', e => {
  const f = e.target.dataset && e.target.dataset.field; if (!f || !editSnap) return;
  if (editSnap !== snapshot()) { undos.push(editSnap); redos.length = 0; emit('update'); }
  editSnap = null; clampPass();
});
canvas.addEventListener('keydown', e => {
  if (e.target.dataset && e.target.dataset.field === 'title' && e.key === 'Enter') { e.preventDefault(); e.target.blur(); }
  if (e.key === 'Escape' && e.target.isContentEditable) e.target.blur();
});

/* --- clicks ------------------------------------------------------------ */
canvas.addEventListener('click', e => {
  const btn = e.target.closest('[data-act]');
  const nodeDiv = e.target.closest('.node');
  if (btn && nodeDiv) {
    const id = nodeDiv.dataset.id;
    switch (btn.dataset.act) {
      case 'collapse':  return BT.toggleCollapse(id, 'canvas');
      case 'layout':    return BT.toggleLayout(id);
      case 'copyid':    return copyText(id, 'Copied ' + id);
      case 'delete': {
        const gone = BT.remove(id);
        return toast('Deleted ' + shortOf(id) + (gone.length > 1 ? ' and ' + (gone.length - 1) + ' nested' : ''), 'Undo', BT.undo);
      }
      case 'addchild':  return BT.select(BT.create({ parentId: id }));
      case 'dup':       return BT.select(BT.duplicate(id));
      case 'more':      return UI.textOpen.has(id) ? BT.collapseText(id) : BT.expandText(id);
      case 'sorttitle': BT.sortChildren(id, 'title'); return toast('Sorted children A→Z', 'Undo', BT.undo);
      case 'sortnew':   BT.sortChildren(id, 'created'); return toast('Sorted children oldest→newest', 'Undo', BT.undo);
    }
  }
  if (e.target.isContentEditable) return;
  if (nodeDiv) BT.select(nodeDiv.dataset.id);
  else if (e.target === canvas) BT.select(null);
});

tree.addEventListener('click', e => {
  const row = e.target.closest('.trow'); if (!row) return;
  const id = row.dataset.id;
  if (e.target.closest('[data-act="chev"]')) return BT.toggleCollapse(id, 'tree');
  BT.select(id); focusNode(id);
});

/* --- drag & drop ------------------------------------------------------- */
// Pointer events (not HTML5 DnD): HTML5 drag images and drop coordinates behave
// badly inside a CSS `transform: scale()`. elementFromPoint respects transforms
// natively, so hit-testing stays correct at every zoom level.
let drag = null, hoverTimer = null, hoverId = null;

canvas.addEventListener('pointerdown', e => {
  if (e.button !== 0) return;
  const head = e.target.closest('.node-head');
  if (!head || e.target.closest('button') || e.target.closest('.idb') || e.target.isContentEditable) return;
  const el = head.closest('.node');
  drag = { id: el.dataset.id, el: el, x0: e.clientX, y0: e.clientY, live: false, target: null };
  canvas.setPointerCapture(e.pointerId);
});

canvas.addEventListener('pointermove', e => {
  if (!drag) return;
  if (!drag.live) {
    if (Math.abs(e.clientX - drag.x0) + Math.abs(e.clientY - drag.y0) < 5) return;
    drag.live = true;
    drag.el.classList.add('dragging');
    const g = document.createElement('div');
    g.id = 'ghost';
    g.textContent = shortOf(drag.id) + '  ' + IDX.get(drag.id).node.title;
    document.body.appendChild(g);
    drag.ghost = g;
  }
  drag.ghost.style.left = (e.clientX + 12) + 'px';
  drag.ghost.style.top = (e.clientY + 12) + 'px';
  drag.target = resolveDrop(e.clientX, e.clientY);
  paintDrop(drag.target);
  autoExpandHover(e.clientX, e.clientY);
  edgePan(e.clientX, e.clientY);
});

function endDrag() {
  if (!drag) return;
  const d = drag; drag = null;
  clearTimeout(hoverTimer); hoverTimer = null; hoverId = null;
  if (d.ghost) d.ghost.remove();
  d.el.classList.remove('dragging');
  clearDrop();
  if (d.live && d.target) {
    try { BT.move(d.id, d.target.parentId, d.target.index); }
    catch (err) { toast(err.message); }
  } else if (!d.live) { BT.select(d.id); }
}
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);

/** Which container is under this viewport point, and at what index would a drop land?
 *  `excludeId` is the node being dragged: it is skipped when measuring, and any
 *  target inside its own subtree is refused so a drag can never create a cycle. */
function computeDrop(x, y, excludeId) {
  const el = document.elementFromPoint(x, y);
  if (!el) return null;
  const area = el.closest('.children-area');
  if (!area) return null;
  const parentId = area.dataset.parent;
  if (excludeId && (parentId === excludeId || isDesc(excludeId, parentId))) return null;
  const kids = $$(':scope > .node', area).filter(k => k.dataset.id !== excludeId);
  const horiz = area.classList.contains('row');
  let index = kids.length;
  for (let i = 0; i < kids.length; i++) {
    const r = kids[i].getBoundingClientRect();
    if ((horiz ? x : y) < (horiz ? r.left + r.width / 2 : r.top + r.height / 2)) { index = i; break; }
  }
  return { parentId: parentId, index: index, area: area, before: kids[index] || null };
}
function resolveDrop(x, y) { return computeDrop(x, y, drag.id); }

/** dropTargetAt(x, y, excludeId?) -> {parentId, index} | null.
 *  Answers "what would a drop at this screen point do?" without dropping anything —
 *  the same code path the real drag uses, so agents can aim before they act. */
BT.dropTargetAt = function (x, y, excludeId) {
  const r = computeDrop(x, y, excludeId == null ? null : need(excludeId, 'dropTargetAt').node.id);
  return r ? { parentId: r.parentId, index: r.index } : null;
};
function clearDrop() {
  const l = $('.drop-line'); if (l) l.remove();
  $$('.children-area.drop-ok').forEach(a => a.classList.remove('drop-ok'));
}
function paintDrop(t) {
  clearDrop();
  if (!t) return;
  t.area.classList.add('drop-ok');
  const line = document.createElement('div');
  line.className = 'drop-line';
  t.area.insertBefore(line, t.before);
}
function autoExpandHover(x, y) {              // hovering a collapsed bucket opens it
  const el = document.elementFromPoint(x, y);
  const n = el && el.closest('.node');
  const id = n ? n.dataset.id : null;
  if (id === hoverId) return;
  hoverId = id; clearTimeout(hoverTimer);
  if (id && UI.collapsedCanvas.has(id) && id !== drag.id)
    hoverTimer = setTimeout(() => { UI.collapsedCanvas.delete(id); render(); }, 600);
}
function edgePan(x, y) {
  const r = viewport.getBoundingClientRect(), m = 60, step = 14;
  let dx = 0, dy = 0;
  if (x < r.left + m) dx = step; else if (x > r.right - m) dx = -step;
  if (y < r.top + m) dy = step; else if (y > r.bottom - m) dy = -step;
  if (dx || dy) { UI.panX += dx; UI.panY += dy; applyTransform(); }
}

/* --- pan & zoom -------------------------------------------------------- */
let pan = null;
viewport.addEventListener('pointerdown', e => {
  const onNode = e.target.closest('.node');
  if (e.button === 1 || (e.button === 0 && !onNode)) {
    pan = { x: e.clientX, y: e.clientY, px: UI.panX, py: UI.panY };
    viewport.classList.add('panning');
    viewport.setPointerCapture(e.pointerId);
    e.preventDefault();
  }
});
viewport.addEventListener('pointermove', e => {
  if (!pan) return;
  UI.panX = pan.px + (e.clientX - pan.x); UI.panY = pan.py + (e.clientY - pan.y);
  applyTransform();
});
['pointerup', 'pointercancel'].forEach(ev =>
  viewport.addEventListener(ev, () => { pan = null; viewport.classList.remove('panning'); }));

viewport.addEventListener('wheel', e => {
  e.preventDefault();
  if (e.ctrlKey || e.metaKey) {
    const r = viewport.getBoundingClientRect();
    const cx = e.clientX - r.left, cy = e.clientY - r.top;
    const z0 = UI.zoom, z1 = Math.min(3, Math.max(0.15, z0 * (e.deltaY < 0 ? 1.12 : 1 / 1.12)));
    // keep the point under the cursor pinned while scaling
    UI.panX = cx - (cx - UI.panX) * (z1 / z0);
    UI.panY = cy - (cy - UI.panY) * (z1 / z0);
    UI.zoom = z1;
  } else {
    UI.panX -= e.shiftKey ? e.deltaY : e.deltaX;
    UI.panY -= e.shiftKey ? 0 : e.deltaY;
  }
  applyTransform();
}, { passive: false });

function fit() {
  const r = viewport.getBoundingClientRect();
  const c = canvas.getBoundingClientRect();
  const w = c.width / UI.zoom, h = c.height / UI.zoom;
  if (!w || !h) return;
  UI.zoom = Math.min(3, Math.max(0.15, Math.min((r.width - 48) / w, (r.height - 48) / h)));
  UI.panX = 24; UI.panY = 24;
  applyTransform();
}
function focusNode(id) {
  const el = canvas.querySelector('.node[data-id="' + resolve(id) + '"]');
  if (!el) return false;
  const r = viewport.getBoundingClientRect(), b = el.getBoundingClientRect();
  UI.panX += (r.left + r.width / 2) - (b.left + Math.min(b.width, 300) / 2);
  UI.panY += (r.top + 90) - b.top;
  applyTransform();
  return true;
}

/* --- keyboard ---------------------------------------------------------- */
document.addEventListener('keydown', e => {
  if (e.target.isContentEditable || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
  const k = e.key.toLowerCase(), sel = UI.selected, mod = e.ctrlKey || e.metaKey;
  if (mod && k === 'z') { e.preventDefault(); return e.shiftKey ? BT.redo() : BT.undo(); }
  if (mod && k === 'y') { e.preventDefault(); return BT.redo(); }
  if (mod && k === 'x' && sel) { e.preventDefault(); BT.cut(sel); return toast('Cut ' + shortOf(sel)); }
  if (mod && k === 'c' && sel) { e.preventDefault(); BT.copy(sel); return toast('Copied ' + shortOf(sel)); }
  if (mod && k === 'v') { e.preventDefault(); const ids = BT.paste(sel == null ? rootId : sel); return ids.length && BT.select(ids[0]); }
  if (k === 'delete' || k === 'backspace') {
    if (!sel) return;
    e.preventDefault(); const gone = BT.remove(sel);
    return toast('Deleted ' + shortOf(gone[0]) + (gone.length > 1 ? ' +' + (gone.length - 1) : ''), 'Undo', BT.undo);
  }
  if (k === 'escape') return BT.select(null);
  if (k === 'n' && !mod) return BT.select(BT.create({ parentId: sel == null ? rootId : sel }));
  if (k === ' ' && sel) { e.preventDefault(); return BT.toggleCollapse(sel, 'canvas'); }
});

/* --- toolbar ----------------------------------------------------------- */
$('#b-new').onclick = () => { const id = BT.create({ parentId: null }); BT.select(id); focusNode(id); };
$('#b-child').onclick = () => {
  if (UI.selected == null) return toast('Select a bucket first');
  BT.select(BT.create({ parentId: UI.selected }));
};
$('#b-undo').onclick = () => BT.undo() || toast('Nothing to undo');
$('#b-redo').onclick = () => BT.redo() || toast('Nothing to redo');
$('#b-zin').onclick = () => BT.zoomBy(1.15);
$('#b-zout').onclick = () => BT.zoomBy(1 / 1.15);
$('#b-fit').onclick = fit;
$('#b-reset').onclick = BT.resetView;
$('#b-layout').onclick = () => BT.toggleLayout(rootId);
$('#b-exp').onclick = () => BT.expandAll('tree');          // sidebar buttons: sidebar only
$('#b-col').onclick = () => BT.collapseAll('tree');
$('#b-exp-canvas').onclick = () => BT.expandAll('canvas'); // toolbar buttons: canvas only
$('#b-col-canvas').onclick = () => BT.collapseAll('canvas');
$('#b-wipe').onclick = () => openModal('wipe');
$('#filter').oninput = e => { UI.filter = e.target.value; applyFilter(); };
$('#b-copy').onclick = $('#b-copy2').onclick = () => openModal('export');
$('#b-load').onclick = $('#b-load2').onclick = () => openModal('state');
$('#b-addjson').onclick = () => openModal('add');
$('#b-demo').onclick = () => { BT.setState(DEMO); fit(); };

/* --- modal ------------------------------------------------------------- */
let mMode = 'export';
function openModal(mode) {
  mMode = mode;
  const t = $('#mtitle'), s = $('#msub'), ta = $('#mtext');
  $('#merr').textContent = '';
  $('#m-ok').className = 'pri';
  if (mode === 'export') {
    t.textContent = 'State as JSON'; s.textContent = 'the whole workspace — copy it somewhere safe';
    ta.value = BT.toJSON(); $('#m-ok').style.display = 'none'; $('#m-copy').style.display = '';
  } else if (mode === 'wipe') {
    // The whole point of showing the JSON here is that "save first" costs one click,
    // right at the moment the user is about to lose the work.
    t.textContent = 'Delete every bucket?';
    s.textContent = BT.count() + ' bucket' + (BT.count() === 1 ? '' : 's') +
                    ' will be removed. Copy the JSON below first if you want it back.';
    ta.value = BT.toJSON();
    $('#m-copy').style.display = '';
    $('#m-ok').style.display = ''; $('#m-ok').className = 'danger';
    $('#m-ok').textContent = 'Delete everything';
  } else {
    t.textContent = mode === 'state' ? 'Load state JSON' : 'Add buckets from JSON';
    s.textContent = mode === 'state'
      ? 'REPLACES everything currently on the canvas'
      : 'inserts into ' + (UI.selected == null ? 'the top level' : 'bucket ' + shortOf(UI.selected)) +
        '; uuids are kept unless they collide';
    ta.value = ''; $('#m-ok').textContent = mode === 'state' ? 'Replace state' : 'Insert';
    $('#m-ok').style.display = ''; $('#m-copy').style.display = 'none';
  }
  $('#overlay').classList.add('on');
  ta.focus(); if (mode === 'export') ta.select();
}
function closeModal() { $('#overlay').classList.remove('on'); }
$('#m-x').onclick = $('#m-cancel').onclick = closeModal;
$('#overlay').addEventListener('mousedown', e => { if (e.target.id === 'overlay') closeModal(); });
$('#m-copy').onclick = () => copyText($('#mtext').value);
$('#m-ok').onclick = () => {
  try {
    if (mMode === 'wipe') {
      const n = BT.count();
      BT.clear();
      toast('Deleted all ' + n + ' buckets', 'Undo', BT.undo);
    }
    else if (mMode === 'state') { BT.setState($('#mtext').value); fit(); toast('State replaced — ' + BT.count() + ' buckets'); }
    else {
      const ids = BT.importJSON($('#mtext').value, UI.selected == null ? rootId : UI.selected);
      const rm = BT.lastImport.remapped;
      toast('Inserted ' + ids.length + ' bucket' + (ids.length === 1 ? '' : 's') +
            (rm ? ' — ' + rm + ' id' + (rm === 1 ? '' : 's') + ' regenerated (collision)' : ''));
      if (ids.length) BT.select(ids[0]);
    }
    closeModal();
  } catch (err) { $('#merr').textContent = err.message; }
};

function copyText(txt, msg) {
  const done = () => toast(msg || 'Copied to clipboard');
  const fallback = () => {
    const ta = document.createElement('textarea');
    ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); }
    catch (e) { toast('Copy blocked — select the text and press Ctrl+C'); }
    ta.remove();
  };
  if (navigator.clipboard && window.isSecureContext)
    navigator.clipboard.writeText(txt).then(done, fallback);
  else fallback();
}

/* --- toast ------------------------------------------------------------- */
let toastT = null;
function toast(msg, actionLabel, action) {
  const box = $('#toast'), btn = $('#toast-act');
  $('#toast-msg').textContent = msg;
  if (actionLabel) {
    btn.style.display = ''; btn.textContent = actionLabel;
    btn.onclick = () => { action(); hideToast(); };
  } else btn.style.display = 'none';
  box.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(hideToast, 6000);
}
function hideToast() { $('#toast').classList.remove('on'); }

/* --- boot -------------------------------------------------------------- */
const DEMO = { root: { title: 'Workspace', children: [
  { title: 'Inbox — unsorted', body: 'Drop anything here first, sort it later.', children: [
    { title: 'Rule: no direct pushes to main', body: 'All changes land through a pull request with at least one approving review. Emergency hotfixes may bypass review but must be retro-reviewed within 24 hours, and the bypass must be recorded in the incident log.', children: [] },
    { title: 'Rule: secrets never in source', body: 'Credentials, API keys and tokens live in the secret manager. A commit containing a detected secret is rejected by the pre-receive hook.', children: [] }
  ]},
  { title: 'Accepted', body: 'Rules that survived review.', render: { layout: 'board' }, children: [
    { title: 'Testing', body: 'Everything about how we verify.', children: [
      { title: 'Rule: every bug fix ships with a failing test first', body: 'Write the test, watch it fail, then fix. A test that never failed proves nothing.', children: [] }
    ]},
    { title: 'Review', body: 'This bucket sits BESIDE Testing, not under it, because its parent carries render.layout = board.', children: [] }
  ]},
  { title: 'Rejected', body: 'Kept for the record so we do not re-litigate.', children: [] }
]}};

BT.setState(DEMO);
applyTransform();
console.log('%cBucket Tree ready.%c  Try BT.help() · BT.outline() · BT.getState()',
  'font-weight:bold;color:#5aa9ff', 'color:#8b96ab');
})();
