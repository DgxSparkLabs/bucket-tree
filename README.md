# Bucket Tree

A single static HTML page for sorting text into nested containers. Drag
items into categories, nest categories inside categories, and get clean
JSON out.

No build step, no server, no accounts, no dependencies. Open the file.

<!-- screenshot and live link go here once GitHub Pages is enabled -->

## Quick start

Open `index.html` in a browser. That is the whole setup.

If you would rather serve it over http:

```sh
node serve.js      # http://localhost:8787
```

## Driving it from code

The whole application is on `window.BT`, deliberately — agents and
scripts are a first-class audience, not an afterthought.

```js
BT.help()                       // the entire API, as a table
BT.outline()                    // the tree as indented text
BT.create({ title: 'Rejected' })         // -> new uuid
BT.move(childId, parentId, 0)            // reparent and reorder
BT.descendants(id, 1, 2)                 // two levels down
BT.validate()                            // { ok, errors, warnings }
```

Ids are UUIDv7, so a plain string sort of ids is creation order. Every
call that takes an id also accepts the 6-character tail shown on each
card, or the literal `'root'`:

```js
BT.setTitle('a68abe', 'Renamed')
```

## Data

```json
{
  "version": 3,
  "root": {
    "id": "019ff631-d298-7000-80f2-dd02c2249444",
    "title": "Workspace",
    "body": "",
    "children": [
      {
        "id": "019ff631-d298-7002-9b00-b4ca418076b6",
        "title": "Rule: no direct pushes to main",
        "body": "All changes land through a pull request.",
        "children": []
      }
    ]
  }
}
```

`render` and `tags` keys are omitted when they hold default values, so
exported buckets stay readable.

## Development

```sh
npm i jsdom
node smoke-test.js      # 88 headless assertions
```

The headless suite covers the data layer and that rendering produces the
right DOM. It cannot cover drag, pan, zoom or text clamping, because
jsdom has no layout engine — those need a real browser.

## Licence

MIT. See `LICENSE`.
