// SPDX-License-Identifier: CC0-1.0
// Flat-shaded 3D kit for Living ASCII sources. Build the product's subject from primitives, draw it into a source
// canvas with render(), and pass that as the engine's source. The engine samples luminance: brighter = more ink.
//
// World is y-up; use real units (metres, millimetres) so proportions stay true.
// Face tags: 'emit' = unlit (LEDs, lamps, scale marks); 'soft' = no dark seam (water, terrain grids).
// Recipe (exact numbers): see references/ascii-motion.md#build-a-3d-source.
//
//   import {box, cylinder, render} from './kits/obj3d.mjs';
//   const src = document.createElement('canvas'); src.width = 720; src.height = 480;
//   const g = src.getContext('2d');
//   const body = [...box(-2, 0, -1, 4, 1.2, 2, .9), ...cylinder(1.4, 1.2, 0, .15, .2, {tone: 1, tag: 'emit'})];
//   const scene = ({seconds}) => render(g, body,
//     {yaw: .6 + .3 * Math.sin(seconds * Math.PI * 2 / 24), pitch: -.35, dist: 9, focal: 560, target: [0, .6, 0], cx: 360, cy: 250},
//     {seam: 6});
//   mountEngine({canvas, source: scene, mode: 'halftone', cell: 5});

const face = (v, tone, tag) => ({v, tone, tag});

/** Axis-aligned box from its min corner (x, y, z) with size w × h × d. tone 0–1. */
export function box(x, y, z, w, h, d, tone = .8, tag) {
  const p = [[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z],[x,y,z+d],[x+w,y,z+d],[x+w,y+h,z+d],[x,y+h,z+d]];
  return [[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]].map(ids => face(ids.map(i => p[i]), tone, tag));
}

/** Cylinder with its base centre at (x, y, z). axis 'y' (upright, default), 'x' or 'z' (lying). */
export function cylinder(x, y, z, r, h, {seg = 14, tone = .8, axis = 'y', tag} = {}) {
  const map = (a, b, c) => axis === 'y' ? [x + a, y + b, z + c] : axis === 'x' ? [x + b, y + a, z + c] : [x + a, y + c, z + b];
  const ring = t => Array.from({length: seg}, (_, i) => { const a = i / seg * Math.PI * 2; return map(Math.cos(a) * r, t, Math.sin(a) * r); });
  const lo = ring(0), hi = ring(h), out = [face(lo.slice().reverse(), tone, tag), face(hi, tone, tag)];
  for (let i = 0; i < seg; i++) { const j = (i + 1) % seg; out.push(face([lo[i], lo[j], hi[j], hi[i]], tone, tag)); }
  return out;
}

/** Extrude a 2D outline [[x, y], …] drawn in the x-y plane, from z0 to z1. Hulls, brackets, casings, signs. */
export function extrude(profile, z0, z1, tone = .8, tag) {
  const a = profile.map(([x, y]) => [x, y, z0]), b = profile.map(([x, y]) => [x, y, z1]);
  const out = [face(a.slice().reverse(), tone, tag), face(b, tone, tag)];
  for (let i = 0; i < profile.length; i++) { const j = (i + 1) % profile.length; out.push(face([a[i], a[j], b[j], b[i]], tone, tag)); }
  return out;
}

/** Height field (water, terrain, a data surface): fn(x, z) -> y over an nx × nz grid. Usually tag 'soft'. */
export function grid(x0, z0, x1, z1, nx, nz, fn, tone = .5, tag) {
  const out = [], dx = (x1 - x0) / nx, dz = (z1 - z0) / nz;
  for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) {
    const xa = x0 + i * dx, za = z0 + k * dz, xb = xa + dx, zb = za + dz;
    out.push(face([[xa, fn(xa, za), za], [xb, fn(xb, za), za], [xb, fn(xb, zb), zb], [xa, fn(xa, zb), zb]], tone, tag));
  }
  return out;
}

/** A thin strip between points (cables, ropes, rails, leader lines). Sags by `sag` at the middle. */
export function strip(a, b, {width = .07, sag = 0, steps = 10, tone = .95, tag = 'soft'} = {}) {
  const p = k => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - sag * 4 * k * (1 - k), a[2] + (b[2] - a[2]) * k], out = [];
  for (let i = 0; i < steps; i++) { const u = p(i / steps), v = p((i + 1) / steps);
    out.push(face([u, v, [v[0], v[1] + width, v[2]], [u[0], u[1] + width, u[2]]], tone, tag)); }
  return out;
}

