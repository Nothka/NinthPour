# Ninth Pour — Design Package (Tier 1)

## 1. Brand premise
Ninth Pour. In a pour over you pour again and again until it comes right, and the last
pour is the finished cup. The roastery works in small batches and ships within days of
roasting, and the roast date is printed where you cannot miss it. The whole site teaches
and sells one idea: **you can see the date.**

## 2. Palette (from the footage world: dark roastery at first light)
```css
:root{
  --canvas:#181310;        /* deep espresso brown, warm, never pure black */
  --canvas-2:#1F1814;      /* alternating section ground */
  --panel:#241C17;         /* cards and raised surfaces */
  --line:#3A2E26;          /* hairlines on dark */
  --accent:#A9C089;        /* raw green bean, before the roast */
  --accent-hover:#C0D6A2;
  --accent-muted:#55684A;  /* borders, glows, particles at whisper level */
  --text-primary:#F2E9DE;  /* warm bone */
  --text-secondary:#B7A797;
}
```
Green goes in, brown comes out. The accent appears only on the call to action, focus
states, the stamp, and one or two moments of emphasis.

## 3. Type trio
- Display: **Fraunces** (variable, WONK 1, SOFT 60; weights 400/600/700) — soft serif, handmade
- Body: **Karla** (400/500/700) — warm grotesque, quiet
- Mono: **DM Mono** (400/500) — dates, labels, the stamp

## 4. Band map (hero 600vh, scroll range 500vh, ramp 0.02 ≈ 10vh)
| Band | Range | Footage moment | Copy (verbatim) | Entrance |
|---|---|---|---|---|
| 1 | 0.00–0.20 | the ribbon just begins to fall toward the empty cup | "Nine pours to get it right." | drift-down |
| 2 | 0.24–0.44 | the stream lands, crema blooms | "The ninth one is yours." | word-punch with overshoot |
| 3 | 0.48–0.68 | the cup fills, steam climbs | "Roasted this week, not last season." | blur-to-sharp |
| 4 | 0.76–1.00 | the cup full and still, steam curling | H: "Ninth Pour" / S: "Small roasts. The date is on the bag." / CTA: "Shop the shelf" | word-by-word rise, staged settle |

Text lives in the LEFT half. The cup and the pour hold the right third. Action lane stays clear.

## 5. Static hero copy (phones, reduced motion)
H: "Nine pours to get it right. The ninth one is yours."
S: "Small batch coffee, roasted this week, with the date on the bag."
CTA: "Shop the shelf"

## 6. Below the fold (the journey leads to the form or the shop)
1. **The promise** — the settle carries into a short statement of the one idea.
2. **Look at the bag** — the signature section. The roast date stamp, big.
   Interactive moment lives here: press and hold to stamp a bag with today's date.
   Completing it lights the section's three facts in sequence.
3. **How it works** — three steps, equal treatment: pick a roast, we roast Monday, it lands Thursday.
4. **The coffees** — all six coffees in a compact overview: three regulars and three seasonal lots, each linked to its full details.
5. **What people say** — quotes.
6. **Pricing** — three honest shelves, no tiers theatre, with a direct route to the full catalog.
7. **Questions** — the real objections: too much coffee, what if I do not like it,
   worth it against supermarket beans, can I pause.
8. **Start with a bag** — the email form, alongside direct routes into the separate shop.
   Form handling: JS-only success state (the brand is invented, so no submissions go anywhere).
9. **Footer** — discloses that Ninth Pour is a made-up brand and the imagery is AI generated.

The second page, `shop.html`, is the canonical shelf: nine product cards, filters for coffee
and kit, and one deep-linked detail route for every product.

## 7. Vector layer plan
- The stamp: hand-drawn SVG ring stamp, ink texture via feTurbulence, slight rotation.
- The pour line: a thin SVG line that draws itself downward between sections as you scroll.
- Steam motes: whisper-level drifting particles in the fixed background layer.
- Fixed environment layer: slow warm radial drift, 70s cycle, plus grain.
All honour reduced motion: final states shown, drives stopped.

## 8. Engineering list
Blob fetch with loading ring, dt-normalised lerp that rests, gated seeks, delta-gated DOM
writes, band pacing validated by the flick test, four-layer legibility system, five
static-hero gates live with change listeners, complete-without-video, the quality floor,
and the whole-site-animated standard.

