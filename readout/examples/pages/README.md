# Worked examples

Three complete pages, one per page type. Each passes the [anti-slop check](../../validation/anti-slop.md) at 1440 and 375 px in its states, and each has a moving focal subject built with the [kits](../living-ascii/kits/README.md). All products and numbers are fictional sample data.

**They are not templates.** They show how the parts work: mounting the engine, driving charts and readouts from its `onFrame` clock, switching states, and staying inside the scale limits. Reuse that code. Do not reuse their layout, palette or renderer; each of those was chosen for its own product, as the table shows, and yours should be chosen the same way for yours:

- **Layout** from [composition](../../reasoning/composition.md): what your user needs first, which composition moves fit your content.
- **Palette** from the [palette table](../../references/palette.md#choose-the-family): family and hue from your product's world.
- **Renderer** from the [renderer table](../../references/ascii-motion.md#2-pick-the-renderer): your subject's shape and your page's family.

If your page would look like the example with the names changed, start the composition again. Each file starts with a comment that lists its decisions.

| Page type | File | Palette, and why | Renderer, and why | Motion | States |
| --- | --- | --- | --- | --- | --- |
| Landing page | [`landing.html`](landing.html) (Tidekeeper, a tide library) | Paper, hue 225: a calm reference library about the sea | Halftone `cell: 5`: a harbour scene with a boat, many curved parts | Water and boat follow the tide model; the chart's traced curve, fill, level tag, high/low rings and readouts move on the same clock | Station lookup: results, loading, no match, error |
| Desktop app | [`desktop-app.html`](desktop-app.html) (Stowage, a backup utility) | Core pair (paper, hue 220): a quiet utility that should not compete with the user's files | Braille: one thin drive with few faces to shade | Turns in on selection, streams blocks and blinks its LED while running, dims with the cable pulled on error, still when idle | Normal, running, error, empty |
| Dashboard | [`dashboard.html`](dashboard.html) + [`dashboard-data.mjs`](dashboard-data.mjs) (Northline, a courier fleet) | Phosphor, hue 145: a screen watched all day while the fleet runs | Old Monitor: a flat route map on a phosphor page | Vans move along their routes; labels follow them on the engine clock | Live, loading, feed lost, no exceptions |

Other products choose differently: a water-treatment console (cyan phosphor, Old Monitor pipe network), a synthesizer launch page (yellow poster, Halftone instrument), a print shop's job queue (paper with a clay hue, Grey Tiles printer).

Add `?state=error` (or another state) and `?theme=dark` to a URL to open a state directly.

## Run them

ES modules do not load from `file://`. From the skill folder:

```sh
python -m http.server 8080 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8080/examples/pages/landing.html`.

## Check your adaptation

In the browser console of your page:

```js
(await import('/scripts/measure.mjs')).measure({focal: '#art'})                           // anti-slop numbers
await (await import('/examples/living-ascii/kits/qa-sheet.mjs')).qaSheet({engine: readoutEngine}) // engine QA sheet
```

The examples expose their engine as `window.readoutEngine` for this. Paths are relative to the server root.
