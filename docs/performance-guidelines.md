# Performance guidelines — Core Web Vitals for a static export

Hard rules for `betonplus.co.il`: a Next 16 `output: "export"` static build served by Cloudflare Pages.
Mechanics and the current measured state live in the `/performance-web-vitals` skill and the
`perf-a11y-auditor` agent; this file is the **budget and the doctrine**.

---

## 1. Budgets — a build that exceeds one of these does not ship

| Metric                     | Budget                                                                                                            | Notes                                                                                                                                                                                         |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **LCP** (mobile, 4G)       | < 2.0 s (hard fail 2.5 s)                                                                                         | Measured 2026-09-01: the LCP element is a **paragraph set in Assistant**, not the `<h1>` — still a **font** problem, not an image problem                                                     |
| **INP**                    | < 150 ms (hard fail 200 ms)                                                                                       | Only two interactive surfaces exist                                                                                                                                                           |
| **CLS**                    | < 0.05 (hard fail 0.1)                                                                                            | Every dynamic box must reserve its space                                                                                                                                                      |
| **TTFB**                   | < 200 ms                                                                                                          | Static asset from Cloudflare's edge; anything higher is a cache-config problem                                                                                                                |
| First-party JS, gzipped    | < 90 KB per route                                                                                                 | Today the client bundle is the two `"use client"` components                                                                                                                                  |
| Third-party JS             | GTM only                                                                                                          | Every addition needs a named owner and a budget review                                                                                                                                        |
| Web font files             | ≤ 2 (Hebrew subset)                                                                                               | Google Fonts serves 6–8 files per route today (2 families × several weights); cutting weights or self-hosting two Hebrew-subset files is the open decision                                    |
| Image weight per page      | ≤ 600 KB (`/gallery/` ≤ 2 MB)                                                                                     | Raised from < 400 KB on 2026-10-29: two or three phone-snapshot WebPs of grainy concrete cost 70–200 KB each at q80. Enforced by `scripts/images/check-images-out.mjs`; `out/images/` ≤ 12 MB |
| Total page weight (mobile) | < 700 KB text + assets; the page images (≤ 600 KB) load lazily below the first screen and are budgeted separately |                                                                                                                                                                                               |

Measure on a **throttled mobile profile**, not on the dev machine. Field data (CrUX / GA4) beats lab
data whenever the two disagree. GA4 receives page views (property routed in the container since
2026-08-30), so Web Vitals field data will accumulate; Cloudflare Web Analytics (owner toggle) would add
a consent-free second source.

---

## 2. The critical path, as it actually is

```
HTML (static, Cloudflare edge)
  |-- <head>: inline GTM snippet   -> async gtm.js (third party)
  |-- preconnect fonts.googleapis / fonts.gstatic / media host
  |-- stylesheet fonts.googleapis.com/css2 ... &display=swap   [RENDER BLOCKING]
  |-- app CSS (Tailwind v4, full framework incl. preflight)
  +-- LCP: a paragraph in Assistant (measured 2026-09-01) over .hero-grad (pure CSS gradient, no image)
```

Three consequences that drive every decision below:

1. **There is no hero image.** The LCP element is text (a body paragraph in Assistant, per the
   measurement recorded in `app/layout.tsx`), so LCP is governed by **font delivery**, not by images.
   Re-measure per route type the day a gallery ships.
2. **The Google Fonts stylesheet is render-blocking, and the preload shortcut does not work here.**
   Two hard-coded gstatic `woff2` preloads shipped 2026-08-25 and were **removed 2026-09-01**: Google
   Fonts serves a different file per user-agent class, so a fixed pair matched desktop only and cost
   every mobile visitor ~19 KB of unused downloads. **Do not reinstate a hard-coded gstatic preload.**
   The durable fix is self-hosting two Hebrew-subset files under `public/fonts/` with a stable URL that
   _can_ be preloaded — pending the owner's call on font binaries in the repo.
3. **`display=swap` is deliberate.** Text paints immediately in the fallback and swaps. This trades a
   small CLS risk for a large LCP win; keep the fallback stack metrically close in `@theme`.