## 9. Copy gate
Every line above ships verbatim. The built page must pass: zero em dashes, zero stock
words, and the body-copy sweep for AI tells, before anyone sees it.

## Change log
- Hero is a still image, not a scroll video. The scroll journey plays as a slow push-in on
  the photograph with the four caption beats over it. Decided together to avoid a credit top-up.
  The video can be dropped in later without rebuilding the page.
- Lower sections use hand-drawn SVG rather than more generated stills, for the same reason.
- Hero image: assets/hero.webp, 1728x972, 24 KB. Social card: assets/og.jpg, 1200x630.
- Film shipped after all. assets/hero-scrub.mp4, 1280x720, 24fps, 6.04s, 1.45 MB, 19 keyframes.
  1280x720 was chosen over 1080p on measurement, not taste: seek latency benchmarked at
  15.7 ms median with 0% of seeks over one frame, against 42 ms and 74% at 1920x1080.
  Resolution, not keyframe density, is what governs scrub smoothness.
- Locale is Europe. Prices in euros, postage "anywhere in the EU", testimonials from
  Berlin, Lisbon and Copenhagen. All viewer-facing copy is English.
- Brand mark: a nine drawn as a pour. The ring is the cup, the tail is the stream.
  One SVG at viewBox 40x48, used in the nav, the footer, the favicon and printed on the
  bags. Verified legible from 16px up.
- Third coffee added: Ninth Decaf. The earlier deliberately contradictory two-coffee framing
  was later retired when the range grew to six; see the 29 Aug catalog pass below.
- Section 06 is now the shop. Three photographed bags, quantity steppers, a working basket
  with running totals in euros, and a checkout that stops at a labelled demo notice.
  There is no card form and no input of any kind inside the section, by design: a portfolio
  page that asked for payment details would be a lie whichever way it was labelled.
- Bag branding is a CSS overlay, not baked into the photograph. The lettering is real text
  in the real webfonts, positioned per bag against a container query so it scales with the
  card instead of drifting off the bag. --ps keeps each print in proportion to its own bag,
  which is not the same width in frame as the others.
  Dark ink uses mix-blend-mode: multiply so the print picks up the bag's own shading; the
  brown bag takes light ink as a plain layer instead.
- Bag photographs: assets/bag-light.webp, bag-dark.webp, bag-decaf.webp, 560x585, ~7 KB each.
  Normalised so all three bags sit at the same size and position in frame.
- Measured after the shop was added: 18 of 18 contrast checks pass, printed lettering reads
  at 9.4 / 9.1 / 5.6 to 1 against its own bag, hero bands still 15.9 / 15.4 / 14.7 / 5.6,
  flick test still full opacity on every band at 120, 240 and 360 px, no horizontal overflow
  at 1440, 1280 or 375, and the copy gate returns zero on both searches.
- The basket moved into the nav. A bag icon at the top right with a count badge, opening a
  panel anchored under the nav on desktop and a bottom sheet under 520px. One basket, not
  two: the in-section copy was removed rather than kept in sync with it. Lines carry their
  own quantity steppers, so a basket can be corrected without scrolling back to the cards.
  Escape closes it, focus returns to the button, an outside click puts it away, and the
  count is announced through a live region.
  The nav CTA shortens to "Get a bag" under 520px, because the button costs the nav about
  54px and the full label wrapped on a phone.
  Two things measurement caught and taste would not have: an author display rule was
  silently beating the hidden attribute on the totals block, and the panel outranked the
  nav in z-order while overlapping it by 4px.
- Measured again after the nav basket: 29 of 29 contrast checks pass, the basket button
  reads at 15.6 to 1 against the film behind it at its worst point across the whole hero
  scroll, no horizontal overflow from 1440 down to 320, and the basket behaves identically
  on desktop and phone with no console errors.

## Second pass
- Nine products across three shelves. The regulars (Light, Dark, Decaf), a rotating shelf of
  single origins (Kenya Nyeri, Sumatra Aceh, Guatemala Huehuetenango) and the kit (dripper,
  grinder, mug). The initial limited-range joke was kept during this pass, then retired once
  the six-coffee catalog became the clearer information architecture.
- Coffee is one price at 14 euros whichever bag. The kit is priced per item, so the basket
  counts "bags" only while everything in it is coffee and switches to "items" otherwise, and
  each line carries its own unit (250g, ceramic, hand crank, 300ml) rather than a hardcoded one.
