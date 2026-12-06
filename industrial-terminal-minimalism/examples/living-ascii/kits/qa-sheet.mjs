// SPDX-License-Identifier: CC0-1.0
// QA contact sheet for a mounted Living ASCII engine. Run it in the page (over http://), then look at the sheet:
//
//   const {qaSheet} = await import('./examples/living-ascii/kits/qa-sheet.mjs');   // path relative to the page
//   const r = await qaSheet({engine});        // engine = the object mountEngine() returned
//   r.report                                   // numbers and warnings; the sheet is shown over the page
//
// Row 1: the raw source at each time. Row 2: what the engine actually draws at the same times.
// Compare them. If the source reads well but the engine row does not, fix the source (framing, seams, tones),
// not the renderer. Works under reduced motion too: seek() forces each pose. Press Esc or "Close" to remove it;
// the engine resumes if it was playing before.

const ink = (img, bg) => { // share of pixels that differ from the ground colour
  let n = 0; const d = img.data;
  for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - bg[0]) + Math.abs(d[i + 1] - bg[1]) + Math.abs(d[i + 2] - bg[2]) > 45) n++;
  return n / (d.length / 4);
};
const change = (a, b) => { // share of pixels whose grey level moved by more than 40
  let n = 0; for (let i = 0; i < a.data.length; i += 4) {
    const ga = (a.data[i] + a.data[i + 1] + a.data[i + 2]) / 3, gb = (b.data[i] + b.data[i + 1] + b.data[i + 2]) / 3;
    if (Math.abs(ga - gb) > 40) n++;
  } return n / (a.data.length / 4);
};

// Default times are uneven on purpose: evenly spaced whole seconds land on the same phase of any blink or loop
// that runs a whole number of times per second (a 4 Hz LED looked frozen at 0, 3, 6, 9 s).
export async function qaSheet({engine, times = [0, 2.3, 5.1, 8.7], show = true} = {}) {
  if (!engine || !engine.canvas) throw new TypeError('Pass the object returned by mountEngine()');
  const out = engine.canvas, source = engine.source, {paused: wasPaused, seconds: wasAt} = engine.metrics;
  const n = times.length, cw = Math.min(360, Math.floor(1400 / n)), ch = Math.round(cw * out.height / out.width), pad = 22;
  const sheet = document.createElement('canvas'); sheet.width = n * cw; sheet.height = 2 * (ch + pad);
  const g = sheet.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, sheet.width, sheet.height);
  g.font = '12px Consolas, monospace'; g.fillStyle = '#000';
  const probe = document.createElement('canvas'); probe.width = cw; probe.height = ch;
  const pg = probe.getContext('2d', {willReadFrequently: true}), frames = [], coverage = [];
  for (let i = 0; i < n; i++) {
    const t = times[i];
    if (typeof source === 'function') { // copy at once: sources usually reuse one canvas
      const s = source({seconds: t, width: out.width, height: out.height});
      g.fillStyle = '#000'; g.fillRect(i * cw, pad, cw, ch); g.drawImage(s, i * cw, pad, cw, ch);
    }
    // Reset the renderer's anti-flicker history at each pose; otherwise Braille keeps the previous pose's dots
    // for a few updates and every frame looks like the first one.
    engine.seek(t, true);
    g.drawImage(out, i * cw, 2 * pad + ch, cw, ch);
    pg.drawImage(out, 0, 0, cw, ch);
    const img = pg.getImageData(0, 0, cw, ch), c = img.data; frames.push(img);
    coverage.push(ink(img, [c[0], c[1], c[2]]));
    g.fillStyle = '#000'; g.fillText(`source  t=${t}s`, i * cw + 6, 15); g.fillText(`engine  t=${t}s  ink ${(coverage[i] * 100).toFixed(0)}%`, i * cw + 6, pad + ch + 15);
  }
  const moves = frames.slice(1).map((f, i) => change(frames[i], f));
  const warnings = [];
  coverage.forEach((v, i) => {
    if (v < .08) warnings.push(`t=${times[i]}s: ink ${(v * 100).toFixed(0)}%. The subject is too small or too dark; move the camera closer or brighten it.`);
    if (v > .7) warnings.push(`t=${times[i]}s: ink ${(v * 100).toFixed(0)}%. The frame is a flat dot field; darken ground or water and frame the subject tighter.`);
  });
  // Judge motion by the largest change between any two neighbouring poses. One still pair is normal: a blink can
  // sit on the same phase twice, and an orbit can swing back through the same angle.
  const most = moves.length ? Math.max(...moves) : 0, all = `largest change between poses ${(most * 100).toFixed(1)}%.`;
  if (moves.length && most < .003) warnings.push(`No visible motion: ${all} Check the source reads seconds, and try other times in case they hit the same phase of a loop.`);
  else if (moves.length && most < .01) warnings.push(`Small motion only: ${all} Fine if only small parts move (vans, an LED, a blinking element); wrong if the whole subject should turn or change.`);
  const report = {mode: engine.metrics.mode, size: `${out.clientWidth}×${out.clientHeight}`, times,
    inkPct: coverage.map(v => +(v * 100).toFixed(1)), changePct: moves.map(v => +(v * 100).toFixed(1)), warnings,
    note: 'Numbers catch gross faults only. Look at the sheet: can someone name the subject from the engine row alone?'};
  // Put the page back: a paused engine returns to its pose; a playing one resumes and redraws (the 0 s pose under reduced motion).
  if (wasPaused) engine.seek(wasAt); else { engine.pause(false); engine.redraw(); }
  if (show) {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.6);overflow:auto;padding:16px';
    const close = document.createElement('button'); close.textContent = 'Close QA sheet'; close.style.cssText = 'display:block;margin:0 0 8px;font:14px sans-serif;padding:6px 12px';
    sheet.style.cssText = 'display:block;max-width:100%;background:#fff';
    const done = () => { wrap.remove(); removeEventListener('keydown', esc); }, esc = e => { if (e.key === 'Escape') done(); };
    close.onclick = done; addEventListener('keydown', esc);
    wrap.append(close, sheet); document.body.append(wrap);
  }
  console.table({ink: report.inkPct, change: report.changePct});
  warnings.forEach(w => console.warn('[qa-sheet]', w));
  return {sheet, report};
}