### Font rules

- **Never add a third family.** Two (Heebo headings, Assistant body) is the ceiling.
- **Never add a weight** without deleting one. The current request is Assistant 400/500/600/700 and
  Heebo 400/500/700/800/900 — already generous.
- **Zero font preloads is the current correct state.** `/qa-build-gate` asserts none exist in the
  export; a reappearance means someone reinstated the desktop-only gstatic preload.
- **Do not migrate to `next/font`** without deliberate cause: the `<link>` approach keeps the build
  free of a build-time network fetch, which keeps CI and offline builds reproducible.

---

## 3. JavaScript budget

**RSC by default.** `"use client"` is a cost, paid on every route that renders the component.

Current client components:

| Component     | Why client                    | Cost                                                     |
| ------------- | ----------------------------- | -------------------------------------------------------- |
| `Header`      | Mobile menu open/close state  | Ships the whole nav tree to the client on **every** page |
| `ContactForm` | Form state, validation, fetch | Justified — it is genuinely interactive                  |

**Rules:**

- Adding `"use client"` requires a one-line justification in the component's doc comment.
- Keep client components **leaf-level**. Never mark a page or a layout.
- Prefer CSS over JS: the mobile menu could be a `<details>`/checkbox disclosure and drop `Header` back
  to a server component — a real ⚪ win, not urgent.
- No animation library, no carousel library, no icon package. `components/Icon.tsx` is a hand-rolled
  inline SVG set precisely so no icon font or package ships (`lucide-react` was removed 2026-08-31).
- Every new dependency must survive: _can the platform already do this?_

---

## 4. Images — one prepared WebP per slot (the page-images kit, CLAUDE.md §15)

**Today:** `images: { unoptimized: true }` and **zero `srcset` in the export** — by design. The Media Studio
`page-images` toolkit writes **one WebP per slot** at a fixed long edge and byte budget (large 1400 px ≤
200 KB, half 1200 ≤ 170 KB, tile 960 ≤ 120 KB, thumb 480 ≤ 45 KB), the slot is chosen so nothing crops, and
`components/Figure.tsx` renders it as a plain `<img>` with its true `width`/`height`. There is exactly one
`fetchpriority="high"` per image-bearing page — the first content image in DOM order — and every other
image is `loading="lazy"` + `decoding="async"`. The postbuild gate fails the build on a missing
dimension, a second priority image, a page over its byte budget or an unreferenced file.

