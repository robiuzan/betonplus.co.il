---
name: performance-web-vitals
description: Core Web Vitals for the betonplus static export on Cloudflare Pages — the render-blocking Google Fonts link (hard-coded gstatic preloads were tried and removed 2026-09-01), the page images (one prepared WebP per slot, one priority image per page, the 600 KB page budget, why there is no srcset), the CSS-gradient hero and what the LCP element actually is, the INP client-JS budget, and keeping out/ clean. Use before shipping or when LCP, CLS or INP regress. Triggers: "perf pass", "Core Web Vitals", "LCP slow", "image optimization", "bundle size", "srcset", "image budget".
---

# Core Web Vitals

Static HTML on Cloudflare's edge — TTFB and caching are already good. `out/` was 3.9 MB with **no `.js`
over 1 MB** before the page images (+≈7–9 MB of WebP under `out/images/`, budgeted below), so this repo
has none of the dev-chunk pollution the fleet has hit elsewhere. The real issues are fonts, and the
image weight and LCP discipline that the page images (CLAUDE.md §15) introduced.

## Fonts — the live cost today

`app/layout.tsx` (`FONT_CSS` near the top; `preconnect` + the stylesheet `<link>` in the explicit
`<head>`) loads Heebo + Assistant from Google Fonts with `display=swap`. The stylesheet is a
render-blocking third-party request on the critical path, and both families FOUT on first paint.

**Preloading was tried and reverted.** Two hard-coded gstatic `woff2` preloads shipped 2026-08-25 and
were removed 2026-09-01: Google Fonts serves a **different file per user-agent class**, so a fixed
pair matched desktop only and cost every mobile visitor ~19 KB of unused downloads. The layout comment
records the measurement and forbids reinstating it; `/qa-build-gate` §12 asserts zero preloads.

The `<link>` approach is still deliberate (reproducible offline builds, no `next/font` false positive).
The durable fix is **self-hosting two Hebrew-subset files under `public/fonts/`** with a stable URL
that _can_ be preloaded — pending the owner's call on font binaries in the repo. Cutting weights
(2 families × 9 weights today) is the free interim win.

The measurement recorded in `app/layout.tsx` (2026-09-01) says the **LCP element is a paragraph set in
Assistant on every route**, not the `<h1>` — so body-font delivery, not the heading font, is the LCP
path.

## Images — prepared once, served as they are

`next.config.ts` sets `images: { unoptimized: true }` under `output: "export"`, so there is no resizer
and no `srcset` (verified: `grep -c srcset out/index.html` → 0). That is a decision, not a gap: the
Media Studio toolkit writes **one WebP per slot** at a fixed long edge and byte budget, the slot is
chosen so nothing crops, and `components/Figure.tsx` renders it through the kit's `SiteImage` as a
plain `<img>` with its true `width`/`height`. Never pass a `sizes` prop — with no `srcset` it looks
correct in review and does nothing.

| Class | Long edge | Budget | Where                                |
| ----- | --------- | ------ | ------------------------------------ |
| large | 1400      | 200 KB | the pillar `main`                    |
| half  | 1200      | 170 KB | jobs, guides, details, pairs         |
| tile  | 960       | 120 KB | the strips on `/`, `/service-areas/` |
| thumb | 480       | 45 KB  | the guides-hub cards                 |

A page carries **≤ 600 KB** of content images (`/gallery/` ≤ 2 MB, `gates.pageBudgets`) and
`out/images/` totals **≤ 12 MB** — both enforced by `scripts/images/check-images-out.mjs`. The old
< 400 KB-per-page target was set when no page had a picture; 600 KB is the measured figure for
two or three phone-snapshot WebPs (the grain of a concrete wall is the cost: q80 ≈ 70–200 KB).
Images load `lazy` + `decoding="async"` below the fold, with CLS 0 from the intrinsic dimensions.

## LCP

- The hero is `.hero-grad`, a radial + linear gradient in `app/globals.css`. No image download, no
  decode.
- **Measured 2026-09-01 (before any page image): the LCP element is a paragraph in Assistant** on
  every route, not the `<h1>`. **Re-measure per route type once the images ship** — on `/`, a pillar,
  a job and `/contact/` — because a page's first content image now carries `fetchpriority="high"`
  and, on a page where it sits below the first screen (the contact page's pair, the guides-hub
  thumbnails), React 19 also adds a head preload for it. If an eager image regresses LCP or delays
  the font stylesheet, move the priority to the first image that is actually above the fold or
  drop it from a page that has none (the gate then needs the matching change).
- **Exactly one priority image per image-bearing page, and it is the first content image in DOM
  order** — the gate fails two, none, or a lazy first image. Pages compute it from what renders
  (`leadSlotOf`, `FieldStrip`, `TeamTeaser`, `ArticleBody`), so a rejected slot cannot leave a page
  with two eager images.

## JS budget (INP)

- `components/Header.tsx` is `"use client"` for **one boolean** (the mobile menu), shipping the whole
  nav and button tree to the client on every page (backlog §10.3). Small here, but it is the pattern
  to avoid repeating.
- `components/ContactForm.tsx` genuinely needs client — state, fetch, form handling.
- `components/Faq.tsx` renders all answers unconditionally with no client JS. Keep that — it is both
  fast and what makes the `FAQPage` schema valid (`/schema-structured-data`).

## CLS

Currently sound: the sticky `FloatingCTA` has its `pb-16 lg:pb-0` spacer on `<main>`, and every
content image renders with its true `width`/`height` (the gate fails an `<img>` without them), so the
boxes are reserved before the file arrives. Preserve both properties when adding sections.

## Build hygiene

Keep release builds clean:

```bash
rm -rf .next out && npm run build
```

The fleet has repeatedly shipped multi-MB dev-only chunks (`main.js`, `fallback/*`) from a polluted
`.next/` surviving into an export. betonplus is currently clean — the `rm -rf` is what keeps it that
way, and the deploy script does it for a second reason (the vendored tarball cache trap).

Caching is settled: `public/_headers` serves `/_next/static/*` with `max-age=31536000, immutable`
(live `cf-cache-status: HIT` on repeat fetch, since 2026-09-01) while HTML stays
`max-age=0, must-revalidate`. `/images/*` is cached for 30 days (`public/_headers`): an installed
image is never edited in place — a replacement is a new slug — so the long window is safe.

## Measuring

Reading the artifact is not measuring a browser. For real numbers run Lighthouse or PSI against the
**live** URL on the mobile profile, and check field data in Search Console where available. Test the
homepage **and** a service page — they have different LCP elements.

## Checklist

- [ ] No hard-coded gstatic font preload (self-hosting is the only preload-able path); no new render-blocking third-party CSS.
- [ ] The LCP element per route type is identified and sized for the viewport.
- [ ] No `sizes` prop and no `srcset` on a content image (there is no resizer); every one has `width` and `height`.
- [ ] Exactly one `priority` image per image-bearing page, the first in DOM order; the rest lazy.
- [ ] A page ≤ 600 KB of content images (`/gallery/` ≤ 2 MB); `out/images/` ≤ 12 MB.
- [ ] `out/` contains no unreferenced file over 1 MB.
- [ ] No `"use client"` without a stated reason.
- [ ] CLS reserves intact for every new block.

```bash
find out -name '*.js' -size +1M -exec ls -lh {} \;   # expect nothing
grep -c 'srcset' out/index.html
du -sh out                                           # ~3.9 MB before page images; + out/images
npm run images:check                                 # budgets, priority and dimensions per route
```
