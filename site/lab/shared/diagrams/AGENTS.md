# Diagrams as data

- Emma's 23 explanatory diagrams live here as JSON, one file per diagram, so the site can draw them in HTML in any design instead of showing PNGs.
- A diagram explains how something works. A screenshot shows how a tool looked. They are different things and are never mixed.
- `../diagrams.js` is generated from these files (`window.DIAGRAMS`, keyed by `id`); `../diagram.js` draws them (`KIT.diagramEl(d)`).
- Text in a diagram is Emma's wording. Copy it exactly; never rewrite, shorten or add.

## File

```json
{
  "id": "P-01_simple",
  "project": "P-01",
  "level": "simple",
  "type": "before-after",
  "title": "…",
  "subtitle": "…",
  "sourceImage": "d-03_P-01_simple.png",
  "blocks": []
}
```

- `project`: project id, or `null` for the three whole-portfolio overviews.
- `level`: `simple` (one glance), `detail` (technical) or `overview`.
- `type`: the diagram's main form: `before-after`, `steps`, `swimlane`, `architecture`, `gate`, `columns`, `timeline`.
- `blocks`: the content, top to bottom, left to right. A diagram is one or more blocks.

## Roles (Emma's colour code)

- `human` (amber), `ai` (purple), `code` (blue), `tool` (cyan, interactive tool), `data` (grey, service or data store), `check` (green, checkpoint, safeguard or adoption), `fail` (red, failure path or problem), `output` (black frame), `neutral`.
- Every node, step, lane and item carries the role its colour shows. The renderer maps roles to each design's own palette.

## Blocks

- `{"kind":"compare","before":{"title":"","items":[{"text":"","role":"fail"}]},"after":{"title":"","items":[{"text":"","role":"check"}]}}`
  - Rows pair up by index when the diagram pairs them; add `"paired": true` then.
- `{"kind":"steps","title":"","steps":[{"n":"1","label":"","detail":"","role":"human"}],"note":""}`
  - A simple left-to-right or top-to-bottom sequence. `n` only when the diagram numbers or letters the step.
- `{"kind":"tiles","title":"","tiles":[{"value":"","label":"","role":"neutral"}]}`
  - Result figures. If a value is an exact business volume that the public version replaces by a range, add `"publicValue"` and `"publicLabel"` with the public wording.
- `{"kind":"lanes","lanes":[{"id":"","label":"","role":""}],"nodes":[{"id":"","lane":"","col":1,"label":"","detail":"","role":"","shape":"box"}],"edges":[{"from":"","to":"","label":"","style":"solid"}]}`
  - A swimlane. `col` is the 1-based column (time order). `shape`: `box`, `decision`, `store`, `start`, `end`. Edge `style`: `solid`, `dashed`, `fail`.
- `{"kind":"graph","groups":[{"id":"","label":"","note":"","role":"","col":1,"row":1}],"nodes":[{"id":"","group":"","label":"","detail":"","role":""}],"edges":[{"from":"","to":"","label":"","style":"solid"}]}`
  - An architecture: boxes inside labelled groups, with connections. `col`/`row` give the group's place on a coarse grid read from the drawing. Edges may join nodes or groups.
- `{"kind":"states","title":"","states":[{"n":"0","label":"","detail":"","role":""}]}`
  - A state machine or status ladder.
- `{"kind":"columns","columns":[{"label":"","note":"","role":"","items":[{"ref":"P-01","label":""}]}]}`
  - Grouped lists. `ref` is a project id when the item is a project.
- `{"kind":"timeline","start":"2026-07-06","end":"2026-12-11","rows":[{"group":"","ref":"P-05","label":"","date":"2026-08-28","dateLabel":"28 Aug","role":""}],"markers":[{"date":"2026-10-22","label":"","note":""}]}`
- `{"kind":"matrix","title":"","cols":[""],"rows":[{"label":"","cells":[""]}]}`
- `{"kind":"note","text":"","role":"neutral"}` for captions, call-outs and footers.
- `{"kind":"legend","items":[{"role":"","label":""}]}` when the diagram prints one.
