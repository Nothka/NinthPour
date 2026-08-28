# Ninth Pour

A single-page, scroll-driven site for a coffee roaster. The hero is a film that
you scrub by scrolling — the page is pinned, scroll position drives the video's
`currentTime`, and four caption bands come and go against it. Below that: the
roast-date stamp you press and hold, a nine-product shelf with a working basket,
and a checkout that stops at a notice.

**Ninth Pour is an invented brand.** There is no company, no coffee and no order
system. This is a portfolio piece, and the page says so in the places where a
real shop would take your money.

## Running it

There is no build step and no dependencies. Open `index.html` in a browser —
double-clicking it works, `file://` included.

To serve it instead:

```sh
python3 -m http.server 8000
```

Deploying is a matter of uploading the whole folder. Before you do, replace the
two `REPLACE_WITH_LIVE_URL` placeholders in `index.html` (`og:url` and
`og:image`) with the real address, or link previews will be broken.

## Structure

```
index.html          markup only — no inline CSS, no inline scripts
css/                17 stylesheets, loaded in cascade order
js/                 15 scripts, loaded in dependency order
assets/             the film, the stills, nine product photographs
design-package.md   design decisions, and a log of every change with its reasoning
```

### CSS

The `<link>` order in `index.html` *is* the cascade, so it is not alphabetical
and should not be sorted. `base.css` is first; `responsive.css` is last, because
the static-hero gates and the reduced-motion block live there and have to be able
to overrule everything above them.

### JavaScript

Classic scripts in a fixed order — deliberately **not** ES modules, because
`type="module"` is blocked by CORS on `file://` and the page has to keep opening
by double-click.

Each file is its own closure. The five shared pieces (`reduce`, `rng`, `clamp`,
`smoothstep`, `splitText`) live on `window.NP`, set up by `js/util.js`. The five
shop files share their state through `NP.shop`, which `js/shop-state.js` builds
and `panels`, `basket`, `products` and `account` read back.

| file | what it owns |
| --- | --- |
| `util.js` | the shared handful, on `window.NP` |
| `hero.js` | the film: loading, scroll drive, and the five gates that decide whether it runs |
| `nav.js` | the bar going solid past the top |
| `reveal.js` | section entrances |
| `atmosphere.js` | the motes, and the two things that keep the fixed layers cheap |
| `stamp.js` | press and hold the roast-date stamp |
| `faq.js` | one question open at a time |
| `signup.js` | the newsletter band |
| `pourline.js` | the line that draws itself down the page |
| `runtime.js` | pause off-tab, follow reduced motion live |
| `shop-state.js` | the basket and every element the four below reach for |
| `panels.js` | one disclosure behaviour, used by both drawers |
| `basket.js` | drawing the basket and the checkout |
| `products.js` | the add-to-basket buttons |
| `account.js` | sign in and sign up |

`hero.js` is much larger than the rest on purpose. The film loader, the scroll
drive and the gate logic share about fifteen pieces of live mutable state.
Splitting them into three files would mean promoting all fifteen into a public
surface, which is worse than one honest component.

## Things worth knowing before changing it

- **The five static-hero gates appear twice** — as a media query list at the top
  of `css/responsive.css`, and as the `GATES` array in `js/hero.js`. They must
  match character for character. They decide, together, whether a visitor gets
  the film or the still.
- **`--heroimg` and `--heroend` must hold absolute URLs.** They are set from JS
  but consumed inside `css/hero.css` and `css/cta.css`, and a relative `url()` in
  a custom property resolves against the stylesheet that *uses* it, not the one
  that declares it. `js/hero.js` builds them with `new URL(p, document.baseURI)`.
- **The film degrades in three steps.** Blob fetch first; a plain `src` if that
  fails, which is what happens on `file://`; and the still if neither works.
  Nothing about the page depends on the video arriving.
- **Everything has a reduced-motion path**, and it is live in both directions —
  turning the preference on or off mid-visit is handled, not just read at load.
- **There is no password field anywhere**, and there never should be. Sign-in is
  an emailed link. A real-looking password box on a demo page works exactly like
  a real one for whoever lands on it.

`design-package.md` has the reasoning behind the type, colour and motion
decisions, plus a change log covering the scroll-performance work, the product
photography and print placement, and the component split.

## Licence

The code is yours to read and borrow from. The brand, the copy and the images are
made up for this piece.
