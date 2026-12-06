# Industrial Terminal Minimalism — Design DNA

The normative identity, within the scope chosen by the requester or project. [Scope and precedence](SKILL.md#scope-and-precedence) come first. MUST is a requirement; SHOULD is a default that needs a stated reason to depart from. Tokens hold values; this file defines how they are used. [validation/anti-slop.md](validation/anti-slop.md) turns these rules into a pass/fail check.

## Identity in one paragraph

A calm system interface in one hue chosen for the product (cool paper and graphite ink, a single-colour phosphor screen, or a saturated poster ground), one ink accent, solid ink bars for selection, thin functional rules, square panels and small precise labels. The screen is organised around a medium-sized **object** (an item, device, map, diagram or dataset) with an annotation layer around it, and dense, aligned secondary information. It reads as an instrument, not a landing-page template. Influences: light game system menus, industrial terminals, technical specimen sheets and operational displays. These are relationships to transfer, not screens to copy. See [reference anatomy](references/anatomy.md).

## Palette and themes

Project and brand colours, and an existing design system, come first. Otherwise the [palette guide](references/palette.md#choose-the-family) chooses a family and hue from the product: `paper` for calm tools and documents, `phosphor` for screens watched while something runs, `poster` for launch and marketing pages. The core pair below is the paper family at hue 220, in [light.json](tokens/light.json) and [dark.json](tokens/dark.json); it is one choice, not the default.

| Role | Paper (light) | Ink (dark, inverse) |
| --- | --- | --- |
| Canvas | `#ECEDED` | `#232527` |
| Surface | `#F4F5F5` | `#2C2F31` |
| Text / accent / focus / selected | `#313437` | `#D4D6D8` |
| Muted | `#66696C` | `#9EA2A5` |
| Border / divider | `#828588` / `#CDD0D2` | `#787C80` / `#3A3D40` |
| Error / info | `#9A3B35` / `#3D5866` | `#E8968F` / `#9DB8C6` |

- MUST keep it monochrome: hierarchy comes from size, weight, position, rules and the ink bar, not from colour. Error and info are the only extra hues, and they always come with words or a shape.
- MUST keep paper grounds near-neutral and their text graphite rather than pure black. Warm beige or cream grounds need a project reason.
- MUST generate every palette with the [generator](references/palette.md#generate-a-palette) and state the family, the hue and the product reason in one line. Choosing the core pair out of habit is a failure, like any other unexplained default.
- Banned in every family: purple-to-blue gradients, "startup purple", black + gold, multi-hue neon, gradient text, decorative glows.

**Theme controller.** Preserve the project's existing controller and supported themes. For a new one: an explicit user choice (light / dark / system) wins, then the project's configured default (default: system), then the OS preference, then light. Persist the user's chosen mode, not each resolved OS colour. Use one controller for UI, charts, canvas and native resources, and test both themes. [Tokens](tokens/README.md) provide values, not a controller.

## Scale and the focal object

- **Product UI** (apps, tools, dashboards, settings): the largest text is at most **2.5× body**. At most one focal number or title per screen.
- **Marketing and editorial pages:** the largest headline is at most **64 px** at 1440 px width and at most two lines. Larger type is allowed only on a poster-family page, with a stated reason.
- **The focal element is an object, not a headline:** a product view, item, device, map, diagram, chart of real data or an ASCII subject, at **30–50% of the content width**, with an annotation layer around it (labels, leader lines, coordinates, small readouts).
- **Secondary information is dense and small:** one or two steps below body, aligned to a shared grid, grouped by rules and alignment rather than boxes.
- Size tokens stop at `displayLarge` (64 px). There is no larger token, on purpose.

## Geometry, rules and grouping

| Element | Radius |
| --- | --- |
| Panels, sections, tables, rows, selection bars | 0 (`radius.panel`) |
| Inputs, secondary buttons | 2 px (`radius.control`) |
| Primary action | 0, solid ink fill |
| Toggles, knobs, status dots, tags | full (`radius.pill`) |

- The primary action is the only filled control on a screen; secondary controls are outlined or text.
- Group with space, alignment and a change of surface first. Use a 1 px rule where a boundary carries meaning. A border around every block is banned.
- Use asymmetry deliberately: unequal columns (7/5, 8/4), unequal block heights where content differs, an annotation column. Twin cards and uniform spacing everywhere are banned.
- Use the 4 px spacing family: tighter within a group, wider between groups, wider still at a change of meaning. Empty space needs a purpose.
- No decorative shadows. Overlays use a functional border or backdrop.

## Typography

A reading sans leads headings, body and controls. An optional technical mono (Departure Mono is a shipped default, not a requirement) serves labels, identifiers, readouts and tabular data. At most two families. The [typography contract](references/typography.md) owns roles, loading, fallback and scale; [foundation.json](tokens/foundation.json) holds defaults.

## Technical character

Technical labels are part of the identity: IDs, coordinates, timestamps, units, counts, short status codes. They MUST be consistent and plausible for the product, and synthetic values MUST be labelled as such. Banned: decorative fake codes (`[ SYS_OK ]`, `0x4F…`), fake command prompts on tasks that are not terminals, blinking cursors as decoration, and labels that mean nothing.

**Phosphor family.** Single-colour dark screens (green, amber, cyan, lime, yellow, red) are the choice when the product is an operational display: one hue at several brightness levels, near-black tinted ground, crisp text. Glow is allowed only on artwork and live-data marks, never on UI text. Banned: plain black with green text and nothing else, falling code rain, glitch, RGB split, CRT curvature, scanlines on UI.

## ASCII and motion

ASCII is an expressive medium for real subjects: the product's device, map, waveform or data, drawn with deliberate silhouette and density. The engine is the **default focal subject** whenever the product has one; skipping it needs a one-line reason. See [SKILL.md](SKILL.md#ascii-engine-the-default-focal-subject) and the [ASCII art guide](references/ascii-motion.md). Long separators use CSS or native rules, not characters.

- MUST: every new screen has at least one animated element tied to the product's subject, data or state.
- MUST: motion comes from data, state or a replay of real data. Marketing pages and empty or idle states may use a slow loop (an orbit, a replay). On working app UI the subject reacts to state: it turns into view on selection, shows activity while work runs, dims on error and rests when idle.
- MUST: charts, labels and readouts that move with the art use the same clock (the engine's `onFrame`), so pause and reduced motion stop them together.
- Motion vocabulary: stepped reveal, scan or draw-in, a state transition tied to a real action, data-reactive motion, a replay of real data. Selection and its indicator change immediately, never behind an animation.

[Motion QA](execution/motion-qa.md) owns cadence and lifecycle; [accessibility](references/accessibility.md) owns pause and reduced motion.

## Quality boundary

Conventional patterns are fine when real content and tasks justify them. Technical compliance and surface styling cannot compensate for weak hierarchy, inconsistent type, careless spacing, irrelevant imagery or a copied generic structure. Run [anti-slop.md](validation/anti-slop.md) and fix every FAIL before delivery.
