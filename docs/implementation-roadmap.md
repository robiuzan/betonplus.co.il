# Implementation roadmap — betonplus.co.il

The sequenced plan for turning the standards in [docs/README.md](README.md) into shipped changes.
Established **2026-08-30** against commit `67ef7d0` (wave 6) and a live verification of the production
origin.

**Severity/priority key:** 🔴 blocking · 🟠 high · 🟡 medium · ⚪ low.
**Owner key:** 🔧 repo work · 👤 owner-supplied · 🌩️ Cloudflare zone (owner).

---

## Sprint 0 — Baseline verification ✅ DONE (2026-08-30)

Everything in waves 1–6 is **live**, not merely committed. Verified directly against
`https://betonplus.co.il/`:

| Claim                             | Result                                                                                                    |
| --------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Security headers live at the edge | ✅ HSTS, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` |
| CSP                               | ✅ present, **report-only** as designed                                                                   |
| AI-crawler policy                 | ✅ live `robots.txt` matches `app/robots.ts` exactly — the Cloudflare managed block is gone               |
| Serving                           | ✅ `Server: cloudflare`, `cf-cache-status: DYNAMIC`, HTTP 200                                             |
| Known looseness                   | ⚪ `Access-Control-Allow-Origin: *` (Cloudflare default) — Sprint 8                                       |

Two rows in [business-facts.md](business-facts.md) §F were stale as a result and have been corrected.

> **This is why Sprint 0 exists.** Two of the repo's own documents asserted a blocked crawler policy and
> absent security headers that had in fact shipped. Verify the live origin before planning against a
> document.

---

## The critical path

```
Sprint 1 (owner intake)  ──┬── 1.1 coverage    ANSWERED 2026-08-30 -> Sprint 4 unblocked
                           ├── 1.3 named human ANSWERED 2026-08-30 -> Sprint 5 partly unblocked
                           ├── 1.4 GA4 id      ANSWERED 2026-08-30 -> Sprint 7 unblocked
                           ├── 1.2 photos      pending            -> the real work gallery (5.1) still blocked; page images ship via Sprint 10 (illustrations)
                           ├── 1.5 GBP         pending            -> reviews + sameAs + Sprint 9 wave 3 blocked
                           ├── 1.6–1.8 claims  ANSWERED 2026-10-25 -> not true; insurance, +1,000, 2005 removed
                           └── 1.9 pricing     DECIDED 2026-10-22 -> no figures; OfferCatalog not planned

