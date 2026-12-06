# ASCII art guide

Read this when building the focal subject. The steps below are exact on purpose: follow the numbers first, then adjust by eye with the [QA sheet](../examples/living-ascii/kits/README.md#qa-sheet). Working code is in the [kits](../examples/living-ascii/kits/README.md) and the [worked examples](../examples/pages/README.md). The [renderer appendix](ascii-renderers.md) holds sampling, glow and cadence parameters; load it only when tuning a renderer. [Motion QA](../execution/motion-qa.md) owns lifecycle and temporal evidence.

## 1. Name the subject

The engine is the **default** focal subject. Pick the subject from the product:

| Product | Subject | Source |
| --- | --- | --- |
| Hardware, devices, storage, inventory | The device itself, from its real proportions | 3D, [`obj3d.mjs`](../examples/living-ascii/kits/obj3d.mjs) |
| Places: harbours, buildings, sites, rooms | The place, with the thing the data changes (water level, occupancy, a door) | 3D |
| Vehicles, satellites, machines | The vehicle or machine | 3D (see the [satellite](../examples/living-ascii/print-satellite/README.md)) |
| Logistics, travel, field work | The actual map, routes and vehicles | 2D canvas |
| Audio, voice, media | The waveform or spectrum of real samples | 2D canvas |
| Data, monitoring | The dataset: a surface, density field, timeline or network | 2D, or a 3D `grid()` surface |
| Documents, writing | The document's structure turning into its output | 2D canvas |

**Not subjects:** a lone spinning torus, cube or sphere; random particle fields; "data rain"; noise for its own sake. If nothing fits, write "no engine element: [reason]" and design without it.

## 2. Pick the renderer

The engine has five renderers, and each suits a different kind of subject. Choose by the **shape of the subject** and the **page's family**, then set the cell size by width. Do not default to Halftone.

| Subject shape | Paper or poster page | Phosphor page |
| --- | --- | --- |
| **Machine of several boxy or cylindrical parts:** body, lid, panel, cable (kiln, server, battery bank, cabinet, controller) | **Grey Tiles**: chunky tonal blocks that keep flat faces flat and separate the parts | **Old Monitor**, or Grey Tiles in the page's hue |
| **One thin, single-part device:** a drive, a phone lying flat, a card | **Braille**: few faces to shade, so dots outlining the edges read better than tiles (Tiles turns it into one grey plate) | **Old Monitor** |
| **Curved or detailed assembly:** many parts, round forms (mast, boat, satellite, vehicle, building, terrain) | **Halftone**: dot size gives continuous form | **Halftone** in the page's hue |
| **Map, network, route, outline, flat 2D diagram** | **Braille**: fine dots for lines and points | **Old Monitor**; **Amber Glow** when the hue is amber (60–90) |
| **Waveform, spectrum, density field, data surface** | **Braille** for lines, Halftone for filled surfaces | **Old Monitor** |

Cell size for Halftone and Grey Tiles, by canvas width at 1440 px: 8 px (default) at 700 px and wider, `cell: 5` for 500–700 px, `cell: 4` below 500 px. Below 500 px a boxy machine or a 2D subject may switch to Braille.

- Halftone, Grey Tiles and Braille draw in the page's text colour on its canvas colour. On a phosphor page they come out in the family's hue with no extra setting.
- Old Monitor: pass the page's text colour as `phosphor` (for example `getComputedStyle(document.documentElement).getPropertyValue('--readout-color-text').trim()`). Amber Glow has one fixed amber, so it fits only amber pages.
- Glow renderers (Amber Glow, Old Monitor) only on phosphor pages, on the page's own dark ground. Never a black glowing panel inside a paper or poster page.
- Braille, Amber Glow and Old Monitor are not for complex assemblies, photos or fine texture: those are Halftone. See the [renderer selection model](ascii-renderers.md#renderer-selection-decision-model).
- Write one line: `Renderer: <mode>, cell <n>, because <subject shape> on a <family> page.` If you picked Halftone for a boxy machine or a map, check the table again.

## Build a 3D source

Use [`obj3d.mjs`](../examples/living-ascii/kits/obj3d.mjs): `box`, `cylinder`, `extrude`, `grid`, `strip`, `translate`, `rotateY`, `rotateZ`, `setTone`, `render`. The engine reads luminance: on a paper page, brighter faces get more ink.

1. **Model in real units** (metres or millimetres) from the product's real proportions. Build static parts once, outside the frame function.
2. **Tones** (the `tone` argument, 0–1):

   | Part | Tone |
   | --- | --- |
   | The subject's main surfaces | 0.85–1.0 |
   | Small bright details: LEDs, scale marks, lamps | 1.0, tag `'emit'` (unlit) |
   | Context: walls, quays, desks, stands | 0.45–0.6 |
   | Dark details: windows, recesses, boards | 0.1–0.15 |
   | Ground, water, terrain (`grid`, tag `'soft'`) | 0.15–0.3 |

   **Grey Tiles** has six tone levels, so a large face at 0.85–1.0 can fill as one solid block. If the QA sheet shows a face as a solid slab, scale the subject's tones down: `setTone(parts, t => t * 0.7)`. Faces then land on different tile levels and the form shows.

3. **Camera** (`render(ctx, faces, cam, opts)`, source canvas 720 × 480):
   - Look at the subject's **broad side**. A boat broadside, a device from the front-right with the top visible, a building face-on. Never bow-on or edge-on: it reads as a slab.
   - `pitch: -0.25` to `-0.45` (looking slightly down), `cx: 360`, `cy: 240–250`, `focal: 560`.
   - Set `dist` so the objects fill **at least 60% of the frame**. Empty ground or water at a mid tone becomes a flat dot field.
   - Orbit: `yaw = base + 0.28 * Math.sin(seconds * 2 * Math.PI / 24)` (±0.28 rad over 24 s) on marketing pages; no orbit on app UI, where the subject moves only with state.
   - If the data moves the subject up or down (a tide, a lift), let the camera target follow at about 60% of that movement so it stays in frame.
4. **Seams:** `seam: 6` (black outlines, in source px) at 720 px. A seam must stay at least one engine cell wide after scaling to the canvas. Thinner seams vanish and touching faces merge.
5. **Lighting:** the defaults (`ambient: 0.14`, `gamma: 1`) suit scenes. For a single device use `ambient: 0.1, gamma: 1.8` so the top face reads darkest and the sides lighter.
6. **Motion from data:** in `scene({seconds})`, move only what the data moves (the water level, a progress stream, an LED blink while running). Use `setTone(parts, t => t * 0.34)` to dim on error.
7. **Check the engine output, not only the source.** Run the [QA sheet](../examples/living-ascii/kits/README.md#qa-sheet). Ink should be roughly 10–60% of the frame; adjacent poses should change at least 1% (or "small motion only" when just an LED or a few small parts move).

## 2D sources

Draw on a black canvas with flat tones: background black, context (coast, roads, grid) 50–110, data (routes, series) 140–200, the moving or selected thing 255 with a black halo 3–4 px wide. No textures and no gradients. Labels are HTML over the canvas, not drawn into it.

## Motion: what moves and when

| Surface | Allowed motion |
| --- | --- |
| Marketing / editorial | A slow replay of real data (for example 2 h of tide per second) or a slow orbit. Provide a pause button. |
| App UI, idle | Still. The subject rests in its normal pose. |
| App UI, on selection | The subject turns or slides into view once (about 0.9 s, ease-out). |
| App UI, while working | Activity tied to the work: blocks streaming into a drive, an LED blinking at 4 Hz, a vehicle moving. Stops when the work stops. |
| App UI, on error | The subject dims (tone × 0.34) and shows the cause (a cable pulled out, a feed marked lost). |
| Live data | Follows the data; freezes when the data stops, and the page says so. |

Selection and its indicator change immediately, never behind an animation.

### Everything moves on one clock

A chart, label or readout that describes the art must move with it. Pass `onFrame` to `mountEngine`; it runs after every engine frame with `{seconds, reduced}`:

```js
const engine = await mountEngine({canvas, source: scene, mode: 'tiles', cell: 5, onFrame: drawChart}); // mode and cell from the renderer table
function drawChart({seconds}) {
  const t = replayTime(seconds);   // the same mapping the scene uses
  // move the playhead, AND redraw what it describes:
  // the traced part of the curve, the fill under it, the level tag on the axis,
  // markers it has passed (a ring that expands and fades), and every readout ("height now", "next high").
}
```

Pause, offscreen and reduced motion then stop the art and the chart together. Under reduced motion both show the 0 s pose. Moving only a playhead dot while the rest stays frozen fails the [anti-slop Motion check](../validation/anti-slop.md#6-motion).

## Recognizable subject before animation complexity

1. Name the subject and why it belongs in this product.
2. Make one static frame at the real size, in the real renderer, in both themes.
3. Check it without its caption: can someone unfamiliar recognise the subject? Is there a clear silhouette, a density hierarchy (dark, middle, sparse) and deliberate empty space around it?
4. Revise a weak poster before adding any motion.
5. Then add motion from the table above.
6. Inspect real movement at normal speed and actual size; fix what looks confusing or generic.

| Check | Fails when |
| --- | --- |
| Subject clarity | The subject cannot be identified from a frame without its caption. |
| Silhouette | Broad shapes break up at small size. |
| Density | The grid is evenly filled instead of shaped into form. |
| Relevance | The subject could belong to any product. |
| Stability | Regions that should be still flicker or re-seat between frames. |

## Banned looks

Glitch, RGB split, flicker, rolling bars, CRT curvature, noise overlays, chromatic aberration, trails, falling code. Scanlines only inside an Old Monitor artwork, never on UI. ASCII box frames around ordinary blocks, and ASCII used as separators, are banned as decoration.

## Accessibility

Decorative art is `aria-hidden`; informative art gets a stable label and caption, never frame-by-frame announcements. Provide pause for anything that moves longer than five seconds. See [accessibility](accessibility.md).
