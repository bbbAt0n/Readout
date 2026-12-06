# Anti-slop check

Run this on the **rendered** result of every new or restyled screen, at 1440, 768 and 390 px, in both themes. Mark each item PASS or FAIL with what you observed. **Any FAIL means redo that part before delivery.** A narrow Quick Edit checks only the items it touches.

## 1. Scale

| Check | FAIL when |
| --- | --- |
| Headline size | Product UI: the largest text is more than 2.5× body. Marketing: the largest headline is over 64 px at 1440 wide or runs past two lines (poster family excepted, with a stated reason). |
| Focal object | The screen's focal element is a headline, slogan or giant number with nothing to inspect, instead of an object (product view, item, map, diagram, real data, ASCII subject). At 1024 px and wider it is outside 30–50% of content width. (On phones every object is near full width; check priority instead.) |
| Annotation layer | The focal object has no surrounding labels, readouts or leader lines, so the composition is a lone picture plus copy. |
| Secondary density | Supporting information is as large as primary information, or spread out into big, sparse blocks. |

## 2. Layout

| Check | FAIL when |
| --- | --- |
| Startup hero | Centred big headline + subheading + one button, followed by a row of 3–4 identical cards. |
| Mechanical symmetry | Equal columns, equal block heights and equal spacing everywhere; "twin" cards that differ only in text. |
| Borders everywhere | Every block or card sits in its own thin frame. Grouping should come from space, alignment and a surface change; rules only where a boundary means something. |
| One radius | The same corner radius on every element. Panels are square, controls 2 px, toggles/tags pill; the primary action is the only filled control. |
| Template structures | Badge or pill above the headline; "trusted by" logo row; testimonial carousel; three-tier pricing as filler; sidebar + four KPI cards + one line chart; every section the same width and rhythm; everything centred. |
| Style clichés | Decorative `[ SYS_OK ]`-style codes, fake prompts, blinking cursors, scanlines on UI, ASCII box frames around blocks. |
| Example clone | The page is a [worked example](../examples/pages/README.md) with the names changed: the same section order, column split and panel set, with the product swapped in. The layout must come from this product's needs ([composition](../reasoning/composition.md)). |

## 3. Colour and graphics

| Check | FAIL when |
| --- | --- |
| Palette | Colours are not the project's, or a generated and validated palette (the core pair counts as paper, hue 220) with a one-line family, hue and product reason. |
| Default by habit | The family and hue do not follow the product in the [palette table](../references/palette.md#choose-the-family): a control-room or machine screen on grey paper, a launch page on the core pair with no reason, a paper tint so low the hue cannot be seen. |
| Banned colour | Purple-to-blue gradient, "startup purple", black + gold, multi-hue neon, gradient text, decorative glow on UI. |
| AI graphics | Glass or plastic abstract 3D shapes, glossy 3D icons with glow, stock photos of people with no context. |
| Icon filler | A decorative icon on every card or list item "for looks". Icons appear only where they carry meaning. |
| ASCII | Engine art without a product subject (torus, cube, sphere demos); a black glow panel inside a paper page; a Glow renderer on a paper page. |
| Renderer by habit | The renderer does not follow the subject's shape and the page's family in the [renderer table](../references/ascii-motion.md#2-pick-the-renderer): Halftone for a map or a machine of boxy parts, a paper renderer on a phosphor page where Old Monitor fits. |

## 4. Copy

| Check | FAIL when |
| --- | --- |
| Clichés | Any of: revolutionary, seamless, unlock your potential, innovative solution, next-gen, cutting-edge, empower, supercharge, game-changer, effortless, all-in-one, take it to the next level. |
| Specificity | A claim has no fact, number, unit or concrete action behind it. |
| Repetition | Card or list descriptions share one length and sentence pattern ("X helps you Y with Z" three times). Vary length and structure according to content. |
| Truth | Synthetic metrics, testimonials or progress presented as real. |

## 5. Real UX

| Check | FAIL when |
| --- | --- |
| States | Any new screen lacks a rendered empty, loading or error state. |
| First view | The page opens in an idle or empty state when the brief describes a working one (a firing in progress, a live farm). Open on the working state; keep the others one click away. |
| Stale values | In an error or lost-connection state, a value that is no longer current still looks live. Every affected value must be marked: dimmed, dated ("frozen at 16:02"), or replaced. |
| Mobile | The 390 px layout is the desktop layout stacked in DOM order without reconsidering priority, or anything overflows or clips. |
| Mobile charts | A chart at 390 px has labels under 11 px, or is the desktop chart scaled down. Show a shorter span or scroll the chart locally. |
| Controls | A visible control does nothing, or focus and selection are not visible. |
| Selected bar | Any text inside a selected (solid ink) row or tab is not in the `onSelected` colour: secondary lines, muted labels and status words included. A muted line on a vivid selection bar drops below 4.5:1. |

## 6. Motion

| Check | FAIL when |
| --- | --- |
| Presence | A new screen has no animated element, and no one-line reason is given. |
| Purpose | The animation is not tied to the product's subject, data or state: a decorative loop, a generic shape, a spinner standing in for the subject. |
| Recognition | In the [QA sheet](../examples/living-ascii/kits/README.md#qa-sheet) engine row, the subject cannot be named without its caption (a blob, a flat dot field, a sliver). |
| Moves together | Only a playhead or one dot moves while the chart, labels and readouts it describes stay frozen; or they run on a different clock from the art (one moves under reduced motion or pause, the other does not). |
| Still frame | The reduced-motion pose (0 s) is empty, mid-transition or says nothing about the subject. |

## Record

List each section with PASS / FAIL and one line of evidence (screenshot name, [`measure.mjs`](../scripts/measure.mjs) value or observation). Paste the `measure()` output at 1440 and at 390 px as printed, after the last change; do not retype or round it. A headline in a narrow column often fits two lines at one width and wraps to four at another. Put it in the [visual QA evidence record](../execution/visual-qa.md#evidence-record).