- Bags carry the full printed label. The kit carries a single small pressed mark instead,
  positioned off each object's measured crop: the grinder's mark sits right of centre because
  the crank arm drags its bounding box left, which a centred guess got wrong.
- Kenya prints in cream, not the dark ink the other bags use. Terracotta sits at a middle
  luminance where dark ink only reached 3.07 to 1; cream reaches 5.41.
- The nav was reduced to two icons while section links moved to the footer; the later catalog
  pass added one explicit Shop pill beside them. The account panel is passwordless by design: no password field exists anywhere
  on the page, because a real-looking one on a deployed demo works exactly like a real one for
  whoever lands on it, and people reuse passwords. An emailed link is what a shop this size
  would actually do, so nothing is faked to avoid the problem.
- Both nav panels share one disclosure implementation rather than two that drift apart, and
  opening either closes the other.
- The roast-date stamp was revealing its ink from 340ms, while the stamp still sat on the bag.
  It now waits for the stamp to lift at 560ms, then soaks in from 850ms, blur to sharp, fully
  set at about 1.95s. Traced frame by frame to confirm the order actually reads.
- Two bugs found by measurement that no amount of looking would have caught: a bare `label`
  rule written for the newsletter form was visually hiding every label added anywhere on the
  page, and `.btotals{display:grid}` was silently overriding the `hidden` attribute. The bare
  element selectors in the CTA section are now scoped to it.
- Measured on the finished page: 16 of 16 contrast checks pass on the new surfaces, all nine
  printed marks read against their own product (9.4 / 9.1 / 5.6 / 5.4 / 6.6 / 6.0 for the bags,
  4.8 / 8.2 / 3.3 for the kit), hero bands unchanged, flick test full opacity on every band at
  120, 240 and 360px, no horizontal overflow from 320px to 1440px, no console errors, and the
  copy gate returns zero on both searches.
- One harness note for whoever picks this up: the page is now tall enough that
  scrollIntoView's smooth scroll outlasts a 600ms wait, which made the stamp test press empty
  space. The tests scroll instantly now. That was the test lying, not the page.

## Scroll performance
Reported as "a bit laggy when I scroll". Benchmarked frame times during a scripted
scroll rather than guessing, in two regions, with candidate causes toggled off one
at a time. The first run pointed at the wrong thing because offsetTop is relative to
main, not the document, so both samples were actually measuring the hero. Worth
saying out loud: the measurement was wrong before the conclusion was.

What it actually was, in order of size:
- The environment wash, the grain and the motes are three fixed full-viewport layers
  at z 0, 1 and 2. main is opaque and sits at z 4, so past the hero all three are
  invisible, and the compositor was blending all three on every frame for the whole
  length of a page that had just got much longer. They are now display:none whenever
  the hero is off screen, via an IntersectionObserver. No visual change at all.
- mix-blend-mode: overlay on the grain forced a full backdrop read every frame.
  Removed; at five percent opacity over a page this dark it looks the same.
- Fourteen motes each carried filter: blur(.5px). The softness is a radial gradient now.
- The drift animations hold still while the page is moving. A composited layer that is
  animating cannot be reused between frames, and nobody perceives a 78 second drift
  during a flick.
- contain: layout paint style on all three layers.
- The nav was frosted glass: background .78 with backdrop-filter blur(14px). Blurring a
  strip of a playing film on every scrolled frame was the most expensive thing left, so
  it is an opaque bar at .94 instead. The two properties are commented in place next to
  it if the frost is wanted back.

Measured before and after, same machine, median of repeated runs:
  below the hero   p50 50.0 -> 16.7 ms,  p95 100.0 -> 16.8 ms   (locked 60fps)
  the hero         p50 49.9 -> 33.3 ms,  p95  83.3 -> 33.5 ms
The hero floor is the atmosphere plus the video scrub in a container with no GPU, so
it should read better on real hardware. Everything else still passes: stamp, FAQ, form,
reduced motion, phone, flick test full opacity on every band, nav icons 15.5 to 1
against the film at their worst point, no overflow 320 to 1440, copy gate zero.

---

## Change log — components pass (28 Aug)

Two things: the stamp label, and breaking the single file into components.

### The stamped label sat on the bag

`Stamped. That date goes on your bag.` was absolutely positioned at `bottom:6%`
of `.bagwrap`, and the wrap only had 35px of room below the bag. The label
occupied 563.5→582.5 while the bag's outline ended at 575.1, so eleven pixels of
text were drawn straight over the bag's bottom edge.