The list below is the **original checklist for a photograph** (still the rule for a real photo the
owner supplies, which must go through the toolkit's `finish` step so it meets the same budgets):

`output: "export"` means **Next's image optimiser does not run**. Nothing generates responsive variants
for you. Therefore, for any photo that does not come from the toolkit:

1. **Generate variants at build time or ahead of it** — 400 / 800 / 1200 / 1600 px wide, AVIF with a
   WebP fallback, plus a JPEG of last resort.
2. **Author real `srcset` + `sizes`** on every content image. `sizes` must reflect the actual layout
   width, not `100vw` copied from an example.
3. **Always set `width` and `height`** (or an aspect-ratio box). An unsized image is a CLS event.
4. **`loading="lazy"` + `decoding="async"` everywhere below the fold**; the first in-viewport image (if
   one ever becomes the LCP element) gets `fetchpriority="high"` and **no** lazy attribute.
5. **Strip EXIF** — job photos carry GPS coordinates and device identifiers.
6. Compress to the §1 budget. A gallery is not exempt: paginate or lazy-load it.

Alternative worth considering when the volume justifies it: serve photos through **Cloudflare Images /
Image Resizing** at the edge and keep the repo free of binary variants. That is an infrastructure
decision for the owner, not a repo change.

**Brand assets:** the logo is the owner's raster artwork (supplied 2026-10-29), not an SVG. The
header and footer ship one 362×168 WebP (11 KB — three device pixels per CSS pixel of the rendered
121×56 box, with `width`/`height` set so the box is reserved before it loads); the JSON-LD and the
build-time share card read the 1200-wide PNG; the favicons are a 16/32/48 `.ico` plus 96 px and
180 px PNGs. Keep it that way: no second header variant without a measured reason, and never the
owner's original export (2.2 MB) in `public/`.

---

## 5. CLS discipline

The layout is text and CSS today, so CLS is near-zero. It regresses through exactly four doors:

1. **Unsized media** — see §4.3.
2. **Font swap** — mitigated by `display=swap` plus a close fallback stack. Do not remove `system-ui`
   from `--font-heading` / `--font-body`.
3. **Late-injected UI** — a banner, a consent bar, a promo. Anything injected after paint must be
   **fixed/overlaid**, never inserted into flow. This is the rule that constrains the personalization
   ideas in [mobile-ux-and-personalization.md](mobile-ux-and-personalization.md).
   _The live surfaces (owner decision 2026-10-11, fleet live-kit — CLAUDE.md §14) keep to it: the
   announcement bar is in the HTML and its line is chosen by an inline `<head>` script **before**
   first paint (35 px, in flow, above the sticky header, not sticky); the seasonal card is a native
   `<dialog>` in the top layer, reserving no space. The one after-paint change is the fleet status
   switch removing the bar (`off`, `quiet` on a phone, or an unreadable switch) — a single shift that
   the next page applies before paint from a cached answer. Until the switch's CORS list includes
   betonplus's three origins, the switch is unreadable here: during a season a phone visitor would
   see the bar appear and then go (again every 5 minutes, when the cached "unreadable" expires), and
   the card would never open — which is why the CORS step is part of the first deploy. (On a desktop
   the line only swaps to the evergreen one, at the same height.)_
4. **The sticky mobile bar** — accounted for by a `pb-16 lg:pb-0` wrapper **around `<Footer>`** in
   `app/layout.tsx`, not on `<main>`: `Footer` is a sibling after `main`, so padding on `main` left the
   footer's privacy/accessibility links under the bar and unclickable on mobile (fixed 2026-08-31).
   Preserve that wrapper if the bar's height changes.

---

## 6. Caching & delivery

- **Static HTML + hashed assets on Cloudflare Pages.** Hashed build assets are immutable — long
  `max-age` is safe, and since 2026-09-01 `public/_headers` serves `/_next/static/*` with
  `max-age=31536000, immutable` (live: `cf-cache-status: HIT` on repeat fetch). HTML stays
  `max-age=0, must-revalidate` so a deploy is visible immediately.
- The live site has been observed returning `cf-cache-status: DYNAMIC` for HTML. That is acceptable
  (TTFB is still edge-fast) but it means **HTML is not being served from cache** — worth a cache-rule
  review with the owner if TTFB ever exceeds budget.
- **Deploys are wrangler direct upload.** Pushing to `main` deploys nothing. Two staleness traps the
  deploy script busts: npm caches `file:` tarballs, and Next caches under `.next/`. A "perf fix that
  didn't take effect" is usually one of those.
- Keep `out/` clean: no `out.prev/` inside it, nothing in `public/` that a page does not use
  (`public/` holds `_headers`, `_redirects`, `llms.txt` and `brand/` — the owner's logo files since
  2026-10-29; the snapshot layer was deleted 2026-08-31).

---

## 7. Before every deploy

```
npm run lint && npm run typecheck && npm run format:check && npm run build
```

Then, on `out/`:

- [ ] No route's first-party JS exceeds the §1 budget.
- [ ] No new render-blocking resource in `<head>`.
- [ ] Zero `<link rel="preload">` for gstatic fonts in `out/index.html` (see §2 — do not reinstate).
- [ ] Every `<img>` has `width`/`height`; content images come from `components/Figure.tsx` (no `srcset`, no `sizes` — there is no resizer); `npm run images:check` passes.
- [ ] Lighthouse mobile ≥ 90 Performance on `/`, one service page, and `/contact/`.
- [ ] No third-party script was added without a CSP entry
      ([ux-cro-security.md](ux-cro-security.md) §6).

After deploy, verify against the live origin — a local build proves nothing about the edge.
