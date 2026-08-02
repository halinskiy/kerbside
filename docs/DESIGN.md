# Design system

The site is built on one closed set of decisions. Nothing on a page may introduce a
colour, a size, a gap or a curve that is not already in `src/styles/tokens.css`. That
constraint is what makes six unrelated sections feel like one hand made them.

## Where the rules come from

The approach is not invented here. It follows what the people who write about this for
a living have converged on:

- **Airbnb DLS** (Karri Saarinen and team). Components as a closed vocabulary rather
  than a growing pile of one-off screens; a search control that changes shape with
  context instead of being duplicated. That control is the centrepiece here.
- **Refactoring UI** (Adam Wathan, Steve Schoger). Closed scales instead of arbitrary
  values; hierarchy through weight, size and colour rather than borders everywhere;
  shadows in defined levels.
- **Practical Typography** (Matthew Butterick). Line length capped in `ch`, generous
  line height in body copy, tight negative tracking only at display sizes.
- **Material 3** on motion. One signature curve, durations grouped by the size of the
  thing being moved, and `prefers-reduced-motion` honoured everywhere.
- **Apple HIG** on hit areas and controls. Every input takes a click across its whole
  surface; nothing interactive is smaller than a comfortable target.
- **WCAG 2.2 AA** on contrast, measured rather than assumed. Secondary body text
  `--ink-500` is 5.41:1 on white and 5.01:1 on the muted surface; `--ink-700` is
  10.86:1; white on `--brand-600` is 5.91:1; the "no faults" green was darkened to
  `#0c7a4f` for 4.82:1 on its own tint, and footer text sits at 6.39:1 on near black.
  The one deliberate exception is `--ink-300` placeholders at 3.85:1, which never carry
  information: every field keeps a permanent visible label above it.

## The eight token groups

`tokens.css` is the only file allowed to define a value. Each group is a closed scale:
pick a step, never a number in between.

1. **Colour** — a neutral ramp does 95% of the work. Brand blue is reserved for the
   primary action on a screen. Green means "no faults found", never decoration.
2. **Typography** — two families. `Inter Tight` for display, `Inter` for text. Nine
   sizes, four line heights, four tracking values, four weights.
3. **Space** — 4pt base, thirteen steps. Named by size, not purpose, so padding, gap
   and margin all draw from the same rhythm.
4. **Radius** — six steps, `--r-pill` for anything capsule shaped.
5. **Elevation** — three levels. Level 3 is the only one allowed to travel.
6. **Motion** — one signature curve, `cubic-bezier(0.35, 0, 0, 1)`, and five durations.
   Every reduced motion preference collapses them to 1ms at the token level, so no
   component has to remember.
7. **Layout** — container widths, gutters, and the three vertical rhythms below.
8. **Z-index** — five named layers. The header always sits above the morph; the sheet
   above both.

## Vertical hierarchy

Three rhythms own every vertical gap on the site, and nothing else sets one:

| Token | Job |
| --- | --- |
| `--rhythm-section` | between sections, 80px to 152px fluid |
| `--rhythm-block` | from a section head to its body |
| `--rhythm-stack` | between siblings inside a stack |

A section is therefore always `.section > .container > .section__head + content`. If a
new screen needs a different gap, the answer is to pick a different rhythm, not to add
a margin.

## The two morphs

### Search: hero to header

One panel exists in the document, not two. It is painted inside the fixed header and
pushed down onto its hero slot with a transform. Two quantities drive it, and keeping
them separate is the whole trick (`src/lib/useSearchMorph.ts`):

```
offset = max(0, slotTop - scrollY - restTop)     position
t      = clamp01((scrollY - (travel - RANGE)) / RANGE)   appearance
```

`offset` makes the panel travel 1:1 with the page, exactly like any other element in
the hero, until its top meets the header and it parks. `t` resolves width, height and
the cross fade between the two layouts over the last 320px of that journey, so the
collapse finishes at the precise pixel the panel docks.

Both are pure functions of `scrollY`. Nothing springs toward a target that scroll is
dragging away, which is the usual source of stutter in this pattern, and the whole
thing reverses for free. `t` is deliberately linear: an eased ratio saturates early and
leaves a fully shrunk panel floating below the header.

Below 900px the morph switches off and the same panel becomes a fixed action bar, which
is the honest mobile version of the control rather than a shrunken desktop one.

### Service card to sheet

The sheet starts as the exact rectangle of the card that opened it and grows into its
resting layout (`src/components/ServiceSheet.tsx`). Geometry is animated directly rather
than scaled, so text never distorts on the way. Its resting position is written in CSS
in px-resolvable values, which is what lets the morph override all four sides inline and
hand them back on close. Closing rereads the card rectangle first, so the return stays
honest if the grid reflowed underneath.

## Icons

Solid only. Filled shapes, no strokes, one weight, drawn on a 24 grid. Two glyphs were
redrawn during build because they read as smudges at 20px: a car-in-brackets became a
dial with a needle, and a battery outline became a charging plug. When an icon fails,
the metaphor changes, not the style.

## Motion inventory

Everything that moves on the site, in full:

- the search morph and the card to sheet morph, above
- one entrance: 14px up plus a fade, staggered by `--i`, applied once per element
- the hero headline rising out of a line mask
- the step rail drawing itself in as the reader descends
- a review lane on a slow marquee, paused on hover or focus
- the coverage hub pulsing, and city labels fading in with their region
- hover and press states on controls, all on the signature curve

Every one of them is off under `prefers-reduced-motion`, the marquee becoming a
scrollable lane rather than a frozen one.