export const translate = (faces, dx, dy, dz) => faces.map(f => ({...f, v: f.v.map(([x, y, z]) => [x + dx, y + dy, z + dz])}));
/** Turn about a vertical axis through (cx, cz). Use for turntables and to face a part broadside to the camera. */
export function rotateY(faces, a, [cx, cz] = [0, 0]) {
  const c = Math.cos(a), s = Math.sin(a);
  return faces.map(f => ({...f, v: f.v.map(([x, y, z]) => [cx + (x - cx) * c + (z - cz) * s, y, cz - (x - cx) * s + (z - cz) * c])}));
}
/** Roll about an axis parallel to z through (cx, cy). Use for pitching, tilting, opening lids. */
export function rotateZ(faces, a, [cx, cy] = [0, 0]) {
  const c = Math.cos(a), s = Math.sin(a);
  return faces.map(f => ({...f, v: f.v.map(([x, y, z]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c, z])}));
}
/** Recolour a part, e.g. dim the whole object on error: setTone(parts, t => t * .4). */
export const setTone = (faces, fn) => faces.map(f => ({...f, tone: typeof fn === 'function' ? fn(f.tone) : fn}));

/**
 * Draw faces into ctx with an orbit camera and perspective. Returns ctx.canvas (pass it to the engine).
 * cam:  {yaw, pitch, dist, focal, target: [x, y, z], cx, cy}   yaw/pitch in radians; cx, cy = screen centre in px.
 * opts: {light: [x, y, z] in camera space, ambient, gamma (>1 separates faces more), seam (px of black outline), background}
 */
export function render(ctx, faces, cam, {light = [-.35, .75, -.55], ambient = .14, gamma = 1, seam = 6, background = '#000'} = {}) {
  const {width: W, height: H} = ctx.canvas;
  ctx.fillStyle = background; ctx.fillRect(0, 0, W, H);
  const cyw = Math.cos(cam.yaw), syw = Math.sin(cam.yaw), cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
  const ll = Math.hypot(...light), L = light.map(v => v / ll);
  const toCam = ([x, y, z]) => {
    x -= cam.target[0]; y -= cam.target[1]; z -= cam.target[2];
    const x1 = x * cyw - z * syw, z1 = x * syw + z * cyw;
    const y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
    return [x1, y2, z2 + cam.dist];
  };
  const drawn = [];
  for (const f of faces.flat()) {
    const v = f.v.map(toCam);
    if (v.some(p => p[2] < .05)) continue;
    const a = v[0], u = v[1].map((n, i) => n - a[i]), q = v[v.length - 1].map((n, i) => n - a[i]);
    let n = [u[1] * q[2] - u[2] * q[1], u[2] * q[0] - u[0] * q[2], u[0] * q[1] - u[1] * q[0]];
    const len = Math.hypot(...n) || 1; n = n.map(k => k / len);
    const lit = f.tag === 'emit' ? 1 : ambient + (1 - ambient) * Math.abs(n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) ** gamma;
    drawn.push({soft: f.tag === 'soft', p: v.map(([x, y, z]) => [cam.cx + x * cam.focal / z, cam.cy - y * cam.focal / z]), depth: v.reduce((s, p) => s + p[2], 0) / v.length, tone: Math.max(0, Math.min(255, Math.round(255 * f.tone * lit)))});
  }
  drawn.sort((a, b) => b.depth - a.depth); // painter's order: far faces first
  ctx.lineJoin = 'round';
  for (const d of drawn) {
    ctx.beginPath(); d.p.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath();
    ctx.fillStyle = `rgb(${d.tone},${d.tone},${d.tone})`; ctx.fill();
    // 'soft' faces get a hairline in their own tone so a mesh does not read as a net; others get a dark seam.
    if (d.soft) { ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 1; ctx.stroke(); }
    else if (seam) { ctx.strokeStyle = '#000'; ctx.lineWidth = seam; ctx.stroke(); }
  }
  return ctx.canvas;
}