Sprint 2 (technical) ──> Sprint 3 (AEO content) ──> Sprint 9 (job pages, guides) ──> wave 3 cities
                     └──> Sprint 8 (security close-out)            (supersedes Sprint 4's city order)
```

**Unblocked as of 2026-08-30: Sprints 2, 3, 4, 7 and 8.** Only the real-photo half of Sprint 5 (1.2) and
the GBP (1.5) still wait on the owner; Sprint 6 (image pipeline) was **adopted by the page-images kit
(Sprint 10, owner decision 2026-10-29)**. The founding-year conflict (1.8)
closed on 2026-10-25: the owner says the 2005 claim is not true, and it came off.
Sprint 2 shipped 2026-08-31, so Sprint 4 has no remaining technical dependency.

> **Status 2026-09-06 (repo-side sweep — nothing here needed the owner):** Sprint 5.3 bylines shipped
> (`components/Byline.tsx`, `author` on service-page `WebPage` nodes); Sprint 7.1 sync run
> (`site.config.json` now carries `ga4MeasurementId`), 7.2 verified from the live `gtm.js`, 7.7
> verified, and the `lead_fallback`/`form_error` events from the dataLayer contract implemented;
> Sprint 8.4 done in `public/_headers` (live since the 2026-09-16 deploy, verified: no `access-control`
> header on the origin response); every remaining `🔶` literal for
> the 2005 claim marked and the claim removed from `/about/`'s meta description; CLAUDE.md, the
> registers and the `.claude` toolkit corrected to the post-Sprint-2 state (they had described deleted
> files, 16 areas, font preloads and a null GA4 id). ✅ **Deployed 2026-09-16** (`5bb6943a.betonplus.pages.dev`, gate passed at 205 files) and live-verified: `/guides/` + 4 articles 200 with `Article`/`author`/`Person`/`FAQPage`, bylines and the מדריכים block on service pages, sitemap 19, no `Access-Control-Allow-Origin` on the origin response, all standing checks green.

---

## Sprint 1 — Owner intake 🔴 (blocks five sprints, costs no engineering time)

**Goal:** convert the 🔶 rows in [business-facts.md](business-facts.md) into ✅ or into deletions.
**Owner:** 👤 entirely. Nothing here can be inferred, and no agent may fill a 🔶 with a plausible number.

| #   | Question                                                                                                                                                                                                                                                                                                                                                                                      | Unblocks                                    |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 1.1 | ✅ **Answered 2026-08-30 — גוש דן והמרכז.** ירושלים and מודיעין removed, "פריסה ארצית" removed, hero stat corrected. Shipped in the repo the same day.                                                                                                                                                                                                                                        | Sprint 4 — **unblocked**                    |
| 1.2 | **Photos:** can you supply photographs of real completed work — openings, core holes, the kit on site?                                                                                                                                                                                                                                                                                        | Sprints 5, 6                                | ↪ 2026-10-29: page images ship as AI illustrations (Sprint 10); real photos stay wanted |
| 1.3 | ✅ **Answered 2026-08-30 — אור שוורץ, owner**, consents to publishing his name and photos. Bio published on `/about/` in his own words; bylines on service pages since 2026-09-06. His "למעלה מעשור בענף הבנייה" no longer conflicts (the 2005 claim came off 2026-10-25, 1.8), but only that fragment is on record — 🔶 it ships only in the exact sentence he supplies (business-facts §A). | Sprint 5 — **unblocked except 5.1/5.4–5.6** |
| 1.4 | ✅ **Answered 2026-08-30 — `G-VMVP7XQKMG`.** In the roster, synced to `site.config.json` 2026-09-06, and the live container already routes the hostname to it (page views flow). Remaining: event tags in the container (7.3).                                                                                                                                                                | Sprint 7 — **unblocked**                    |
| 1.5 | **Google עסק שלי:** does a profile exist? If not, create and verify it. _Asked again 2026-10-22: the owner does not know (business-facts §K, Q11)._                                                                                                                                                                                                                                           | Sprints 4, 5 (reviews, sameAs), 9 wave 3    |

**Second tier — each either becomes a trust asset or comes out of the copy. There is no third option:**

| #   | Claim                              | Currently                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.6 | ביטוח צד ג׳                        | ✅ **Answered 2026-10-25 — not true (owner, via the user).** Removed from all four copy sites (trust bar, "why us" card, hero chip) and the general FAQ "יש לכם ביטוח?" deleted. Never reintroduce (business-facts §B, Q7)                                                                                                                                                                                                                  |
| 1.7 | `+1,000 פרויקטים`                  | ✅ **Answered 2026-10-25 — not true.** The headline stat came off the trust bar. Never reintroduce (business-facts §B, Q7)                                                                                                                                                                                                                                                                                                                  |
| 1.8 | `foundedYear: 2005` → "מעל 20 שנה" | ✅ **Answered 2026-10-25 — not true.** Every literal removed (hero chip and stat, trust bar, "why us" card, `/about/` lead, answer, paragraph, `AboutPage` description); `site.foundedYear` / `site.yearsLabel` deleted; roster `foundedYear: null` synced, so no `foundingDate` (business-facts §A, Q7)                                                                                                                                    |
| 1.9 | Pricing — `₪150 למ״ר`, `₪190 למ׳`  | ✅ **Decided 2026-10-22 — the owner chose not to publish prices.** Both figures, `priceFrom` and its helpers removed 2026-10-24 (deployed 2026-10-25, `42b1aa49`). `OfferCatalog` and the cost table are **not planned**. **Q2 answered 2026-10-25:** drilling is priced per hole, no minimum charge — stated on `/pricing/`, in the FAQ and the trust bar, no figure. Still 🔶: the sawing unit, a multi-hole discount (business-facts §C) |

**Exit gate:** every 🔶 row in [business-facts.md](business-facts.md) §§A–C and §E is either ✅ with a
source, or the claim has been removed from `lib/site.ts`.

---

## Sprint 2 — Technical foundations & the link mesh ✅ DONE (2026-08-31)

**Goal:** close every repo-side item that needs no owner input, and prepare the data shapes the later
sprints depend on.

All eight items shipped on branch `sprint-2-technical-foundations`, merged `--ff-only` to `main`
(`58d0749`) and pushed. Gate green: lint, typecheck, format:check and build all clean, 21 routes,
14 sitemap URLs, one `<h1>` per page, canonicals on every content route, no fabricated-review strings.

✅ **DEPLOYED 2026-08-31** — `deploy-site.ps1 -Confirm`, wrangler → Pages project `betonplus`,
deployment `381b06de.betonplus.pages.dev`, script gate passed at 161 files. Live-verified on the
production origin: HSTS / XFO / Permissions-Policy / Referrer-Policy / report-only CSP all present ·
`robots.txt` byte-matches the export with **no Cloudflare managed AI-crawler block** · sitemap 14 ·
GTM `gtm.js` 200 · `/llms.txt` 200 `text/plain` · all five services reachable from `/privacy/`
(the header-one-hop proof) · `dateModified` and the visible `עודכן:` line on service pages ·
title carries the brand exactly once.

> **One correction worth recording.** 2.2 was first built as `{servicesOpen && <ul>…}`, which renders
> the dropdown only after a click. The menu worked for a user and was **invisible to a crawler** — the
> five service links were absent from the static export, so the crawl-depth half of the task silently
> did not happen. It now always renders and toggles with `hidden`. Verified: all five services appear
> in `/privacy/index.html`, a page with no services grid. **Check the export, not the component.**

| #   | Task                                                                                                                                                                                                                                                                                   | Pri | Est |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --- | --- |
| 2.1 | ✅ **Done.** `serviceAreas` is `ServiceArea[]` (`slug`, `name`, `kind`, `prefixed`), moved above `serviceAreaGroups`, which resolves members through `area()` — an unknown name fails the build. `slug` is reserved for sprint 4 and **nothing links to it yet**.                      | ✅  | ½ d |
| 2.2 | ✅ **Done.** Services disclosure in `Header` — desktop dropdown (Escape + click-outside) and an inline nested list on mobile. Always rendered, toggled with `hidden`, so the links are in the static export. All five services now appear in `/privacy/index.html`.                    | ✅  | ½ d |
| 2.3 | ✅ **Done — differently than specified.** The chips stay unlinked (backlog §9.3 settled that: linking them to non-existent pages is the doorway trap). The actual dead end was that the homepage area section had **no onward link at all**; it now links to `/service-areas/`.        | ✅  | ¼ d |
| 2.4 | ✅ **Mostly pre-existing — the "zero" was stale.** Backlog §9.2 resolved this in wave 4; only `/contact/` had none. It now carries three descriptive links, placed **below** the form so they don't compete with the primary conversion.                                               | ✅  | 1 d |
| 2.5 | ✅ **Done.** `public/llms.txt` → `/llms.txt`. Omits every 🔶 claim and states the site carries no ratings, so an assistant cannot invent one.                                                                                                                                          | ✅  | ¼ d |
| 2.6 | ✅ **Done.** `dateModified` in every page node from `routeUpdated`; service pages gained a `WebPage` node to carry it (`Service` has no date property); visible `עודכן:` line in an LTR-isolated `<time>`. The author half shipped 2026-09-06 as sprint 5.3 (`components/Byline.tsx`). | ✅  | ½ d |
| 2.7 | ✅ **Done.** Whole snapshot layer deleted (1.2 MB `content/site.json` included), plus the starter SVGs, the `snapshot`/`enrich` npm scripts, and five dependencies only that layer used.                                                                                               | ✅  | ½ d |
| 2.8 | ✅ **Done.** `scripts/check-titles.mjs` runs as `postbuild` — doubled brand, missing `<title>` and unexpected duplicates all fail `npm run build`. Proven by injecting a doubled brand into the export and watching it exit 1.                                                         | ✅  | ¼ d |

**Exit gate:** `npm run lint && npm run typecheck && npm run format:check && npm run build` clean ·
`/qa-build-gate` passes including the new title assertion · `seo-auditor` and `ts-react-reviewer` report
no new findings · zero orphans and zero dead-end links.

---

## Sprint 3 — AEO & the guides hub ✅ 3.1–3.4 DONE (2026-09-06) · DEPLOYED 2026-09-16

**Goal:** own the question axis. This is the highest-value _content_ work available without the owner,
and it is what makes the site citable by AI assistants.

| #   | Task                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Pri | Est    |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --- | ------ |
| 3.1 | ✅ **Done.** `/guides/` hub (`app/guides/page.tsx`, `CollectionPage`, ≥250 words) and `/guides/[slug]/` with the typed block model (`lib/articles/types.ts`), the registry (`lib/articles/index.ts`), `components/ArticleBody.tsx`, `articleJsonLd()` in `lib/seo.ts`, `Article` + `Person` + `BreadcrumbList` + `FAQPage` derived from the `faq` block, Hebrew slugs decoded + NFC-normalised, percent-encoded canonicals and sitemap `<loc>`s, hub in `navItems`/`staticRoutes`/`routeUpdated`. | ✅  | 1 d    |
| 3.2 | ✅ **Done.** Four articles, each over the 900-word floor with the answer block first, question-form `<h2>`s, a comparison table, a 4-question FAQ and a closing CTA: sawing-vs-demolition · opening-and-stability · engineer-approval · wet-vs-dry-drilling. General trade facts only — no price, no project count, no business-specific number (content-standards §6). Author: the owner (`Byline` + `author`).                                                                                  | ✅  | 3–4 d  |
| 3.3 | ✅ **Done.** One `table` block per article, rendered through `CompareTable` (סוגי קירות · ניסור מול הריסה · מתי נדרש מהנדס · יבש מול רטוב).                                                                                                                                                                                                                                                                                                                                                       | ✅  | in 3.2 |
| 3.4 | ✅ **Done.** Articles link into the services in-copy (`paragraphLinks`) and list them in a sidebar; each service page renders a "מדריכים בנושא" block from `articlesForService()`; one article ↔ article link.                                                                                                                                                                                                                                                                                    | ✅  | ¼ d    |
| 3.5 | ✖ **Won't do while no prices are published** (owner decision 2026-10-22, roadmap 1.9). Cost questions are answered with what drives the price — `/pricing/` "ממה מורכב המחיר" and each job page's price factors.                                                                                                                                                                                                                                                                                  | ⚪  | —      |

**Exit gate:** every article clears the 900-word floor with _specific_ content (no generic reassurance
counts) · passes the doorway substitution test · opens with a 40–60 word answer block under a
question-form `<h2>` · `aeo-geo-strategist` and `eeat-trust-auditor` clean · every claim traces to
[business-facts.md](business-facts.md).

---

## Sprint 4 — The location silo 🟢 (fully unblocked — 2.1 and 2.3 shipped 2026-08-31)

**Goal:** own the place axis — the single largest untapped tier for a trade chosen by proximity.

> **2026-10-24 — the city pages moved into Sprint 9 as wave 3, with harder gates.** A city page now
> needs a **verified GBP**, **one real local job** and **three or more city-specific procedures**; the
> order is תל אביב, רמת גן, פתח תקווה, חולון → ראשון לציון → נתניה (after its own research). 4.3's
> eight-city list below is superseded, and **no service × city grid** is ever built. 4.2's
> technical half (ASCII slugs, the route) still applies when wave 3 starts.

✅ **1.1 answered and shipped.** Coverage is **גוש דן והמרכז**, 14 cities, all four surfaces agreeing.
The gate this sprint waited on is closed; 4.1 below is already done, and the typed `ServiceArea[]`
(with Hebrew slugs, so the route must `decodeURIComponent` + NFC-normalise `params`) is in place.
Nothing technical blocks 4.2 — only the stop rule below.

| #   | Task                                                                                                                                                                                                                                                                                                                                                                                 | Pri | Est    |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --- | ------ |
| 4.1 | ✅ **Done 2026-08-30.** Coverage aligned across `serviceAreas` (14), `serviceAreaGroups` (3), the FAQ answer and the hero stat. `schema.areaServed` needed no change.                                                                                                                                                                                                                | 🔴  | ½ d    |
| 4.2 | ⚠️ **ASCII city slugs first** — the static export of Next 16.2.9 `btoa`-encodes dynamic params and aborts on Hebrew (`InvalidCharacterError`, hit 2026-09-06 on the guides hub); change `serviceAreas[].slug` to `tel-aviv`-style values before this route exists. **`/locations/[city]/` route** with `Service` + `BreadcrumbList` + `FAQPage` schema, sitemap parity, breadcrumbs. | 🟠  | 1 d    |
| 4.3 | **Tier-1 cities only** — up to 8: תל אביב · רמת גן · גבעתיים · בני ברק · פתח תקווה · ראשון לציון · חולון · בת ים.                                                                                                                                                                                                                                                                    | 🟠  | 4–6 d  |
| 4.4 | **Genuinely unique copy per city.** 350-word floor, **and three or more true local specifics** from [content-standards.md](content-standards.md) §2 — neighbourhoods, building stock, access reality, municipal working hours, a city-specific FAQ.                                                                                                                                  | 🔴  | in 4.3 |
| 4.5 | **Bidirectional links** — city ↔ services, city ↔ neighbouring cities from the same `AreaGroup`, hub ↔ children.                                                                                                                                                                                                                                                                     | 🟠  | ½ d    |

> **The stop rule.** If three true, city-specific facts cannot be written for a city, **that city does
> not get a page.** Record it in [business-facts.md](business-facts.md) §E instead of padding. 5 services
> × 14 areas = 70 cells; building them mechanically converts this site into a doorway network, which is
> a ranking _penalty_, not a ranking strategy.

**Exit gate:** every city page passes the substitution test (swap the city name — is it still correct?
then it does not ship) · `local-seo-strategist` and `seo-auditor` clean · sitemap parity · no orphans.

---

## Sprint 5 — E-E-A-T & trust 🔒 (5.2, 5.3 and 5.7 done; the rest blocked on 1.2 and 1.5)

**Goal:** fix the two letters that currently score **zero** — Experience and Authoritativeness. Expertise
is already the site's strong suit; more expert copy will not move a site with no proof and no
corroboration.

| #   | Task                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Pri | Blocked by |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --- | ---------- |
| 5.1 | **Work gallery of real photographs** — real photos with Hebrew `alt` and a technical caption (element, thickness, method), faces, plates and unit numbers cropped; never stock. **Still blocked on 1.2.** The AI illustrations of Sprint 10 (owner decision 2026-10-29) fill the page slots and `/gallery/` meanwhile, under a site-wide note; a real photo replaces a rendering one for one.                                                                  | 🔒  |
| 5.2 | ✅ **Done 2026-08-30.** אור שוורץ (בעלים) on `/about/` in his own words, plus a `Person` node (`#owner`). The photo slot renders an initial until 1.2 lands.                                                                                                                                                                                                                                                                                                   | ✅  | —          |
| 5.3 | ✅ **Done 2026-09-06.** `components/Byline.tsx` renders מאת אור שוורץ, בעלים · עודכן: on the five service pages; the `WebPage` node carries `author: {@id #owner}` and the `Person` node is emitted on the same page so the reference resolves in-page. Articles reuse the component and get `author` on their `Article` node when the hub exists (3.1).                                                                                                       | ✅  | —          |
| 5.4 | **Populate `sameAs`** in the roster manifest — the GBP first, then any real directory or association profile.                                                                                                                                                                                                                                                                                                                                                  | 🟠  | 1.5        |
| 5.5 | **Two case studies** — the structure in [eeat-and-trust.md](eeat-and-trust.md) §5. Client consent, or anonymise the client and keep the technical detail.                                                                                                                                                                                                                                                                                                      | 🟠  | 1.2        |
| 5.6 | **Review acquisition, then display, then schema — in that order.** No `Review`/`AggregateRating` JSON-LD until real, publicly verifiable reviews exist.                                                                                                                                                                                                                                                                                                        | 🟠  | 1.5        |
| 5.7 | ✅ **Done 2026-10-25 (deployed 2026-10-25, `42b1aa49`).** The owner said the insurance, project-count and founding claims are not true, so all three were deleted. The replacement trust items use confirmed facts only — the diamond method, his own engineer rule from his bio, the confirmed area, and a "הבעלים בשטח" card from his bio; the trust bar's "פינוי — כלול" item was replaced the same day by "ללא מינימום — גם לקידוח בודד" (Q12 no, Q2 yes). | ✅  | —          |

**Exit gate:** `eeat-trust-auditor` reports zero unsourced claims · no fabricated testimonial (the build
gate greps for the three removed names — any reappearance is a stop-ship) · every published photo is
this business's own work.

---

## Sprint 6 — Image pipeline & performance ✅ adopted by the page-images kit (Sprint 10, 2026-10-29)

**Status 2026-10-29.** The pipeline was built as the Media Studio `page-images` toolkit plus this repo's
`lib/images.ts`, `components/Figure.tsx` and `scripts/images/check-images-out.mjs` (CLAUDE.md §15): one
prepared WebP per slot, true `width`/`height`, one priority image per page, budgets enforced on `out/`.
There is deliberately **no `srcset`** (rows 6.1–6.2 below are superseded). The tasks that remain are
6.4 (the toolkit writes WebP without metadata, so EXIF is already dropped for rendered files; a real
photograph must go through the same `finish` step) and 6.5 (re-baseline Core Web Vitals once the
images ship).

**Do this _before_ the photos ship, not after.** `images: { unoptimized: true }` plus `output: "export"`
means **Next generates no `srcset` at all** — dropping a gallery in as-is puts full-resolution JPEGs on
mobile and destroys LCP on the exact pages meant to build trust.

| #   | Task                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Pri | Est |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --- | --- |
| 6.1 | ↪ **Superseded 2026-10-29 (page-images kit):** **Variant generation.** ⚠️ Largely an **adoption** task, not a build: the vendored `@ishub/site-kit` ships a `SiteImage` component and Cloudflare image transforms via the manifest's `images.mediaHost` (`imgquarry.com`), live-verified serving AVIF for this site's catalogued OG image. Adopt it (catalogue images in the roster `images` block, sync, wire call sites) — or pre-generate 400/800/1200/1600 AVIF/WebP/JPEG under `public/` if the owner prefers binaries in the repo. | 🟠  | ½ d |
| 6.2 | ↪ **Superseded 2026-10-29 (page-images kit):** **Real `srcset` + `sizes`** reflecting actual layout width; `width`/`height` on every image (CLS).                                                                                                                                                                                                                                                                                                                                                                                        | 🟠  | ½ d |
| 6.3 | **`loading="lazy"` + `decoding="async"`** below the fold; `fetchpriority="high"` and no lazy on any LCP image.                                                                                                                                                                                                                                                                                                                                                                                                                           | 🟠  | ¼ d |
| 6.4 | **Strip EXIF** — job photos carry GPS and device identifiers.                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 🔴  | ¼ d |
| 6.5 | **Re-baseline Core Web Vitals.** Confirm the LCP element per route type — it is the Hebrew `<h1>` today, and may change once a gallery exists.                                                                                                                                                                                                                                                                                                                                                                                           | 🟠  | ¼ d |
| 6.6 | ⚪ **Drop `Header` to a server component** (CSS/`<details>` disclosure instead of `useState`) — removes the nav tree from the client bundle on every route.                                                                                                                                                                                                                                                                                                                                                                              | ⚪  | ½ d |

**Exit gate:** [performance-guidelines.md](performance-guidelines.md) §1 budgets met on a throttled
mobile profile · Lighthouse mobile ≥ 90 on `/`, one service page and `/contact/` · `perf-a11y-auditor`
clean on both verdicts.

---

## Sprint 7 — Measurement & consent ✅ DONE (2026-09-16)

**Goal:** stop flying blind. Done: the property is routed by hostname, and container **version 5**
adds a `cta_click` tag plus one GA4 Event tag covering `lead_submit`, `lead_fallback` and
`form_error`. GA4 DebugView confirmed `page_view` and `cta_click` on 2026-09-16.

Container **v7** adds `contact_click` for call and WhatsApp taps. Key events are `lead_submit`
(Once per event) and `contact_click` (Once per session). The owner reported the remaining GA4-side
settings done on 2026-09-16: the four custom dimensions registered and Search Console linked.

⚠️ **Those last two cannot be verified from this repo** — they live only in the GA4 interface. The
check that proves them is a report: build one with `cta_id` as the dimension and confirm it shows
button names rather than "(not set)". Do that before trusting any breakdown by button.

**What is still genuinely unproven:** no real `lead_submit` has been observed yet, because no lead
has been submitted since the tag went live. The first real one confirms the whole path.

| #   | Task                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Pri | Blocked by |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --- | ---------- |
| 7.1 | ✅ **Done.** `G-VMVP7XQKMG` recorded in the roster 2026-08-30; `ops/sync-manifest.ps1 -Confirm` run 2026-09-06, so `site.config.json` carries it (and the `_needsConfirmation` notes moved to `docs/manifest-assumptions.md` instead of the client bundle). Record-keeping only — nothing in the repo reads it.                                                                                                                                              | ✅  | —          |
| 7.2 | ✅ **Verified 2026-09-06** from the live `gtm.js`: the shared container maps `(^\|\.)betonplus\.co\.il$` to the property. Re-verify after any container publish.                                                                                                                                                                                                                                                                                             | ✅  | —          |
| 7.3 | ✅ **Done 2026-09-16 — container v5, extended in v7.** One GA4 Event tag with event name `{{Event}}` on a Custom Event trigger matching the three lead event names, parameters `form`/`reason`/`field` from Data Layer Variables; plus the `cta_click` tag reading `cta_id` from a Custom JavaScript variable over `closest("[data-cta]")`. Remaining GA4-side settings are tracked in 7.8.                                                                  | ✅  | —          |
| 7.4 | 🌩️ **Enable Cloudflare Web Analytics** — cookieless, consent-free, gives real traffic and CWV field data independent of GA4.                                                                                                                                                                                                                                                                                                                                 | 🟠  | owner      |
| 7.5 | **Consent Mode for GA4** if a banner is added; Cloudflare Web Analytics runs unconditionally either way.                                                                                                                                                                                                                                                                                                                                                     | 🟡  | 7.1        |
| 7.6 | 🟡 **Half verified 2026-09-16.** GA4 DebugView showed `page_view` and `cta_click` arriving on the live domain. Still to confirm on the next real submit: `lead_submit`, and that a `page_view` for `/thank-you/` registers — the form navigates with `router.push`, so that view exists only through Enhanced Measurement's history-change tracking.                                                                                                         | 🟡  | —          |
| 7.7 | ✅ **Verified 2026-09-16.** The only pushes are `lead_submit`, `lead_fallback` and `form_error`, carrying `form`/`reason`/`field` only — no name, phone, email or message ever enters `dataLayer`. Since the second 2026-09-16 deploy (`bec05b5e`) every push sends the full parameter shape, so a stale key cannot ride along on the conversion — verified in the live bundle (`form:"lead",reason:void 0,field:void 0`). Re-inspect after any form change. | ✅  | —          |

**Container-ID rule:** whenever an ID changes, assert `https://www.googletagmanager.com/gtm.js?id=<ID>`
returns **200**. Two fabricated IDs once cost the fleet 18 days of zero analytics across every site.

| 7.8 | ✅ **Done 2026-09-16** (owner-reported; GA4-side, not verifiable from the repo). Key events: `lead_submit` (Once per event — the submit button disables during send and the page navigates away, so one visit is one lead) and `contact_click` (Once per session — one person taps call repeatedly). Neither carries a default monetary value: no confirmed lead value exists, and the dialog defaults to US Dollar for a shekel business. Custom dimensions registered for `cta_id`/`form`/`reason`/`field`; Search Console linked. The `/thank-you/` page view is deliberately **not** a key event — it would double-count every lead alongside `lead_submit`. | ✅ | — |
| 7.9 | 🌩️ **Untick BOTH "Full Matches Only" AND "Enable Capture Groups and Replace Functionality"** on the container's `GA4 Measurement ID` RegEx Table, then republish. The keys are written `(^\|\.)<domain>$` for an unanchored apex-or-sub-domain match; full matching adds anchors that cancel the prefix, so `www.<domain>` resolves to nothing. Unticking full matching **alone is worse** — with capture groups still on the variable returns `input.replace(...)`, yielding `wwwG-VMVP7XQKMG`, which fails the Google tag's `^G-` guard and hands the event tags a malformed id. Verified by reimplementing GTM's `__remm`. Fleet-wide: 9 of 11 sites serve `www` on 200. | 🟠 | — |

**Exit gate:** ✅ `cta_click` and `contact_click` confirmed arriving · `dataLayer` verified PII-free ·
key events marked · custom dimensions registered. ⏳ **One item outstanding:** a real `lead_submit`
from an actual form submission has not been observed yet. Confirm it on the first live lead, and at
the same time check that `cta_id` resolves to the attribute value rather than the button's Hebrew
label.

---

## Sprint 8 — Security close-out 🔧 (unblocked; sequence after Sprint 7)

| #   | Task                                                                                                                                                                                                                                                                                                                                                                                                                             | Pri | Est         |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --- | ----------- |
| 8.1 | **Collect CSP violation reports** for a full traffic cycle. ⚠️ **Blocked on an endpoint:** the live report-only policy has **no `report-to`/`report-uri`** and no `Reporting-Endpoints` header, so nothing is collected today. Choose a collector (third-party report endpoint, or a Cloudflare Worker — owner account), add the directive to `public/_headers`, deploy, then observe.                                           | 🟡  | owner + ¼ d |
| 8.2 | **Replace `'unsafe-inline'`.** A single GTM-snippet hash is **not enough**: the static export ships ~28 inline scripts per page (Next's RSC payload pushes). Either a `postbuild` step that hashes every inline script per route and emits per-path `_headers` rules (regenerated every build; mind the Pages rule limit), or keep `'unsafe-inline'` for `script-src` and harden the other directives. Decide before estimating. | 🟡  | ½–1 d       |
| 8.3 | **Promote to enforcing `Content-Security-Policy`.** Promoting early breaks GTM silently and takes analytics down with it — which is why this follows Sprint 7.                                                                                                                                                                                                                                                                   | 🟡  | ¼ d         |
| 8.4 | ✅ **Done 2026-09-06, live 2026-09-16 (verified: no ACAO header on the origin response).** `! Access-Control-Allow-Origin` under `/*` in `public/_headers` detaches the Pages default wildcard (it was misfiled as a zone change). Verify post-deploy with `curl -sSI`.                                                                                                                                                          | ✅  | —           |
| 8.5 | **Re-check `/privacy/` against actual data flow** after every Sprint 7 change. Partial: it names Web3Forms correctly but still hedges analytics ("ייתכן … כגון Google Analytics") and never names Google Tag Manager, which is unconditionally live. Once 7.3/7.6 confirm the tags, state GTM + GA4 definitively (cookies, purpose, opt-out).                                                                                    | 🟠  | ¼ d         |

**Exit gate:** `security-auditor` clean · CSP enforcing with no console violations on `/`, a service
page, `/contact/` and `/thank-you/` · GTM and the form still work under enforcement.

---

## Sprint 9 — job pages & content growth 🟡 (wave 0 deployed 2026-10-25; S1 + S2 deployed 2026-10-27, `ab365e48`; S3 next)

**Goal:** more traffic that becomes calls, WhatsApp messages and form leads, by (1) a **job-page
layer** under the five pillars, (2) **guides** that answer the trade's questions with cited official
sources, (3) **city pages** later, only where demand and real local proof exist — every new page
linking up into its pillar. Strategy: [seo-geo-aeo-strategy.md](seo-geo-aeo-strategy.md) §1–§2;
page-by-page order: [content-calendar.md](content-calendar.md); query ownership:
[keyword-map.md](keyword-map.md); evidence: [keyword-universe.md](keyword-universe.md),
[competitors.md](competitors.md).

**Why now.** Real demand sits in job-specific searches ("קידוח בטון למזגן", "פתיחת דלת בקיר בטון",
"הורדת קיר בטון"); the site had no job pages, and the five competitors read in depth run 12–36 each.
_(WebSearch tool / Google autocomplete, 2026-10-22/24 — not a Google.co.il SERP; no search volumes.)_

**Owner answers 2026-10-22 (via the user):** no price figures on the site; the business also does
quiet hydraulic demolition, elevator shafts in existing buildings, openings for **new** ממ״ד rooms,
concrete core samples and anchor drilling — **not** asphalt or floor-joint sawing; GBP status unknown.
Recorded in [business-facts.md](business-facts.md) §C and §H. The owner questions Q1–Q12 are §K.

**Owner answers 2026-10-25 (via the user, two rounds):** **Q1 yes** — the business drills into and
cuts **existing** ממ״ד walls, with an HFC-approved passage system he did not name (pages name none);
what "כולל ממ״דים" in his bio means is unknown (no page interprets it). **Q7** — insurance,
"+1,000 פרויקטים" and "משנת 2005" / "מעל 20 שנה" are not true and were removed (1.6–1.8). **Q9 yes** —
אור שוורץ will approve each page under his name, and he **reviewed** the 4 job pages, the 4 guides and
the 5 service pages the same day (business-facts §J; the job pages carry `ownerApproved:
"2026-10-25"`). **Q2** — drilling is priced per hole, no minimum charge. **Q5** — block walls yes.
**Q12** — removal of the cut concrete is **not** included on every job; it is set in the quote. Q2
and Q12 were applied in code the same day. Still open (the list under business-facts §K): the sawing
unit and a multi-hole discount, Q3, Q4, Q6, Q8, Q10, Q11, the rest of Q5 (apartment merging,
post-tensioned work, scanning) and the exact "למעלה מעשור" sentence.

| #   | Step                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Gate (must be true before it starts or ships)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | State                                                                                                                                                                                                                                                          |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 9.0 | **Wave 0** — prices off everywhere (1.9); search-language titles (home, core-drilling "קידוח בטון ביהלום", demolition "פירוק והריסת אלמנטי בטון", `/service-areas/` "ניסור בטון במרכז ובגוש דן"); `/pricing/` → "כמה עולה ניסור בטון? ממה מורכב המחיר"; promise words removed; `llms.txt` lists the guides; the duplicate FAQ removed from `/faq/`; exact 301s for 6 old WordPress URLs (`public/_redirects`, no wildcard). **Widened 2026-10-25 (the user):** also the false-claim removals (`e51716f`) and the same day's removal/pricing fixes (Q12, Q2) — **without the job pages**.                                        | A Search Console export (page × query + indexing) **before** it deploys — the baseline                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | ✅ **deployed 2026-10-25** (`42b1aa49`, from `deploy/wave-0` `6908bbc`)                                                                                                                                                                                        |
| 9.1 | **S1 — the job layer + 4 pages.** Route `app/services/[slug]/[job]/page.tsx`; registry `lib/jobs/` (build-time validation); `ServiceCtaCard`, `JobQuoteChecklist`, `SourcesList`; schema per [schema-graph.md](schema-graph.md) §7; pillar "עבודות נפוצות" cards, jobs on `/services/`, the home and the footer, reverse links from guides, sitemap; `scripts/check-links.mjs` (postbuild) and `scripts/check-depth.mjs`. Pages: `wall-sawing/door-opening`, `wall-sawing/window-opening`, `core-drilling/air-conditioner`, `demolition/wall-removal`; plus the "איך יודעים אם קיר תומך (נושא)?" H2 in `opening-and-stability`. | Every phrase in the keyword-map ownership table first · ממ״ד: one neutral HFC pointer only — the 2026-10-24 rule still governs these four pages as shipped · no hydraulic method until Q4 · block-wall sections on the door and wall-removal pages allowed since Q5 (2026-10-25) — planned, not written · deployed two days **after** wave 0 (2026-10-27) · all four reviewed by אור 2026-10-25 → `ownerApproved: "2026-10-25"`, byline and `author` on                                                                                                                                                                                                                                                                              | ✅ **deployed 2026-10-27** (`ab365e48`, from `seo-job-pages-wave-1` `f468fdc`, with S2) — owner-approved 2026-10-25                                                                                                                                            |
| 9.2 | **S2 — guides + small drilling jobs.** Guides: "פתיחת חלון או דלת בקיר חיצוני — צריך היתר?" (owns the exterior-wall permit queries; `engineer-approval` keeps the engineer queries), "האם מותר לקדוח בקיר ממ״ד? כללי פיקוד העורף", "עד איזו שעה מותר לקדוח ולנסר בטון?". Jobs: `core-drilling/mamad` "קידוח בקיר ממ״ד — למזגן ולמעבר צנרת" (drilling and cutting **existing** ממ״ד walls, confirmed 2026-10-25), `core-drilling/dryer-vent`, `core-drilling/range-hood` (each with "האם בכלל צריך חור?"), `core-drilling/4-inch` (all diameters 2–10 inch, exact 25.4 mm conversion). Then links from the S1 pages to them.     | ממ״ד guide + `mamad` job **unblocked by Q1 (2026-10-25)**: each states HFC's rules with the official oref.org.il link — no chiselling ממ״ד walls; pipes only through an HFC-approved standard passage; an AC only on the inner wall per ת״י 994 part 5; no change to the window or blast door without HFC approval — names HFC as the decider, names no passage system (he uses an HFC-approved one, unnamed), and never interprets the bio's "כולל ממ״דים" · Q10 (calm page) decided before they ship · noise guide only after reading the six demand cities' noise by-laws · `4-inch` after **Q3** · dryer-vent and range-hood may state "no minimum — even a single hole" (Q2) · each page needs its own `ownerApproved` / §J row | ✅ **deployed 2026-10-27** (`ab365e48`, with S1) — 3 guides + `mamad`, `dryer-vent`, `range-hood`, S1 links added; built unsigned 2026-10-26, signed 2026-10-27 (§J); `4-inch` still waits for Q3; ממ״ד engineer wording pending Q13, the passage question Q14 |
| 9.3 | **S3 — B2B and slabs.** `floor-ceiling-sawing/elevator-shaft` (shaft-cutting terms only) + guide "הוספת מעלית לבניין קיים" (the ועד queries; Land Law s.59ו); `wall-sawing/connect-new-mamad` "חיבור ממ״ד חדש לבית קיים — פתיחת הפתח בקיר"; `core-drilling/floor-and-ceiling` "קידוח ברצפה ובתקרה לצנרת ולחשמל"; stair opening / roof exit; a "מה בודקים לפני הקידוח — ומי אחראי אם פוגעים בצינור" block from the owner's real practice.                                                                                                                                                                                        | Elevator methods = wire saw, wall saw, core drilling unless **Q4** · the ממ״ד page written for the state after 26.10.2026 (business-facts §I watch row, re-checked before deploy) · the pre-drilling block only from the owner                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | ⏳ not started                                                                                                                                                                                                                                                 |
| 9.4 | **Wave 2.** Stairs removal · column/beam removal · a floor cut to move a toilet or sewer point · service-balcony / laundry-screen openings · the installers' page ("we drill, you install") · anchors · core samples (scope vs accredited labs) · apartment merging (existing-ממ״ד work moved to S2 on 2026-10-25) · **a block-wall page** (door/window openings and removal in block walls — block walls confirmed 2026-10-25, Q5) · guides: noise/dust/water at home, post-tensioned slabs, choosing a contractor, cracks, a glossary, concrete weight by thickness.                                                          | Apartment merging and post-tensioned work **only if confirmed** (Q5, still open) · anchors: the maker-approved method per the owner                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | ⏳ not started                                                                                                                                                                                                                                                 |
| 9.5 | **Wave 3 — cities.** תל אביב, רמת גן, פתח תקווה, חולון → ראשון לציון → נתניה (after its own research). ASCII slugs (4.2); re-point `/locations/תל-אביב/` straight to `/locations/tel-aviv/`; the hub's chips become links.                                                                                                                                                                                                                                                                                                                                                                                                      | **All three, per city:** a verified GBP (1.5) · one real local job · ≥3 city-specific procedures (building-file archive, debris-container rules, renewal/preservation plans — not national rules restated). Never a service × city grid                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | 🔒 blocked on 1.5                                                                                                                                                                                                                                              |

**Exit checks for every batch** (S1 in full; the same list for each later batch, with its own counts):

1. `npm run format`, then `npm run lint && npm run typecheck && npm run format:check && npm run build`
   — `postbuild` runs `check-titles`, `check-links` and the live-kit gates; never `LIVE_DRAFT`.
2. `node scripts/live/check-live-register.mjs` after any content edit — the eight frozen sentences the
   approved announcement-bar lines quote stay verbatim and visible.
3. On `out/` — **S1 expected:** 27 HTML files (was 23), 23 sitemap URLs (was 19), one `<h1>` each,
   self canonicals, `BreadcrumbList` on 22 (4 items on each job page), `FAQPage` on 14 (`/faq/` + 5
   pillars + 4 guides + 4 jobs — never `/` or `/pricing/`), no internal link to a missing page, both
   price greps in [content-standards.md](content-standards.md) §6 print nothing, `llms.txt` lists every
   URL, no fabricated name.
4. `npm run check:depth` — every job page ≥600 unique-to-page words; the swap test against sibling
   jobs; every legal sentence with its conditions, a decider, the disclaimer line and an official link.
5. `npm run dev` at 360 px — the CTA card in reach, tables scroll, the WhatsApp text matches the job.
6. Deploy **only on the user's OK**, wave 0 first and alone: `deploy-site.ps1 -DryRun`, then
   `-Confirm`. After it: the 6 redirects `curl -sI`-checked (and `/reviews/` still 301), new URLs 200,
   indexing requested in Search Console.

**Measurement** ([seo-geo-aeo-strategy.md](seo-geo-aeo-strategy.md) §7): at 30 / 60 / 90 days — two
URLs ranking for one query → merge; impressions without clicks → a new title; a job page with no leads
by day 90 → review. Monthly AI probe set: [competitors.md](competitors.md) §8.

**Runs in parallel, owner-led (👤):** the GBP (1.5); photos and 20–40 s phone videos of real jobs (the illustrations of Sprint 10 do not replace them)
(1.2) → job pages and dated case studies; directory listings with identical NAP (d.co.il, b144,
easy.co.il) → `sameAs`; Bing Webmaster Tools + sitemap; Cloudflare Crawler Hints (🌩️); answers to
the still-open list under business-facts §K (the sawing unit and multi-hole discount, Q3, Q4, Q6, Q8,
Q10, Q11, the rest of Q5, the "למעלה מעשור" sentence); אור's approval of each **new** page before it
is signed.

---

## Sprint 10 — Page images (AI illustrations) 🟡 (owner decision 2026-10-29)

**Goal:** every content page carries two or more realistic illustrations of concrete cutting and drilling
(done, in progress, with the owner, the technician, both or nobody), approved on the local site first, under
one site-wide note, plus `/gallery/`. The decisions and the rules: CLAUDE.md §15; the runbook: skill
`page-images-pipeline`; the toolkit: `Media Studio/page-images/` (contract `docs/contract.md`).

| #    | Task                                                                                                                                                                                                                  | State                                  |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| 10.1 | **Policy rewrite** — CLAUDE.md §15; skills `page-imagery` + `page-images-pipeline`; agents `image-art-director` + `image-qa-reviewer`; business-facts, E-E-A-T, content-standards, backlog, performance docs          | ✅ 2026-10-29                          |
| 10.2 | **Toolkit generalised for a concrete trade** — `lists`, `trade`, `badge` (the emblem on the polo), strict judging, failed-request bookkeeping, name rules, `judge.json`; 102 tests                                    | ✅ 2026-10-29                          |
| 10.3 | **Site kit** — `lib/images.ts`, `Figure` / `FieldStrip` / `TeamTeaser`, `figure` blocks in the guides and jobs, `/gallery/`, the footer note, the postbuild gate, `IMAGES_DRAFT`; builds green with an empty manifest | ✅ 2026-10-29                          |
| 10.4 | **Plan + prompts + digest** — `plan.json` (56 render slots + 23 reuse, 28 routes ≥ 2 images), 56 prompts, digest batch `8b41db85` (≈ US$4.83 first attempt, ≤ US$19.32 worst case)                                    | ✅ 2026-10-29 — awaits the owner's yes |
| 10.5 | **Pilot ten → judge calibration (≥ 90 % HARD recall) → batches → qa / alt / finish / stage**                                                                                                                          | ⏳ after the yes                       |
| 10.6 | **Review** on `npm run dev:images` + the board, `install`, `minPerContentPage` → 2, bump `routeUpdated` / `dateModified`, `npm run gate`                                                                              | ⏳ owner session                       |
| 10.7 | **Deploy** (ask first), post-deploy image checks, measure LCP and CLS on `/`, a pillar, a job and `/contact/` (backlog §10.4)                                                                                         | ⏳ owner confirms                      |
| 10.8 | 👤 **Signed consent copies** from אור and אביעד (business-facts §K Q15); optionally real phone photos to replace renderings one for one                                                                               | 👤 owner                               |

**Exit gate:** `npm run gate` green with the images installed; `scripts/images/check-images-out.mjs`
reports 28 content routes × ≥ 2 images with one priority each; the note on every page; LCP ≤ 2.5 s and CLS 0
on the four route types; `eeat-trust-auditor` and `perf-a11y-auditor` clean.

---

## Deferred — not scheduled

| Item                              | Why deferred                                                                                                                                                                |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **English `/en/` tree**           | No evidence of English demand. Revisit only on a real Search Console signal or a real client need — see `/i18n-multilingual` step 0                                         |
| **`OfferCatalog` on `/pricing/`** | **Not planned** — the owner decided on 2026-10-22 that the site publishes no prices (1.9). Only with a new owner decision and a business-facts §C row                       |
| **Service × location cells**      | **Never** — not a deferral. City pages come one city at a time behind the Sprint 9 wave 3 gates; a service × city (or job × city) grid is a doorway network                 |
| **Server-side GTM (sGTM)**        | Justified by ad-spend attribution, which does not exist yet. Cloudflare Zaraz is the cheaper first step                                                                     |
| **Call tracking (DNI)**           | Publishes a phone number that differs from the manifest, the JSON-LD and the GBP — the NAP cost outweighs the data                                                          |
| **Time-of-day CTA adaptation**    | Ready to build (see [mobile-ux-and-personalization.md](mobile-ux-and-personalization.md) §6) but the "נחזור אליכם בבוקר" message is a commitment needing owner confirmation |

---

## If you only have one week

1. ✅ **Sprint 1 questions sent** — 1.1, 1.3 and 1.4 answered; **1.2 (photos) and 1.5 (GBP) still open
   and still blocking sprints 5 and 6.** Chase those two.
2. ✅ **Sprint 2 shipped in full 2026-08-31** — typed areas, header one-hop, `llms.txt`, the date
   signal, the title guard, and 1.2 MB of dead code gone. Deployed the same day.
3. ✅ **Sprint 3.1–3.4 shipped 2026-09-06** — the hub and four articles. Next: deploy, resubmit the
   sitemap (19 URLs) — deployed 2026-09-16; then the remaining Tier-3 topics. _(Was:)_ the guides hub and the first two articles — the largest ranking and AEO
   gain available without the owner, and the next thing to start.

4. **Sprint 9 (2026-10-24):** take the Search Console export, then deploy wave 0 **alone** (9.0 —
   since 2026-10-25 including the false-claim removals and the removal/pricing fixes, without the job
   pages); send the owner the still-open list under business-facts §K as one message (Q1, Q2, Q5, Q7,
   Q9 and Q12 were answered 2026-10-25); אור reviewed the four job pages, the four guides and the five
   service pages on 2026-10-25 (§J). ✅ Wave 0 deployed 2026-10-25 (`42b1aa49`); S1 + S2 deployed
   2026-10-27, two days later (9.1, 9.2 — `ab365e48`). Next: request indexing in Search Console for
   the 10 new URLs and resubmit the sitemap (29 URLs); then S3 (9.3).

Do **not** start the location silo in that week. It is the biggest opportunity on the site and the
easiest thing to get badly wrong — and since 2026-10-24 it is gated on a verified GBP (9.5).

---

## Standing rules for every sprint

1. **The build gate before every deploy:** `npm run lint && npm run typecheck && npm run format:check && npm run build`, then `/qa-build-gate` on `out/`.
2. **Deploying is a production mutation — always ask first.** Pushing to `main` deploys nothing; deploys
   are wrangler direct upload via `ops/deploy-site.ps1` (dry-run, then `-Confirm`).
3. **Verify on the live origin after deploy.** A local build proves nothing about the edge — Sprint 0 is
   the evidence.
4. **Never fabricate a business fact.** Not a review, not a rating, not a project count, not a
   certification, not a customer name. Mark `// 🔶 confirm` and add a row to
   [business-facts.md](business-facts.md).
5. **Update the register as you go.** A sprint is not done until
   [optimization-backlog.md](optimization-backlog.md) reflects what actually shipped.
