# Changelog

## 2.0.0 — 2026-12-05

- **Renamed to Readout** (formerly Industrial Terminal Minimalism). The skill ID, install folder and slash command are now `readout`; the repository is `bbbAt0n/readout`. CSS custom properties use the `--readout-` prefix instead of `--itm-`, and the worked examples expose `window.readoutEngine`. Remove an old `industrial-terminal-minimalism` folder after installing, or the agent loads both; the installer warns when it finds one. The major version reflects the rename and the palette changes below, which both break 1.x projects.

- **One core palette.** The warm default and the Paper menu / Research poster / Signal board examples are removed. The registry holds one cool Paper / Ink pair (`#ECEDED` / `#313437`) and its exact inverse, at a calm ~10.5:1 text contrast.
- **Palette generator.** `tokens.py generate` builds paper, phosphor (single-colour dark screen) or poster palettes in OKLCH from a small theme brief, fixes contrast by lightness only, and can emit `[data-palette]` CSS. 11 unit tests in `scripts/test_tokens.py`.
- **Anti-slop check.** New `validation/anti-slop.md`: scale, layout, colour, graphics, copy and real-UX checks that every new or restyled screen must pass.
- **No oversized main element.** The "display ≥ 4× body" and "bolder option" rules are gone. Product UI caps the largest text at 2.5× body; marketing headlines at 64 px and two lines. The focal element is an annotated object at 30–50% of content width. The 88 px display token is removed.
- **Radius scale.** Square panels, 2 px controls, pill toggles and tags; the primary action is the only filled control.
- **Phosphor family allowed.** Single-colour green, amber, yellow or red operational screens are part of the identity; plain black-with-green-text, falling code and glitch stay banned.
- **The engine is the default focal subject.** Draw the product's own device, place, map or data and move it with data or state; skip it only with a stated reason. Demo shapes are not subjects. The renderer follows the page palette, and glow modes draw on the page's own dark ground instead of a fixed black panel. `ascii-motion.md` is now a step-by-step guide (renderer by canvas width, a 3D source recipe with exact numbers, motion by surface and state); renderer parameters moved to `references/ascii-renderers.md`.
- **Palette and renderer chosen per product.** There is no default palette: a table maps the product to a family and a hue (phosphor for screens watched while something runs, poster for launch pages, paper for calm tools), including vivid "acid" hues as flat colour. The renderer follows the subject's shape and the page's family: Grey Tiles for machines of several parts, Halftone for curved or detailed assemblies, Braille for maps and thin devices, Old Monitor or Amber Glow on phosphor pages. Anti-slop fails a palette or renderer chosen by habit.
- **Worked examples.** `examples/pages/` holds a landing page, a desktop app and a dashboard, each with states, mobile layout and a moving focal subject. They show how the parts work (engine mount, `onFrame` clock, states); they are not templates, and anti-slop fails a page that copies one's layout.
- **Kits.** `examples/living-ascii/kits/obj3d.mjs` builds 3D engine sources from primitives (box, cylinder, extrude, height grid, strip) with an orbit camera, flat shading and dark seams. `kits/qa-sheet.mjs` shows source and engine output at four times side by side, with ink and motion numbers. `scripts/measure.mjs` reports the anti-slop numbers for a rendered page.
- **Engine.** `mountEngine` gains `cell` (Halftone/Tiles cell size, 4–12 px) for small canvases, and `onFrame` so charts, labels and readouts move on the art's clock. It now sizes the canvas to its parent's content box. Before, padding made it overflow, and an auto-sized grid track made it grow without limit. `seek()` now works under reduced motion, for QA. Fixed: Halftone and Grey Tiles left a canvas wider than 720 px blank below about 40% of its height (a fixed-size sampling table, present since 1.1.0). The QA sheet samples uneven times by default so blinks and loops no longer look frozen.
- **Motion rules.** Every new screen has an animated element tied to the product. Charts that describe the art move with it, not just a playhead. Anti-slop gains a Motion section, stale-value and mobile-chart checks, and the focal-width check now applies only at 1024 px and wider.
- **Reference anatomy.** New `references/anatomy.md` describes the paper system UI, phosphor operational and editorial poster families in words.
- Palette selection, scale limits, required states and the anti-slop check now apply to every mode that creates or restyles UI, not only Full Redesign.

## 1.1.0 — 2026-10-30

- Project-derived palettes, `tokens.py validate-palette` and three examples: Paper menu, Research poster and Signal board.
- Free font choice with clear criteria for readability, language support, licensing and fallbacks.
- Layout checks from 390 to 2560 px, with wide-screen and 2K+ composition rules.
- Living ASCII engine with Halftone, Grey Tiles, Braille, Amber Glow and Old Monitor, plus a three-step mount. Old Monitor supports green/warm/cool phosphor presets or any colour.
- Standalone artwork mode renamed to ASCII Artwork.
- Clearer documentation, installation guidance and MIT/CC0 licensing and font credits.

Versions 1.2–1.3.x were private pre-release builds; the public line restarted at 1.0.0.

## 1.0.0 — v1

- Interface design and implementation guidance with light and dark themes, design tokens, accessibility and visual QA.
- Living ASCII examples with authored, procedural and audio-reactive graphics, pause and reduced-motion support.
- Personal and project installation for Codex, Claude Code, Grok Build and Antigravity, with backup support for updates.
- MIT License for skill code and documentation; CC0 1.0 for the Living ASCII examples, posters and audio study.
- English and Russian documentation and reproducible ZIP packaging with SHA-256 checksums.
