# Identity tokens

`light.json` and `dark.json` hold the core **Paper / Ink** pair: cool paper with graphite ink, and its exact inverse. Project/brand colours take precedence; other palettes come from the generator. See [palette](../references/palette.md) and [typography](../references/typography.md).

`light.json` and `dark.json` share primitive/semantic/component keys. `foundation.json` defines spacing, geometry, and typography-role defaults; `motion.json` defines reusable timing resources. The format is a small local schema with `$type`/`$value` leaves, not a claim of full DTCG interchange support.

Aliases reference a complete token path in the merged theme, such as `{primitive.color.paper}` or `{semantic.font.body}`. They must preserve type and resolve without cycles. Supported types: six-digit opaque hex color; dimension in px/rem/em/ch or zero; integer-ms duration; nonnegative finite number; CSS fontFamily string; shadow limited to none. No partial string interpolation is supported.

## Layers and generated names

- Primitive palette/size values: `primitive.color.paper` becomes `--readout-p-color-paper`.
- Semantic roles: `semantic.color.canvas` becomes `--readout-color-canvas`; `semantic.font.navigation` becomes `--readout-font-navigation`.
- Optional component aliases: `component.button.bg` becomes `--readout-c-button-bg`. These do not require a particular component architecture.

Generate [generated.css](generated.css) with `python scripts/tokens.py build`. The CSS alone defaults to light with explicit `data-theme="light|dark"` support; it does not implement system preference detection or persistence. Resolve [user/project/system theme precedence](../STYLE.md#palette-and-themes) in the app's single theme controller, then set `data-theme` and the corresponding native-control `color-scheme`. `check` detects generated-file drift; `validate` checks aliases, units, theme parity, declared contrast pairs, motion contracts, and local Markdown links. Run from the bundle root. These checks cannot evaluate composition, typography cohesion, or rendered motion quality.

## Typography and context

Display, body, heading, technical, data, navigation, control, status, and marker families have explicit semantic roles. Display/heading/body/data/navigation/control/status default to the reading sans stack; technical/marker default to optional Departure Mono with mono fallbacks; a verified project-selected mono can replace that default. For a justified short instrument display, map display to technical once at the product-role level. Follow [typography](../references/typography.md), not arbitrary overrides per component.

Size primitives include readable text and several display choices. Semantic size values are starting choices; select a coherent product scale from content/platform and document changes. There is no universal maximum page width, display size, grid, density, or breakpoint token. Reading measure, density, layout and required 390–2560 width coverage follow [frontend responsive guidance](../execution/frontend.md#responsive-and-platform-behavior).

## Contrast and timing contracts

Text/muted/accentText/error/info are tested at 4.5:1 on canvas/surface. Border/focus are tested at 3:1 on those surfaces. OnSelected is tested at 4.5:1 on selected/selectedHover. The offset focus ring sits on the surrounding surface, not inside an inverted fill. AccentSeed/divider are decorative; new combinations, imagery, transparency, and charts require actual composed-color measurement.

Default decorative duration/steps give 8 steps/sec; selection state and its primary indicator use zero duration/steps. Separate expressive effects may use the decorative cadence. Real input/state response has zero intentional delay. Timing tokens are resources, not instructions to animate every component. Validate actual effects using [motion QA](../execution/motion-qa.md).

For native projects resolve aliases into their existing resource system and convert web reference units appropriately; see [frontend execution](../execution/frontend.md). No CSS framework or runtime dependency is required.

Motion duration/steps describe an optional short sequence. `ambientCycle` is an example periodic cycle, not a run-time cap; `reactiveFps` is a sampling default. Lifecycle and controls determine eligibility, with no universal repeat ceiling.

## Generate or validate a palette

Generate from a theme brief (from this bundle's root):

```sh
python scripts/tokens.py generate brief.json --out palette.json --css my-product
```

The brief is `{"family": "paper" | "phosphor" | "poster", "hue": 0-360, ...}`; see [palette](../references/palette.md#generate-a-palette) for each family's fields. The command works in OKLCH, adjusts lightness until every declared pair passes, writes the palette JSON, and with `--css` prints `[data-palette="my-product"][data-theme=...]` blocks that override the `--readout-color-*` roles. It exits non-zero if a pair cannot pass.

Validate a hand-mapped palette with `python scripts/tokens.py validate-palette palette.json`. Format: `{"light": {"canvas": "#RRGGBB", ...}, "dark": {...}}`, one or both themes, each with exactly canvas, surface, text, muted, accentSeed, accentText, border, divider, focus, selected, onSelected, selectedHover, error and info as opaque six-digit hex. Every declared pair is printed with the tightest one; failures exit non-zero. Decorative accentSeed and divider still need inspection in context.

Unit tests: `python scripts/test_tokens.py`.

## Radius and size

`radius.panel` (0), `radius.control` (2px) and `radius.pill` (999px) implement the [geometry table](../STYLE.md#geometry-rules-and-grouping). Display sizes stop at `displayLarge` (4rem, 64px) to enforce the [scale limits](../STYLE.md#scale-and-the-focal-object).
