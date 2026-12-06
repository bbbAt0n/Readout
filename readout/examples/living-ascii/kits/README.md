# Kits

Working parts for the focal subject. Copy them; do not write your own renderer. All three [worked examples](../../pages/README.md) use them.

| File | What it does |
| --- | --- |
| [`obj3d.mjs`](obj3d.mjs) | Flat-shaded 3D for engine sources: `box`, `cylinder`, `extrude`, `grid`, `strip`, `translate`, `rotateY`, `rotateZ`, `setTone`, `render` with an orbit camera, painter's sort and dark seams. |
| [`qa-sheet.mjs`](qa-sheet.mjs) | The QA contact sheet: raw source and engine output at four times, side by side, with ink and motion numbers. |
| [`../mount.mjs`](../mount.mjs) | The engine adapter. 2.0.0 adds `cell` (Halftone/Tiles cell size), `onFrame` (one clock for charts and readouts), content-box sizing and `seek` under reduced motion. |

## 3D subject in five steps

Exact numbers: [Build a 3D source](../../../references/ascii-motion.md#build-a-3d-source).

```js
import {mountEngine} from '../mount.mjs';                     // paths relative to your page
import {box, cylinder, setTone, render} from './obj3d.mjs';

let state = 'running';                                          // your app's state: 'idle' | 'running' | 'error'

// 1. A source canvas, 720 × 480.
const src = document.createElement('canvas'); src.width = 720; src.height = 480;
const g = src.getContext('2d');

// 2. Static parts, built once, in real units. Subject bright (0.85–1), context mid, details dark.
const body = [...box(-1.15, -.26, -.75, 2.3, .52, 1.5, .86), ...box(-1, -.06, .75, .5, .12, .03, .5)];

// 3. The frame function: move only what the data or state moves.
function scene({seconds}) {
  const led = box(.78, -.05, .75, .14, .1, .03, Math.floor(seconds * 4) % 2 ? 1 : .25, 'emit');
  const faces = state === 'error' ? setTone([...body, ...led], t => t * .34) : [...body, ...led];
  return render(g, faces,
    {yaw: Math.PI + .5, pitch: -.42, dist: 20, focal: 3560, target: [0, 0, 0], cx: 360, cy: 240},
    {ambient: .1, gamma: 1.8, seam: 7});
}

// 4. Mount. Pick mode and cell from the renderer table by canvas width.
const engine = await mountEngine({canvas: document.querySelector('#art'), source: scene, mode: 'braille',
  theme: document.documentElement, onFrame: ({seconds}) => {/* move labels/readouts here */}});

// 5. State drives the engine: pause when idle, play while working, redraw on change.
engine.pause(state !== 'running'); engine.redraw();
```

The host markup: a wrapper without padding around the canvas, in a grid track of `minmax(0, 1fr)`:

```html
<figure class="subject"><div class="plate"><canvas id="art" role="img" aria-label="USB backup drive E:, backup in progress"></canvas></div></figure>
```

## Mount options

| Option | Values | Use |
| --- | --- | --- |
| `mode` | `halftone`, `tiles`, `braille`, `amber`, `monitor` | From the [renderer table](../../../references/ascii-motion.md#2-pick-the-renderer). |
| `cell` | 4–12 (Halftone/Tiles only) | 8 by default. 5 for 500–700 px canvases, 4 below 500 px. |
| `onFrame` | `({seconds, reduced}) => {}` | Runs after each frame. Drive charts, labels and readouts from it so they share the art's clock. |
| `theme` | an element | Where `--readout-color-canvas` and `--readout-color-text` are read. |
| `phosphor` | `green`, `warm`, `cool`, `#RRGGBB` | Old Monitor only. |

The returned engine has `pause(bool)`, `redraw()`, `seek(seconds, resetHistory)`, `setOptions({theme, phosphor})`, `destroy()`, `metrics` (`seconds`, `paused`, `reduced`, …), `source` and `canvas`.

## QA sheet

Run in the page, over `http://`, after the engine is mounted:

```js
const {qaSheet} = await import('./examples/living-ascii/kits/qa-sheet.mjs'); // path relative to the page
const {report} = await qaSheet({engine});   // default times 0, 2.3, 5.1, 8.7 s
```

It shows two rows over the page: the raw source and the engine output at each time. Press Esc to close; the engine returns to where it was.

- **Read the engine row.** Name the subject from it alone. If the source row reads well but the engine row does not, fix the source: frame tighter, widen seams, separate tones. Do not change the renderer.
- **Ink** (share of the canvas drawn): under 8% means the subject is too small or dark; over 70% means a flat dot field.
- **Change** between neighbouring poses, judged by the largest one: under 0.3% means no visible motion; 0.3–1% means small motion only, which is fine when just an LED or a few small parts move. One still pair on its own is normal (a blink back on the same phase).
- **Times:** the defaults are uneven on purpose. If you pass your own, avoid whole seconds and multiples of a loop period or a repeating spacing: a 4 Hz blink sampled at 0, 3, 6, 9 s, or three blocks a third of a cycle apart sampled every third of a cycle, look frozen.
- **Blinks:** an activity LED or blink is fine, but it should not be the only motion on a subject the brief says is working. Tie something larger to the state too (a fill level, a rising readout, a moving part).
- Works under reduced motion: it seeks each pose and resets the anti-flicker history so each pose shows as itself.

Numbers catch gross faults only. Look at the sheet.
