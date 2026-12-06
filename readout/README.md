# Readout

Design and build interfaces that read like instruments: a living ASCII subject with small, precise readouts around it instead of an oversized headline; one hue per page, chosen for the product; an anti-slop check; responsive layouts.

Start with [SKILL.md](SKILL.md) and choose a task mode:

| Mode | Use it for |
| --- | --- |
| Quick Edit | Fix a specific component or layout problem. |
| Visual Restyle | Refresh the visual identity while preserving layout and information architecture. |
| Full Redesign | Explore three distinct directions, choose one, then implement it. |
| ASCII Artwork | Create standalone artwork from a source or concept, with motion when requested. |

[STYLE.md](STYLE.md) defines the visual principles. [Palette guidance](references/palette.md) chooses a family and hue for each product and covers the generator and the core Paper / Ink pair; [anti-slop.md](validation/anti-slop.md) is the pass/fail check for every new screen; [typography guidance](references/typography.md) helps you choose fonts freely.

Living ASCII is the default focal subject: the product's own device, place, map or data, often built in 3D and moved by data or state. The [worked examples](examples/pages/README.md) (landing page, desktop app, dashboard) show the wiring, and the [kits](examples/living-ascii/kits/README.md) provide 3D sources and a QA sheet. The renderer follows the subject's shape: Grey Tiles for machines of several parts, Halftone for curved or detailed assemblies, Braille for maps and thin devices, Old Monitor or Amber Glow on phosphor pages. See the [ASCII art guide](references/ascii-motion.md) and the [renderer selection guide](references/ascii-renderers.md#renderer-selection-decision-model). Pages that use the engine must be served over `http://`.

## Canonical ownership

Each topic has one canonical owner. Other files summarize and link; links do not imply a requirement to read every owner.

| Topic | Canonical owner |
| --- | --- |
| Applicability, project priorities, cards/demo data, four modes, direction choice, reading router | [SKILL.md](SKILL.md) |
| Identity invariants, boundaries and user/project/system theme precedence | [STYLE.md](STYLE.md) |
| Discovery questions and concise design intent | [Product analysis](reasoning/product-analysis.md) |
| Composition, three distinct concepts and preview/selection procedure | [Composition](reasoning/composition.md) |
| Transferable aesthetic references, without copyrighted imagery | [Visual references](references/visual-reference.md), [reference anatomy](references/anatomy.md) |
| Choosing a palette family and hue per product, the generator and the core Paper / Ink pair | [Palette](references/palette.md) |
| Font roles, user fonts, verification, fallback and synthesis | [Typography](references/typography.md) |
| Accessibility criteria, semantics, contrast, targets, pause/reduced-motion requirements | [Accessibility](references/accessibility.md) |
| ASCII subject choice, renderer by size, 3D recipe, art direction and motion rules | [ASCII art guide](references/ascii-motion.md) |
| Code kits (3D sources, QA sheet) and mount options | [Kits](examples/living-ascii/kits/README.md) |
| Worked examples per page type | [Worked examples](examples/pages/README.md) |
| Objective anti-slop measurements | [`scripts/measure.mjs`](scripts/measure.mjs) |
| Renderer approval/source limits, sampling, glow, cadence and hysteresis parameters | [Renderer appendix](references/ascii-renderers.md) |
| Architecture, components, state/data preservation and responsive implementation | [Frontend execution](execution/frontend.md) |
| Rendered inspection, interaction evidence, correction and final evidence record | [Visual QA](execution/visual-qa.md) |
| General motion cadence, scheduler/lifecycle and temporal-evidence procedure | [Motion QA](execution/motion-qa.md) |
| Independent acceptance outcomes and compact evaluation scale | [Rubric](validation/rubric.md) |
| Pass/fail check against generic AI-generated output | [Anti-slop](validation/anti-slop.md) |
| Token schema, generated resources and validation commands | [Token guide](tokens/README.md); values in [foundation](tokens/foundation.json), [light](tokens/light.json), [dark](tokens/dark.json), [motion](tokens/motion.json) |
| Original runnable artwork/mechanics and example-specific APIs | [Living ASCII example index](examples/living-ascii/README.md) and the selected example's files |
| Client-specific installation/discovery/activation | [Adapters](adapters/README.md); guidance in [verification](adapters/verification.md) |
| Licenses and font credits | [NOTICE.md](NOTICE.md) |
| Installed-bundle orientation / revision history | This README / [CHANGELOG.md](CHANGELOG.md) |

## Install and use

Use the repository's `install.py` or copy this whole folder to your client's skills directory. Project scope is recommended for one product. Keep the relative resources, [MIT License](LICENSE) and [CC0 example dedication](examples/living-ascii/LICENSE.txt). See [adapters](adapters/README.md) for locations and invocation.

Start a new session and invoke the skill explicitly; agents do not always pick it up automatically.

Run token checks from this folder with Python 3.10+:

```sh
python scripts/tokens.py check
python scripts/tokens.py validate
python scripts/test_tokens.py
```

See [CHANGELOG.md](CHANGELOG.md) for changes and [NOTICE.md](NOTICE.md) for licenses and font credits.
