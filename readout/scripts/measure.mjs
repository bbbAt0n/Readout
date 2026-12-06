// SPDX-License-Identifier: MIT
// Objective probes for the anti-slop check (validation/anti-slop.md). Run in the rendered page, over http://:
//
//   const {measure} = await import('/path/to/scripts/measure.mjs');
//   measure({focal: '#art'})      // CSS selector of the focal object (chart, map, engine canvas)
//
// It reports numbers; anti-slop.md says which values FAIL. It cannot judge taste: look at the page as well.
export function measure({focal = '#art, figure canvas, figure svg', content = 1280} = {}) {
  const els = [...document.querySelectorAll('body *')].filter(e => e.getClientRects().length);
  // Body size = the font size that carries the most characters on the page.
  const chars = new Map(); let maxFs = 0, maxEl = ''; const radii = new Set(), boxed = [];
  for (const e of els) {
    const s = getComputedStyle(e);
    const text = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join('');
    if (text) {
      const f = parseFloat(s.fontSize); chars.set(f, (chars.get(f) || 0) + text.length);
      if (f > maxFs) { maxFs = f; maxEl = e.textContent.trim().slice(0, 40); }
    }
    const side = k => s[`border${k}Style`] !== 'none' && parseFloat(s[`border${k}Width`]) > 0;
    if (['DIV', 'SECTION', 'FIGURE', 'ASIDE', 'PRE', 'MAIN', 'ARTICLE'].includes(e.tagName) && side('Top') && side('Left') && side('Right') && side('Bottom')) boxed.push(e.className || e.tagName);
    if (s.borderTopLeftRadius !== '0px') radii.add(s.borderTopLeftRadius);
  }
  const bodyFs = [...chars].sort((a, b) => b[1] - a[1])[0]?.[0] || 16;
  const h1 = document.querySelector('h1');
  const h1Lines = h1 ? Math.round(h1.getBoundingClientRect().height / (parseFloat(getComputedStyle(h1).lineHeight) || parseFloat(getComputedStyle(h1).fontSize) * 1.2)) : null;
  // clientWidth, not innerWidth: innerWidth is wrong under some mobile emulation.
  const vw = document.documentElement.clientWidth, obj = document.querySelector(focal);
  const ow = obj ? Math.round(obj.getBoundingClientRect().width) : null;
  const filled = [...document.querySelectorAll('button, a')].filter(b => b.getClientRects().length && !['rgba(0, 0, 0, 0)', 'transparent'].includes(getComputedStyle(b).backgroundColor) && !b.closest('[role=group]')).length;
  const tiny = [...document.querySelectorAll('svg text')].filter(t => t.getClientRects().length && t.getBoundingClientRect().height < 10).length;
  return {
    vw, bodyFs, maxFs, ratio: +(maxFs / bodyFs).toFixed(2), maxEl, h1Lines,
    fullyBoxedBlocks: boxed.length, radii: [...radii], filledControls: filled,
    // The 30–50% focal rule applies at 1024 px and wider only; on phones every object is near full width.
    focalObjectPct: ow && vw >= 1024 ? Math.round(ow / Math.min(vw, content) * 100) : null,
    chartLabelsUnder10px: tiny,
    overflowX: document.documentElement.scrollWidth > vw,
  };
}
