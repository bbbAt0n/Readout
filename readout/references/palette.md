# Palette

## Order of precedence

1. **The project's own colours** (brand, existing tokens, existing design system). Map them to the roles below, validate, and keep every theme the project already supports.
2. **Otherwise choose a family and a hue for this product** from the table below, and generate the palette. There is no default family: the core Paper / Ink pair is the right answer only when the product is a calm tool or document, not because it comes first.

Write one line before any code: `Palette: <family>, hue <n> (<what in the product it comes from>), because <reason>.` Do not invent hex values by hand; generate and validate them.

## Choose the family

Every family is monochrome: one hue at several lightness levels, plus error and info. What changes between products is the family and the hue.

| The product is… | Family | Hue from the product's world |
| --- | --- | --- |
| Watched on a screen while something runs: control room, monitoring, fleet, telemetry, alarms, logs, a machine or kiln controller, a developer console | `phosphor` (dark) | 145 green, 75 amber, 195 cyan, 125 lime, 25 red. Pick the hue the domain already uses (amber for heat, cyan for water or power, green for network) |
| Announced or sold: a launch or product landing page, an event, a campaign, an editorial feature | `poster` (light) for the page, with `phosphor` at the same hue for its dark theme | 115 lime, 95 yellow, 200 cyan, 30 orange. Choose from the product's material, place or brand |
| Read, written or managed calmly: documents, settings, finance, health, reference, most desktop tools and forms | `paper` (light + dark) | 220 steel (the core pair), 165 sea or field, 60 clay, 280 ink. Use `tint` 0.010–0.020 so the hue shows; below 0.008 it reads as plain grey. Add `signalHue` for one vivid accent with a meaning (live data, selection, risk) |

A product can sit between rows. A hardware landing page can use poster for the hero and paper for the spec sections; a desktop app for a machine that runs can use phosphor for its live panel. Decide, state it, and keep one hue across the page.

**Acid colour** comes from this table, not from effects: a poster ground at a vivid hue (lime `#DBEC36`, cyan `#62F7FF`, yellow `#FFDC4F` from the generator), or a phosphor screen whose text is the vivid hue (cyan `#06D8D9`, amber `#FCAB05`). It is flat colour: one hue, no glow on UI, no gradients, no second neon hue.

**Do not choose by habit.** Two products from different domains should not land on the same family and hue. If yours matches the worked example you opened, check that the product, not the example, chose it.

## The core pair

The `paper` family at hue 220, pre-generated: cool, near-neutral paper with graphite ink, and its exact inverse. Monochrome: ink is the accent, the focus ring and the selection bar. Text/canvas contrast is about 10.5:1, which keeps it calm rather than harsh.

| Role | Paper (light) | Ink (dark) |
| --- | --- | --- |
| canvas | `#ECEDED` | `#232527` |
| surface | `#F4F5F5` | `#2C2F31` |
| text | `#313437` | `#D4D6D8` |
| muted | `#66696C` | `#9EA2A5` |
| accentSeed / accentText | `#313437` | `#D4D6D8` |
| border | `#828588` | `#787C80` |
| divider | `#CDD0D2` | `#3A3D40` |
| focus | `#313437` | `#D4D6D8` |
| selected / onSelected | `#313437` / `#F4F5F5` | `#D4D6D8` / `#232527` |
| selectedHover | `#404346` | `#C2C5C7` |
| error | `#9A3B35` | `#E8968F` |
| info | `#3D5866` | `#9DB8C6` |

All 32 declared pairs pass `python scripts/tokens.py validate`. Tightest: light muted/canvas 4.709:1 (4.5 required), dark border/surface 3.205:1 (3 required).

## Generate a palette

Write a small brief and run `python scripts/tokens.py generate brief.json --out palette.json` from the bundle root. Add `--css my-name` to also print a `[data-palette="my-name"]` block for the generated CSS. The command works in OKLCH, moves lightness only until every declared contrast pair passes, and exits non-zero if it cannot.

| Family | Brief | Produces | Use for |
| --- | --- | --- | --- |
| `paper` | `{"family": "paper", "hue": 220, "tint": 0.004, "signalHue": null}` | light + dark | Most products. `hue` tints the ground and ink (220 = cool, the default); `tint` is ground chroma, 0–0.03. `signalHue` adds one accent only when it has a declared meaning (selection, live data or risk). |
| `phosphor` | `{"family": "phosphor", "hue": 145}` | dark only | Operational displays: monitoring, tactical, telemetry, logs. One hue at several brightness levels on a near-black tinted ground: 145 green, 75 amber, 95 yellow, 25 red. `alertHue` overrides the single alert colour. |
| `poster` | `{"family": "poster", "hue": 115}` | light only | Marketing or editorial surfaces only, never working app UI. One saturated ground with near-black ink. |

Rules for every generated palette:

- The ground stays near-neutral (paper) or near-black (phosphor). Saturated colour is a signal or a poster ground, never a general background.
- One accent at most, and it must mean something. Paper and phosphor need none by default.
- Glow is an artwork treatment, not a palette colour; see the [renderer appendix](ascii-renderers.md).
- Render both themes and inspect them. Passing contrast does not prove the palette suits the product.

## Validate a hand-mapped project palette

`python scripts/tokens.py validate-palette palette.json` checks `{"light": {...}, "dark": {...}}` (one or both) with exactly these roles: canvas, surface, text, muted, accentSeed, accentText, border, divider, focus, selected, onSelected, selectedHover, error, info. Text-like roles need 4.5:1 on canvas and surface; border and focus need 3:1; onSelected needs 4.5:1 on selected and selectedHover. The [token guide](../tokens/README.md#contrast-and-timing-contracts) owns the full contract.

## Full Redesign directions

When the project has its own colours, at least one direction keeps them. When it has none, the three directions use at least two different families or clearly different hues, each with a product reason. A palette change never stands in for a different layout: the [distinctness contract](../reasoning/composition.md#three-directions-full-redesign-only) still applies.