Rather than nudging the percentage — which would break again at a different
width, since the bag is `min(300px,70%)` inside a `min(64vh,460px)` box and the
two do not scale together — the wrap became a column:

    .bagwrap  → flex column, centred, gap clamp(20px,2.6vw,32px)
      .bagstage  → the bag's own box; position:relative, container-type:inline-size
        .bag, .bagdate, .stampbtn
      .holdlabel → normal flow, below the stage

The stamp and the date are now pinned to the bag rather than to the column, so
`top:56%` became `top:57%` — the same point on the bag to within half a pixel,
verified at four widths. The label clears the bag by 20px on phones and 32px on
desktop, at every width, and wraps to two centred lines at 320px instead of
running off the edge.

Making the stage a query container fixed a second thing that was already wrong:
the roast-date panel was a fixed 16px/15px-padding block, so at 320px it was
104px of text inside a 196px bag — with the border overhanging both sides. It is
now sized in `cqw` and measures 53% of the bag's width at 320, 390, 768, 1280
and 1440. Same appearance on desktop, correct on a phone.

### One file became thirty-three

`index.html` was 105,728 bytes of markup, CSS and JS. It is now 36,816 bytes of
markup plus 17 stylesheets and 15 scripts.

**CSS** — cut out of the single `<style>` block verbatim, in source order, so the
cascade is unchanged: base, atmosphere, nav, panels, hero, sections, stamp,
steps, coffees, quotes, shop, basket, pricing, faq, cta, footer, responsive.
`responsive.css` is last on purpose: the five static-hero gates and the
reduced-motion block live there and have to be able to overrule everything above.
One rule moved — `[hidden]{display:none !important}` was sitting under a comment
about hero split-text; it is global and `!important`, so its position cannot
matter, and it now lives in `base.css` where somebody would look for it.

**JS** — classic scripts in a fixed order, **not** ES modules: `type="module"` is
blocked by CORS on `file://`, and the page has to keep opening by double-click.
Each file is its own closure. The five shared pieces (`reduce`, `rng`, `clamp`,
`smoothstep`, `splitText`) live on `window.NP` in `util.js`; the shop's five
files share state through `NP.shop`, set up by `shop-state.js` and read back by
`panels`, `basket`, `products` and `account`.

`hero.js` deliberately stays large. The film loader, the scroll drive and the
five gates were three separate blocks, but they share about fifteen pieces of
live mutable state (`target`, `shown`, `rafId`, `scrubOn`, `loadK`, `videoReady`,
`lastStill`, …). Splitting them into three files would mean promoting all fifteen
into a public surface, which is worse than one honest component.

One rebinding had to change: emptying the basket did `cart = Object.create(null)`,
which rebinds a name the other files now hold a reference to. It empties the same
object in place instead.

### One real bug the split introduced, and how it was caught

A relative `url()` inside a custom property is resolved against the stylesheet
that *uses* it, not the one that declares it. `--heroimg` and `--heroend` are set
from JS but consumed inside `css/hero.css` and `css/cta.css`, so
`assets/hero.webp` started resolving as `css/assets/hero.webp` and 404'd — the
hero poster and the closing-band image both silently fell back to their gradient.

The pixel diff did **not** catch this: the hero frames carry so much video-decode
timing noise that a real difference was buried in it. The network log did. The
fix makes the JS write an absolute URL via `new URL(p, document.baseURI)`, which
also works from `file://`.

### Verification

- **Pixel diff, 80 frames** (four widths, full scroll, both panels open, FAQ
  open): the original file compared against *itself* across two runs differs on
  34 frames; the split version differs from the original on 9. **No frame
  differs only after the split.** The control run is what makes that meaningful —
  the hero's video timing is not deterministic in the harness.
- **No 404s and no JS errors** over HTTP at 1440 and 390, scrolled through the
  whole page; and from `file://`, which is the path that actually gets used.
- **First paint is unchanged**: 620ms median for both the 33-file version and the
  single file, over a simulated 1.5 Mbps / 40ms link, n=7 each.
- **Scroll cost unchanged**: hero p50 33.3ms, shop p50 16.7ms — the same numbers
  as before the split.
