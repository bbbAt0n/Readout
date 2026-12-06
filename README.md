# Readout

[English](README.md) | [Русский](README.ru.md)

An agent skill for designing and building interfaces that read like instruments: the product's own device, place, map or data drawn as a living ASCII subject, surrounded by small, precise readouts. It is a way of designing, not a set of templates: the palette, the renderer and the layout are chosen for each product.

Formerly **Industrial Terminal Minimalism** (1.x). See [Upgrading from 1.x](#upgrading-from-1x).

## What you get

- **A palette chosen for the product.** One hue per page, in one of three families: cool paper and graphite ink for calm tools and documents, a single-colour phosphor screen (green, amber, cyan, lime) for things watched while they run, a vivid poster ground for launch pages. `tokens.py generate` builds and contrast-checks it in OKLCH. See [palette guidance](readout/references/palette.md).
- **A living focal subject.** The Living ASCII engine draws the product's own subject, often in 3D from simple primitives, and moves it with data or state. Charts and readouts move on the same clock. Five renderers (Halftone, Grey Tiles, Braille, Amber Glow, Old Monitor) are chosen by the subject's shape. See the [ASCII art guide](readout/references/ascii-motion.md).
- **Worked examples and kits:** a landing page, a desktop app and a dashboard that show the wiring; a 3D kit; a QA sheet for the engine; and `measure.mjs` for layout numbers.
- **An anti-slop check** every screen must pass: no giant headline, no border on everything, no startup template, no palette or renderer chosen by habit, real empty, loading and error states.
- **Free font choice**, guided by readability, purpose, language coverage, licensing and fallbacks; no imposed font.
- **Layout checks at 390, 768, 1440, 1920 and 2560 px**, with rules for wide and 2K+ screens.
- **Four task modes:** Quick Edit, Visual Restyle, Full Redesign (three directions, you pick one) and ASCII Artwork.

## Install

Requires **Python 3.10+**, standard library only. Download and extract the ZIP from [Releases](https://github.com/bbbAt0n/readout/releases), or clone:

```sh
git clone https://github.com/bbbAt0n/readout.git
cd readout
```

Run `python install.py --agent <client>` from the extracted or cloned folder for a personal installation. For one product, project scope is recommended:

```sh
python install.py --agent codex --scope project --project "/path/to/project"
```

| Client | Personal install | Invocation |
| --- | --- | --- |
| Codex | `python install.py --agent codex` | `$readout` |
| Claude Code | `python install.py --agent claude` | `/readout` |
| Grok Build | `python install.py --agent grok` | `/readout` |
| Antigravity App/IDE | `python install.py --agent antigravity` | `/readout` |
| Antigravity CLI | `python install.py --agent antigravity-cli` | `/readout` |

Locations are relative to your home directory (personal) or project root. Append `/readout` to each path:

| Client | Personal | Project |
| --- | --- | --- |
| Codex | `.agents/skills` | `.agents/skills` |
| Claude Code | `.claude/skills` | `.claude/skills` |
| Grok Build | `.grok/skills` | `.grok/skills` |
| Antigravity App/IDE | `.gemini/config/skills` | `.agents/skills` |
| Antigravity CLI | `.gemini/antigravity-cli/skills` | `.agents/skills` |

Codex and Antigravity share a project destination; install one copy when using both. In the Antigravity IDE, you can also name the skill explicitly in the agent panel.

Add `--dry-run` to preview the destination. Add `--update` to install a new version with a backup; keep the same scope and project options. To install manually, copy the entire [skill folder](readout/) to the chosen location with its relative resources. On Windows, `py -3` can replace `python`; on macOS/Linux, use `python3` if needed.

Start a new session and invoke the skill explicitly; agents do not always pick it up automatically.

## Quick start

```text
$readout Redesign the dashboard in src/ for our telemetry product. Derive the palette from our brand colours and make the live sensor map the focal subject.
```

Pages that use the ASCII engine load ES modules, so serve them over `http://` (for example `python -m http.server`) instead of opening the file.

## Upgrading from 1.x

Readout 2.0 is the renamed Industrial Terminal Minimalism, and it breaks 1.x projects in three ways:

- **New skill name.** It installs to a `readout` folder and is invoked as `/readout` (or `$readout`). Delete the old `industrial-terminal-minimalism` folder after installing, or your agent loads both. The installer tells you if it finds one.
- **New CSS prefix.** Design-token custom properties are `--readout-…` instead of `--itm-…`. In an existing project, replace the prefix or regenerate the tokens.
- **New palettes.** The warm default and the three 1.1 example palettes are gone; palettes are now generated per product.

The full list is in the [changelog](readout/CHANGELOG.md).

## Checks (optional, for contributors)

```sh
python -X utf8 scripts/release.py check
python -X utf8 readout/scripts/tokens.py check
python -X utf8 readout/scripts/tokens.py validate
```

## License

Released under the [MIT License](LICENSE). The Living ASCII examples, posters and audio study are dedicated to the public domain under [CC0 1.0](readout/examples/living-ascii/LICENSE.txt). What you build with the skill is yours. See [NOTICE.md](readout/NOTICE.md) for font credits.
