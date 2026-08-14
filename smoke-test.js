/* Headless smoke test for bucket-tree/index.html — data layer + render-doesn't-throw. */
const fs = require('fs');
const { JSDOM } = require('jsdom');
const { webcrypto } = require('crypto');

const HTML = require('path').join(__dirname, 'index.html');
// resources:'usable' + a real file:// url so app.css and app.js are FETCHED the
// way a browser fetches them. Loading them inline would test the concatenation,
// not the thing that ships.
const dom = new JSDOM(fs.readFileSync(HTML, 'utf8'), {
  runScripts: 'dangerously',
  resources: 'usable',
  url: require('url').pathToFileURL(HTML).href,
  pretendToBeVisual: true,
  beforeParse(w) { if (!w.crypto || !w.crypto.getRandomValues) w.crypto = webcrypto; }
});

main();
async function main() {

await new Promise((res, rej) => {
  if (dom.window.BT) return res();
  dom.window.addEventListener('load', res);
  setTimeout(() => rej(new Error('app.js never loaded — external script not fetched')), 10000);
});
const BT = dom.window.BT;
if (!BT) throw new Error('window.BT missing after load — app.js loaded but did not run');

let pass = 0, fail = 0;
const ok = (name, cond, extra) => {
  if (cond) { pass++; console.log('  ok   ' + name); }
  else { fail++; console.log('  FAIL ' + name + (extra !== undefined ? '  -> ' + JSON.stringify(extra) : '')); }
};
const throws = (name, fn) => { try { fn(); ok(name, false, 'did not throw'); } catch (e) { ok(name, true); } };
const V7 = /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

console.log('\n1. boot + id shape');
ok('BT exists', !!BT);
ok('demo has 8 buckets', BT.count() === 8, BT.count());
ok('root id is a v7 uuid', V7.test(BT.ROOT_ID), BT.ROOT_ID);
ok('every node id is a v7 uuid', BT.descendants('root').every(d => V7.test(d.id)));
ok('root is not 0', BT.ROOT_ID !== 0 && BT.ROOT_ID !== '0');
ok('validate clean at boot', BT.validate().ok, BT.validate());

console.log('\n2. uuidv7 monotonic time-sortability (the reason we chose v7)');
const burst = [];
for (let i = 0; i < 2000; i++) burst.push(BT.uuid7());
const sorted = burst.slice().sort();
ok('2000 ids created in one tight loop sort into creation order',
   sorted.every((v, i) => v === burst[i]));
ok('all burst ids unique', new Set(burst).size === 2000);
ok('createdAt decodes from the id', Math.abs(BT.createdAt(BT.children('root')[0]) - Date.now()) < 60000);

console.log('\n3. create / edit / short-id resolution');
const a = BT.create({ title: 'Alpha', parentId: null });
const b = BT.create({ title: 'Beta', parentId: a });
ok('create returns a v7 uuid', V7.test(a));
ok('child landed under parent', BT.parent(b) === a);
ok('depth of child is 2', BT.depth(b) === 2, BT.depth(b));
ok('short id resolves', BT.resolveId(BT.shortId(b)) === b);
ok('full uuid resolves', BT.resolveId(b) === b);
ok("'root' resolves", BT.resolveId('root') === BT.ROOT_ID);
BT.setTitle(b, 'Beta renamed');
ok('title updated', BT.get(b).title === 'Beta renamed');
ok('update by short id works', BT.setBody(BT.shortId(b), 'hello').body === 'hello');

console.log('\n4. move / cycles / detach / reorder');
const c = BT.create({ title: 'Gamma', parentId: null });
BT.move(c, b);
ok('moved into a grandchild', BT.path(c).length === 4, BT.path(c).map(x => BT.get(x).title));
throws('cannot move a node into itself', () => BT.move(a, a));
throws('cannot move a node into its own descendant', () => BT.move(a, c));
throws('cannot move the root', () => BT.move(BT.ROOT_ID, a));
BT.detach(c);
ok('detach parks it at the top level', BT.parent(c) === BT.ROOT_ID);
BT.reorder(c, 0);
ok('reorder puts it first', BT.children('root')[0] === c);
ok('old parent no longer lists it', !BT.children(b).includes(c));

console.log('\n5. delete: subtree vs promote, state stays valid');
const p = BT.create({ title: 'Doomed', parentId: null });
const k1 = BT.create({ title: 'kid1', parentId: p });
BT.create({ title: 'kid2', parentId: p });
const killed = BT.remove(p);
ok('subtree delete removes parent + children', killed.length === 3, killed.length);
ok('deleted ids are really gone', !BT.exists(k1));
ok('tree still valid after delete', BT.validate().ok, BT.validate().errors);

const q = BT.create({ title: 'Promoter', parentId: null });
const pk = BT.create({ title: 'survivor', parentId: q });
const killed2 = BT.remove(q, { mode: 'promote' });
ok('promote deletes only the node', killed2.length === 1);
ok('promoted child survived at the top level', BT.exists(pk) && BT.parent(pk) === BT.ROOT_ID);

console.log('\n6. descendants / ancestors level windows');
const r1 = BT.create({ title: 'L1', parentId: null });
const r2 = BT.create({ title: 'L2', parentId: r1 });
const r3 = BT.create({ title: 'L3', parentId: r2 });
const r4 = BT.create({ title: 'L4', parentId: r3 });
ok('descendants(from=1,to=1) = direct children only',
   BT.descendants(r1, 1, 1).map(d => d.id).join() === r2);
ok('descendants(2,3) skips level 1', BT.descendants(r1, 2, 3).map(d => d.title).join() === 'L3,L4');
ok('descendants default = all', BT.descendants(r1).length === 3);
ok('ancestors(1,1) = parent', BT.ancestors(r4, 1, 1)[0].id === r3);
ok('ancestors(2,3) window', BT.ancestors(r4, 2, 3).map(x => x.title).join() === 'L2,L1');
ok('ancestors reach root', BT.ancestors(r4).slice(-1)[0].id === BT.ROOT_ID);
ok('path is root-first', BT.path(r4)[0] === BT.ROOT_ID && BT.path(r4).slice(-1)[0] === r4);

console.log('\n7. import: ids preserved, collisions regenerated');
const sub = BT.exportNode(r1);
BT.remove(r1);                                   // the uuids are now free again
const i1 = BT.importJSON(sub, null);
ok('import keeps uuids when they are free', i1[0] === r1, { got: i1[0], src: r1 });
ok('nothing was remapped', BT.lastImport.remapped === 0, BT.lastImport);
const i2 = BT.importJSON(sub, null);             // now they are taken
ok('re-import of a live subtree regenerates every colliding uuid', i2[0] !== r1, i2[0]);
ok('collision count reported', BT.lastImport.remapped === 4, BT.lastImport);
ok('the original copy was left untouched', BT.exists(r1) && BT.get(r1).title === 'L1');
ok('no duplicate ids anywhere', BT.validate().ok, BT.validate().errors);
ok('bare node object imports', BT.importJSON({ title: 'bare', children: [] }).length === 1);
ok('array of nodes imports', BT.importJSON([{ title: 'x' }, { title: 'y' }]).length === 2);
ok('legacy title-text/body-text accepted',
   BT.get(BT.importJSON({ 'title-text': 'legacy', 'body-text': 'lb' })[0]).title === 'legacy');
throws('garbage json is rejected', () => BT.importJSON('{"nope":1}'));

console.log('\n8. sorting (v7 payoff)');
const s0 = BT.create({ title: 'zeta', parentId: null });
BT.create({ title: 'mid', parentId: s0 });
BT.create({ title: 'aaa', parentId: s0 });
BT.create({ title: 'zzz', parentId: s0 });
const byAge = BT.sortChildren(s0, 'created');
ok('sort by created == id sort', byAge.join() === byAge.slice().sort().join());
ok('sort by title', BT.sortChildren(s0, 'title').map(i => BT.get(i).title).join() === 'aaa,mid,zzz');
throws('unknown sort key rejected', () => BT.sortChildren(s0, 'bogus'));

console.log('\n9. undo / redo');
const before = BT.outline();
const tmp = BT.create({ title: 'undo-me', parentId: null });
ok('created', BT.exists(tmp));
BT.undo();
ok('undo removed it', !BT.exists(tmp));
ok('undo restored the exact outline', BT.outline() === before);
BT.redo();
ok('redo brought it back', BT.exists(tmp));
BT.undo();

console.log('\n10. state round-trip');
const json = BT.toJSON();
const outlineBefore = BT.outline();
const nBefore = BT.count();
BT.setState(json);
ok('setState preserves bucket count', BT.count() === nBefore, [nBefore, BT.count()]);
ok('setState preserves the whole outline', BT.outline() === outlineBefore);
ok('setState preserves the root uuid', BT.ROOT_ID === JSON.parse(json).root.id);
ok('state still valid', BT.validate().ok, BT.validate().errors);
BT.clear();
ok('clear empties the canvas', BT.count() === 0);
ok('root survives clear', BT.exists('root'));
ok('valid when empty', BT.validate().ok);

console.log('\n11. rendering did not throw');
const doc = dom.window.document;
BT.setState(json);
ok('canvas rendered cards', doc.querySelectorAll('#canvas .node').length > 0,
   doc.querySelectorAll('#canvas .node').length);
ok('sidebar rendered rows', doc.querySelectorAll('#tree .trow').length === BT.count(),
   [doc.querySelectorAll('#tree .trow').length, BT.count()]);
ok('cards carry data-id for browser agents',
   doc.querySelector('#canvas .node').dataset.id === BT.children('root')[0]);
ok('help() lists the API', Object.keys(BT.help()).length > 25);

console.log('\n12. collapse is per-view (sidebar and canvas are independent)');
const anyParent = BT.children('root').find(i => BT.children(i).length);
BT.collapseAll('tree');
ok('collapseAll(tree) folds the sidebar',
   doc.querySelectorAll('#tree .trow').length === BT.children('root').length,
   doc.querySelectorAll('#tree .trow').length);
ok('...and leaves the canvas untouched',
   doc.querySelectorAll('#canvas .node').length === BT.count(),
   doc.querySelectorAll('#canvas .node').length);
ok('isCollapsed reports per view',
   BT.isCollapsed(anyParent, 'tree') === true && BT.isCollapsed(anyParent, 'canvas') === false);
// Canvas cards stay in the DOM and hide their children via CSS, so the probe is
// the .collapsed class, not the element count.
const withKids = BT.descendants('root').filter(d => BT.children(d.id).length).length;
BT.collapseAll('canvas');
ok('collapseAll(canvas) marks every parent card collapsed',
   doc.querySelectorAll('#canvas .node.collapsed').length === withKids,
   [doc.querySelectorAll('#canvas .node.collapsed').length, withKids]);
BT.expandAll('tree');
ok('expandAll(tree) restores the sidebar and leaves the canvas collapsed',
   doc.querySelectorAll('#tree .trow').length === BT.count() &&
   doc.querySelectorAll('#canvas .node.collapsed').length === withKids);
BT.expandAll('canvas');
ok('expandAll(canvas) un-collapses every card',
   doc.querySelectorAll('#canvas .node.collapsed').length === 0);
BT.collapse(anyParent, 'both');
ok("view 'both' hits the two sets",
   BT.isCollapsed(anyParent, 'tree') && BT.isCollapsed(anyParent, 'canvas'));
BT.expand(anyParent, 'both');

console.log('\n13. render properties live on the node and survive a round trip');
const boardId = BT.create({ title: 'Row parent', parentId: null, render: { layout: 'board' } });
BT.create({ title: 'kid A', parentId: boardId });
BT.create({ title: 'kid B', parentId: boardId });
ok('create accepts render', BT.getLayout(boardId) === 'board');
ok('nested default is list', BT.getLayout(BT.children(boardId)[0]) === 'list');
ok('root default is board', BT.getLayout('root') === 'board');
ok('children-area gets the row class',
   doc.querySelector('.node[data-id="' + boardId + '"] > .children-area').classList.contains('row'));
BT.setLayout(boardId, 'list');
ok('setLayout switches it',
   BT.getLayout(boardId) === 'list' &&
   !doc.querySelector('.node[data-id="' + boardId + '"] > .children-area').classList.contains('row'));
ok('toggleLayout flips back', BT.toggleLayout(boardId) === 'board');
throws('bad layout rejected', () => BT.setLayout(boardId, 'diagonal'));
ok('render is exported on the node', BT.exportNode(boardId).render.layout === 'board');
ok('lean nodes carry no render key', !('render' in BT.get(BT.children(boardId)[0])));
const rt = BT.toJSON();
BT.setState(rt);
ok('layout survives a full state round trip', BT.getLayout(boardId) === 'board');
const reimported = BT.importJSON({ title: 'imported row', 'rendering-properties': { layout: 'board' }, children: [] })[0];
ok('hyphenated rendering-properties accepted on import', BT.getLayout(reimported) === 'board');
ok('state still valid', BT.validate().ok, BT.validate().errors);
ok('root layout is toggleable and persists',
   BT.setLayout('root', 'list') === 'list' && JSON.parse(BT.toJSON()).root.render.layout === 'list');
BT.setLayout('root', 'board');

console.log('\n14. blur fix: the compositor hint is temporary, not permanent');
const worldEl = doc.getElementById('world');
BT.setZoom(2);
ok('will-change is on during the gesture', worldEl.style.willChange === 'transform', worldEl.style.willChange);
BT.settleRaster();
ok('will-change is dropped once idle (forces a crisp re-raster)',
   worldEl.style.willChange === 'auto', worldEl.style.willChange);
ok('pan snaps to whole pixels on settle',
   Number.isInteger(BT.getState().ui.panX) && Number.isInteger(BT.getState().ui.panY));
ok('the transform itself is unchanged by settling',
   /scale\(2\)/.test(worldEl.style.transform), worldEl.style.transform);
BT.setZoom(1);

console.log('\n' + (fail ? 'FAILED' : 'ALL PASS') + ' — ' + pass + ' passed, ' + fail + ' failed\n');
process.exit(fail ? 1 : 0);

} // main
