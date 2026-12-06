# Composition

Read [product analysis](product-analysis.md) first. [STYLE.md](../STYLE.md) fixes the identity and the [scale limits](../STYLE.md#scale-and-the-focal-object); it does not choose the information architecture. [Reference anatomy](../references/anatomy.md) describes the families to draw from.

## Start from the focal object

Before any layout, answer in one line each:

1. **What is the object?** The thing the user inspects or acts on: an item, device, file, route, map, dataset, conversation. Not a slogan.
2. **What annotates it?** The labels, values, states and coordinates that make it understandable at a glance.
3. **What is secondary?** Everything else, set small and dense, aligned to the same grid.

Then build the screen around that object at 30–50% of content width. If the honest answer to (1) is "a headline", rethink the page: show the product, its output or its data instead.

## Composition moves

Each direction uses at least two of these, chosen for the content:

- **Asymmetric split:** 7/5 or 8/4 columns; the object in the wide column, annotations or a status column in the narrow one.
- **Ruled index list:** rows on thin rules, values right-aligned, selection as a solid ink bar.
- **Spec-sheet table:** label/value pairs with units, dotted or thin leaders.
- **Annotated object:** leader lines from the object to small labels.
- **Readout strip:** a row of small label/value readouts along an edge, not cards.
- **Margin notes:** a narrow column of short notes aligned to what they explain.
- **Inverted tab row:** the current tab or mode as a solid ink bar.
- **Data numeral:** one large number that is real data with its unit and source, never decoration.

## Three directions (Full Redesign only)

Produce exactly three meaningfully different concepts before implementation.

**Distinctness contract.** The directions differ in **focal object** (what is inspected), **structure** (which moves and which reading order), and **density** (one sparse, one medium, one dense). They do not differ by headline size: every direction obeys the same [scale limits](../STYLE.md#scale-and-the-focal-object). Recolouring or rearranging the same panels fails. **Same-screen test:** if swapping two directions' panels produces the other one, redo both.

For each direction give:

- A name and a one-sentence thesis tied to the product's goal.
- What the user sees first and next, and why; the moves used; density and type roles.
- The palette: the project's colours, or a family and hue chosen from the [palette table](../references/palette.md#choose-the-family) with a product reason. Across the three directions, use at least two families or clearly different hues unless the project's own colours fix it.
- One or two motion or ASCII opportunities with a real subject, or a reason for none.
- The main usability or implementation trade-off.

**Real content.** Preview the same real screen with actual labels and records from available product data or clearly labelled sample datasets; name the source. No lorem ipsum or placeholder copy. If real data is unavailable, say so and mark the preview **limited**.

**Previews.** Render each direction full size at 1440 px, plus 390 px. Thumbnails alone fail. Keep previews disposable; do not build three apps.

**Self-review.** Before presenting, run [anti-slop.md](../validation/anti-slop.md) on each preview and the distinctness contract. Redo failing directions rather than presenting them.

**Selection gate.** Present A/B/C and stop for the requester's choice, blend or replacement, unless they explicitly delegated it; then choose and record why. Implement one direction.

## Compose from product needs

- **Prioritise by outcome.** Emphasis follows the user's next decision. Equal-looking elements must actually be peers.
- **Group by meaning,** using proximity, alignment, rules and a surface change before any container. A card is for an independent object or bounded interaction; a table is for comparison.
- **Pick a reading or working sequence:** narrative, comparison, search, direct manipulation, staged entry or monitoring each need different space. Do not import a hero, sidebar or KPI row because other products have one.
- **Balance density with comprehension.** Expert, frequent work can be compact; unfamiliar decisions need explanation. Shrink chrome before content or hit targets.
- **Negative space is relational:** it separates groups or gives the object room. Remove accidental dead zones.
- **Transform for space.** At 390 px reconsider priority, grouping and navigation; do not just stack the desktop in DOM order. Keep the focal object and the main task reachable.
- **Design the states.** Empty, loading and error states are part of the composition, with the same identity and real copy.

## Questions before implementation

Can the user identify the purpose and next action? Does the focal object deserve its place? Is anything large that should be small? Would the layout still make sense without decorative ASCII? Correct an unconvincing answer by changing composition or content, not by adding ornament.