- Flick test at step360: every band reaches full opacity, `b1:3 b2:2 b3:2 b4:4`.
- Nav icons 15.48:1 against the film at its worst point. All nine printed marks
  still pass. 0 password inputs, 3 inputs total, 0 em dashes, no duplicate ids.
- Structural gate: every linked file exists, nothing on disk is orphaned,
  `responsive.css` is last, and the five gates still match character-for-character
  between `responsive.css` and the `GATES` array in `hero.js` — they live in
  different files now, so that check earns its keep.

`navcheck.py` was deleted: it asserted on `.navcta`, which stopped existing when
the nav became two icons.

---

## Change log — mobile shop and interaction pass (28 Aug)

The phone layout looked as though it had no products. The cards were present and
correctly stacked, but their parent shelves stayed at `opacity:0`: the reveal
observer required 16% of the whole section to be visible, while the nine-card
mobile shop is more than 6,000px tall. A 390×844 viewport can expose only about
13% of it, so that threshold was unreachable.

The reveal now fires when a section enters the useful viewport, independent of
its height. Reveal and FAQ content also defaults to visible and only adopts its
hidden starting state after the matching script opts in, so a missing or blocked
script no longer erases content.

The same pass fixed the mobile interaction problems found around the shop:

- product, basket, remove and drawer-close controls are at least 44×44 on coarse
  pointers; the buy row stacks cleanly at 340px and below;
- selected quantity now updates the Add button's total and accessible name;
  repeated fast taps restart one feedback timer instead of leaving `Added` stuck;
- phone drawers lock background scrolling, contain focus, identify themselves as
  modal, follow a phone rotation across the bottom-sheet breakpoint, and use
  dynamic viewport height;
- account fields are 16px to prevent iOS focus zoom; signup errors are visible and
  announced, and success receives focus;
- FAQ answers leave the accessibility tree while collapsed, resize after rotation,
  and expose their button/answer relationship; stamp completion no longer hides a
  focused control;
- reduced motion now also disables smooth anchor scrolling.

Verified in headless Chrome at 390×844 and 320×568: all nine cards are visible,
there is zero horizontal overflow, product and basket interactions complete,
every tested touch target is 44px, drawer focus wraps and restores, rotation
switches drawer mode correctly, signup and FAQ controls expose the expected
live, invalid and expanded states, and both reduced-motion and JavaScript-disabled
fallbacks keep the content visible.

---

## Change log — stamp hold selection (29 Aug)

The press-and-hold stamp now disables text selection and the WebKit touch callout
on the complete control, its SVG lettering and the hold label. Holding the stamp
therefore advances the interaction without highlighting text on phones or desktop.

---

## Change log — six-coffee catalog and product routes (29 Aug)

The home-page range now tells the truth: six coffees, with Light, Dark and Decaf always
available and Kenya, Sumatra and Guatemala presented as the current harvest-led shelf.
Every coffee in the overview and every product card is a real link to a full detail view.
The old two-coffee description, testimonial and FAQ references were updated together so
the same range is described everywhere.

`shop.html` is a separate catalog for all nine products. It has All, Coffee and Kit filters,
stable `#product/<id>` URLs, one `h1` per product, a large image, price, availability,
tasting or material notes, two paragraphs of detail, four specifications, buying controls,
and three related products. Invalid product IDs land on a useful not-found state. Catalog
scroll position is restored after opening a product and going Back.

Vue was considered but not added. The project promises no build step, no dependencies and
working `file://` pages; a framework would weaken all three without improving this small
route graph. Ordinary anchors remain the navigation contract, the History API swaps local
catalog/detail views, and the native View Transitions API adds that route movement in
browsers that support it. Navigation between the two HTML files uses a dependable short
fade, and reduced motion bypasses both paths.

The basket now follows visitors between home, catalog and detail routes through local
storage. Only validated product IDs and quantities are stored; names, units and prices are
always rebuilt from `catalog-data.js`. Quantity groups are labelled, controls disable at
their limits, kit is no longer announced as bags, and basket names link back to details.

Verified in headless Chrome at 320, 390, 768, 1280 and 1440px: nine visible catalog cards,
six coffee and three kit filter results, all nine direct detail routes complete, invalid
routes handled, no horizontal overflow, Back restores the chosen filter, catalog scroll and
originating product focus, mixed baskets persist through refresh and served cross-page
navigation, reduced-motion routing works without animation, and a direct `file://` product
URL renders correctly. No console or JavaScript errors.
