@AGENTS.md

# CLAUDE.md — בטון פלוס (betonplus.co.il) project rulebook

> The operating manual for any AI agent (and human) working in this repo. Project rules here
> **override** global defaults. When this file and the code disagree, fix the code. When this file and
> `Israeli services sites/roster/sites/betonplus.json` disagree about a business fact, **the roster
> wins**.

---

## 1. Business context

- **Business:** בטון פלוס — diamond concrete **cutting, coring and controlled demolition**
  (ניסור בטון / קידוח יהלום). No street address is published; the manifest carries region only
  (`addressRegion: מרכז`, `addressCountry: IL`).
- **Phone (click-to-call):** `055-6601006` · WhatsApp same number · `info@betonplus.co.il`.
- **Hours:** ראשון–חמישי 07:00–18:00, שישי 07:00–13:00.
- **Service area:** גוש דן והמרכז. 5 services, 14 named areas (typed `ServiceArea[]` with Hebrew
  slugs reserved for the silo) — **no location pages exist yet**. Under the 5 pillars sits a **job
  layer** (`/services/<pillar>/<job>/`) — 7 job pages, **live since 2026-10-27** (Pages `ab365e48`,
  from branch `seo-job-pages-wave-1` `f468fdc`, not merged into `main`; roadmap Sprint 9): 4 built
  2026-10-24 (S1, signed 2026-10-25), 3 drilling jobs (`core-drilling/mamad`, `dryer-vent`,
  `range-hood`) built 2026-10-26 with 3 S2 guides (signed 2026-10-27).
- **Also does (owner, 2026-10-22):** quiet hydraulic demolition, elevator shafts in existing
  buildings, the opening for a **new** ממ״ד, concrete core samples, anchor drilling. **Does not do**
  asphalt or floor-joint sawing. **Also confirmed (owner, 2026-10-25):** drilling into and cutting
  **existing** ממ״ד walls — copy about it states Home Front Command's rules with the official link and
  names HFC as the decider, names no passage system (he uses an HFC-approved one but did not name
  it), and never interprets the bio's "כולל ממ״דים". **Block walls confirmed (owner, 2026-10-25,
  Q5)** — block-wall sections and a block-wall page are allowed, not built yet
  ([docs/business-facts.md](docs/business-facts.md) §A, §H).
- **Pricing terms (owner, 2026-10-25):** drilling is priced **per hole** with **no minimum charge**
  ("ללא מינימום — גם לקידוח בודד") — may be stated, never with a figure; the sawing unit and any
  multi-hole discount are still 🔶, so sawing stays in trade wording ("בענף"). **Removal of the cut
  concrete is not included on every job** — it is set in the quote; never write "פינוי כלול"
  (taking the cut piece out of the wall is part of the cut and may be described) — business-facts §C.
- **Audience:** renovation contractors, builders, engineers and project managers first; homeowners and
  ועדי בתים second. That order shapes the copy — B2B buyers want tolerances, access and scheduling.
- **Core promise:** precise diamond cutting — open the opening without harming the structure, with
  minimal noise and dust, on schedule. (Not "insured" — that claim is not true, see below.)
- **Conversion goals, in order:** (1) phone call, (2) WhatsApp, (3) lead form. Every page keeps a
  call/WhatsApp action within reach; `FloatingCTA` is sticky on mobile.
- **Page images (owner decision 2026-10-29):** every content page carries two or more images, and
  they are **AI-made illustrations** of concrete cutting and drilling in the look of a phone
  snapshot — made with Gemini by the Media Studio `page-images` toolkit, checked frame by frame for
  plausibility, approved by the owner on the local site first, and watermarked with the logo
  bottom-right. They are illustrations, **not evidence of a job**: one site-wide Hebrew note says so
  (a footer line on every page, a line on `/about/`, the intro of `/gallery/`). The only people
  shown are **אור שוורץ** (owner) and **אביעד** (technician; first name only, only in `/about/`
  captions), with their consent on record. The rules and the pipeline are §15.

> ⚠️ **No price figures — owner decision 2026-10-22.** The two unconfirmed prices (`₪150 למ״ר`,
> `₪190 למ׳`) were removed 2026-10-24 together with `services[].priceFrom` and the
> `priceOf`/`priceLabel`/`priceAmount` helpers; `/pricing/` now explains what drives the price. **Never
> re-add a figure** — in copy, titles, descriptions, FAQs, schema or `llms.txt` — without a new owner
> decision recorded first in [docs/business-facts.md](docs/business-facts.md) §C.
>
> ⚠️ Three claims this site used to make are **not true** (owner, 2026-10-25): the ביטוח צד ג׳ claim,
> the `+1,000 פרויקטים` counter and `משנת 2005` / `מעל 20 שנה`. All three were **removed** from every
> surface that day, and the roster `foundedYear` is `null` (synced), so no `foundingDate` is emitted.
> **Never reintroduce them.** See [docs/business-facts.md](docs/business-facts.md) (owner questions:
> §K). The three
> **fabricated testimonials** that used to ship on `/reviews/` and the homepage were **removed
> 2026-08-17** along with the route (`public/_redirects` 301s the old URL). **Never present an
> unconfirmed value as fact, and never write a fake review — reviews return only as real, attributed
> quotes.** "מענה מהיר" and "ללא התחייבות" were removed 2026-10-24 for the same reason — no policy is
> on record.

---

## 2. Golden rules

1. **Never fabricate a business fact.** Years in business, prices, project counts, insurance, licences,
   ratings, reviews, certifications, customer names. If it is not in the roster manifest or
   `lib/site.ts`, mark it `// 🔶 confirm` and add a row to
   [docs/business-facts.md](docs/business-facts.md). Fabricated reviews or ratings are a Google policy
   violation, not merely a style problem — this repo shipped three invented testimonials once
   (removed 2026-08-17) and must never do it again. A page image is an illustration, never a record
   of work: alt text and captions never claim a specific job, city, date, customer, measurement,
   rating, price, warranty or duration (§15).
2. **Never edit `site.config.json` directly.** It is synced downstream from
   `Israeli services sites/roster/sites/betonplus.json`. Edit the roster, then sync.
3. **The WordPress snapshot layer is gone — do not resurrect it.** The 1:1 port's scraper, its
   1.2 MB `content/site.json`, `lib/content.ts`, `lib/wp.ts`, `lib/enrich/`, `app/enrich.css`, the
   `SiteFrame`/`SiteAssets`/`ThemeScripts` components, the `snapshot`/`enrich` npm scripts and five
   dependencies were **deleted in `58d0749` (2026-08-31)**. The `legacy-wordpress-layer` skill keeps
   the history; `git show 58d0749^:content/site.json` recovers the snapshot if ever needed. The live
   site is the brief-driven build described in §4. If a doc or skill still names one of those files,
   the doc is stale — fix the doc.
4. **Pushing to `main` does not deploy.** Deploys are `wrangler` direct-upload to Cloudflare Pages —
   see §10. `.github/workflows/deploy.yml` is **build-gate CI only** (the GitHub Pages publish steps
   were removed 2026-08-17).
5. **No page ships under the content bar in [docs/content-standards.md](docs/content-standards.md).**
   A service or location page a find-and-replace could regenerate is a doorway page.
6. **Business facts come from `lib/site.ts`, never hardcoded in components.** Import `site`,
   `services`, `serviceAreas`, `telHref`, `whatsappHref`.
7. **A GTM snippet in the HTML proves nothing.** Whenever a container id changes, assert
   `https://www.googletagmanager.com/gtm.js?id=<ID>` returns **200**. Two fabricated ids cost the IL
   fleet 18 days of zero analytics across every site. `GTM-KWGGH438` is verified and live here.
8. **Never edit generated or vendored output** — `node_modules/`, `vendor/`, `.next/`, `out/`,
   `out.prev/`, `site.config.json` (synced, rule 2), and the page-image output:
   `content/images/manifest.json` and every file under `public/images/` are written only by the
   Media Studio `page-images` toolkit (§15). A file in `public/images/` with no manifest entry fails
   the build, and a deployed image file is never deleted — it is retired and kept 60 days.

---

## 3. Stack

Next.js **16.2.9** App Router · React **19** · TypeScript strict (`noUncheckedIndexedAccess` is **not**
on — don't assume it) · Tailwind **v4** (CSS-first `@theme` in `app/globals.css` — there is no
`tailwind.config.ts`; the **full** framework including preflight is imported) · a hand-rolled inline-SVG set in
`components/Icon.tsx` (no icon package — `lucide-react` was removed 2026-08-31) · `@ishub/site-kit` (vendored tarball,
which ships `SiteImage`, the one `<img>` this site renders — `components/Figure.tsx` wraps it, §15). Flat layout (no
`src/`), path alias `@/* -> ./*`.

**`next.config.ts` — the constraints that shape everything:**

```ts
output: "export",          // static HTML into out/
trailingSlash: true,       // every URL ends in /
images: { unoptimized: true },
transpilePackages: ["@ishub/site-kit"],
```

**Static export forbids** `headers()`, `redirects()`, `rewrites()`, middleware, API routes, server
actions and ISR. Response headers come from `public/_headers` at the Cloudflare edge (HSTS,
X-Frame-Options, Permissions-Policy, report-only CSP — shipped 2026-08-17, live after the next
deploy) and redirects from `public/_redirects` — see `/web-security-headers`.

Next 16 specifics that bite: `params` is a **`Promise`** in `generateMetadata` and page components
(`await params`), and routes opt in with `export const dynamic = "force-static"`. Read
`node_modules/next/dist/docs/` before touching routing, metadata or image APIs.

---

## 4. Layout

```
app/
  layout.tsx              # metadata template, fonts, GTM in an explicit <head>, LocalBusiness JSON-LD,
                          #   <html lang="he-IL" dir="rtl">
  page.tsx                # homepage (+ WebSite node)
  not-found.tsx           # Hebrew 404 — Next's default shipped English inside dir="rtl"
  sitemap.ts robots.ts    # derived from staticRoutes + services + articles + jobs; explicit AI-crawler allow list
  opengraph-image.tsx     # build-time 1200x630 share card (extensionless — typed via public/_headers)
  services/page.tsx       # services index (CollectionPage) — lists the jobs under each pillar
  services/[slug]/        # 5 pillars — Service + WebPage(author, dateModified) + Person + BreadcrumbList + FAQPage
  services/[slug]/[job]/  # job pages — Service + WebPage(dateModified; author only once ownerApproved)
                          #   + Person (same) + BreadcrumbList (4 items) + FAQPage; dynamicParams=false
  pricing/ service-areas/ about/ faq/ contact/ privacy/ accessibility/
  gallery/                # the renderings' showcase and the home of the image note (§15) — CollectionPage + BreadcrumbList, no image in schema
  guides/ guides/[slug]/  # knowledge hub (CollectionPage) + articles — Article + Person + BreadcrumbList + FAQPage
  thank-you/              # noindex conversion target — form navigates here; not in sitemap
components/
  ui.tsx                  # Section, SectionHeading, Button — the primitives
  Header Footer FloatingCTA PageHero CtaBanner ContactSection ContactForm
  Hero TrustBar ServicesGrid WhyUs ProcessSteps Faq ServiceAreasSection
  CompareTable Hours Byline ArticleBody   # citable tables · LTR-isolated hours · author + dates · typed-block renderer
  ServiceCtaCard          # the quote card — pillars keep sidebar-* ids, job pages pass jobcard-*
  JobQuoteChecklist       # job pages: "מה לשלוח לנו כדי לקבל הצעה" + "ממה מורכב המחיר" (no figures)
  SourcesList             # "מקורות" + "מידע כללי ולא ייעוץ משפטי, נכון ל-…" — after the FAQ
  Icon JsonLd
  Figure FieldStrip TeamTeaser  # page images (§15): the one figure renderer · the 2–3 tile strip · the homepage team band
  LinkedText              # text-with-links parts (string | {text, href}) — pillar copy, the homepage blocks, static notes
  GlanceCard PriceDrivers BuyerChecks  # pillar «בקצרה» card · «מה משפיע על המחיר» · «מה לברר לפני שמזמינים» (geo plan, 2026-11-13)
  ServiceSelector GuidesRow  # homepage: need → page + a prefilled WhatsApp per need (selector-*-whatsapp) · the guides row
  live/Live.tsx           # the live surfaces' server components (§14)
lib/
  site.ts        # ⭐ manifest facade + ALL Hebrew content: services[5] + serviceDepth, faqs/faqGroups,
                 #   staticRoutes[11], serviceAreas[14] (typed) + serviceAreaGroups, navItems, trustStats,
                 #   processSteps, differentiators, owner, routeUpdated, pricingBasis (no prices),
                 #   imagesNote (the disclosure texts, from content/images/notice.json)
  images.ts      # ⭐ the page-image accessors: validates content/images/manifest.json at module init
                 #   (the same rules the postbuild gate runs); imagesFor / imageFor / stripFor / leadSlotOf
  seo.ts         # ⭐ pageMetadata() + JSON-LD builders over @ishub/site-kit/seo (incl. articleJsonLd,
                 #   jobServiceJsonLd)
  articles/      # the knowledge hub: types.ts (Block/Article/Source), index.ts (registry + helpers), one file per article
  jobs/          # the job layer: types.ts (Job), index.ts (registry + build-time validation), one file per job
  live/          # fleet live-kit copies — byte-locked, never edit (§14)
content/live/    # ⭐ the live registers: _campaigns.mjs, _updates.mjs (+ the synced calendar) (§14)
content/images/  # ⭐ plan.json (authored) · manifest.json (written by the toolkit, never by hand) ·
                 #   notice.json (the owner-approved disclosure texts) (§15)
live.config.mjs  # the live surfaces' calm / no-card pages and this site's ⛔ claim stems (§14)
scripts/
  check-titles.mjs  # postbuild gate: brand exactly once per <title>, no unexpected duplicates
  check-links.mjs   # postbuild gate: no internal href in out/ may point at a page that was not built
  check-depth.mjs   # `npm run check:depth` after a build: job pages ≥600 unique-to-page words
  live/             # the live-kit gates (prebuild + postbuild) and the weekly reminder (§14)
  images/           # check-images-out.mjs (postbuild gate, last) · images-status · images-dev · lib/{manifest-rules,imageinfo} (§15)
public/
  _headers _redirects llms.txt brand/   # edge headers · 301s (/reviews/ + 6 old WordPress URLs) · AI pointer file · logos
  images/                               # approved renderings, tracked (§15); _candidates/ is gitignored and pruned from every production export
assets/images/   # README only — masters and review copies live in Media Studio (§15)
site.config.json # SiteManifest — SYNCED FROM THE ROSTER (ops/sync-manifest.ps1), do not edit here
docs/            # the acceptance bars every agent cites (+ manifest-assumptions.md, written by the sync)
```

Place by responsibility: reusable primitive → `components/ui.tsx`; page section → its own component in
`components/`; business fact or copy → `lib/site.ts`; an article → `lib/articles/<name>.ts` registered in
`lib/articles/index.ts` (the `/new-article` skill); a job page → `lib/jobs/<name>.ts` registered in
`lib/jobs/index.ts`, which fails the build on an unknown pillar, a non-ASCII slug, a misplaced answer
or FAQ block, an unknown related job or guide, or an in-copy link to an unbuilt page. Its required
blocks and the 600-word floor: [docs/content-standards.md](docs/content-standards.md) §1–§3.

**Dynamic segments are ASCII.** Next 16.2.9's static export `btoa`-encodes each dynamic param value
(Latin-1 only) and aborts the build on a Hebrew slug (`InvalidCharacterError`, hit 2026-09-06). Hebrew
lives in the `<h1>`, breadcrumbs and copy; URLs stay Latin — for the guides, the job pages and the
future city silo. A dynamic route with zero static params also fails the export, so a new dynamic
route ships together with its first page.

---

## 5. Data flow & source of truth

```
Israeli services sites/roster/sites/betonplus.json   ← EDIT HERE for NAP/brand/schema/analytics
        │  (ops sync)
        ▼
site.config.json  (SiteManifest)                     ← never edit directly
        │
        ▼
lib/site.ts    manifest · site · services · serviceAreas · navItems · telHref · whatsappHref
        │      + faqs · owner · trustStats · processSteps · differentiators · routeUpdated
        ├── lib/seo.ts     pageMetadata() · localBusinessJsonLd() · serviceJsonLd()
        │                  · faqJsonLd() · breadcrumbJsonLd()
        ▼
app/**/page.tsx  →  components/**
```

Images have their own one-way chain (§15), and only the toolkit writes into it:

```
Media Studio/page-images   plan → prompts → Gemini → QA → finish → stage → board → install
        │
        ▼
content/images/plan.json (authored) ─► toolkit ─► content/images/manifest.json + public/images/**
        │
        ▼
lib/images.ts  (validates the manifest at module init)  ─►  components/Figure · FieldStrip · TeamTeaser · ArticleBody
```

Rule of thumb: **identity and NAP go up the chain to the roster; wording goes in `lib/site.ts`;
layout goes in components.** Copy never gets typed directly into JSX. Guides and job pages keep their
copy in their own data files (`lib/articles/`, `lib/jobs/`); business facts still come from
`lib/site.ts`.

---

## 6. RTL & localization — NON-NEGOTIABLE

- `<html lang="he-IL" dir="rtl">` is set in `app/layout.tsx`. Do not remove it.
- Israeli formats: phone as the manifest writes it — `055-6601006` (`0XX-XXXXXXX`) — currency `₪`,
  dates `dd/mm/yyyy`.
- **Logical Tailwind utilities ONLY** for horizontal spacing/positioning: `ps-*`/`pe-*`, `ms-*`/`me-*`,
  `start-*`/`end-*`, `text-start`/`text-end`, `space-x-reverse`.
  **BANNED:** `pl-* pr-* ml-* mr-* left-* right-* text-left text-right`. The only exception is a
  genuinely direction-agnostic case, which must carry an explanatory comment. `components/` and `app/`
  are currently **clean** of these — keep them that way.
- Let `dir="rtl"` mirror flex/grid — don't force `flex-row-reverse` except to wrap an LTR island.
- Latin/LTR snippets inside Hebrew (phone, email, URL, price) get isolated — use the **`.ltr` helper
  in `app/globals.css`** (`direction: ltr; unicode-bidi: isolate`) rather than repeating the
  attribute. The phone is isolated everywhere it renders as of 2026-08-17; keep any new occurrence
  isolated too.
- Hebrew punctuation: use גרש `׳` and גרשיים `״`, not straight quotes, in Hebrew abbreviations.
- Keep user-facing strings Hebrew. Don't mix languages mid-sentence.

See the `rtl-hebrew` skill for the full rule set.

---

## 7. Code style

- **TypeScript strict.** No `any` (use `unknown` + narrowing). No non-null `!` to silence the
  compiler — handle the null case.
- **RSC by default.** Add `"use client"` only for state, effects, or browser APIs. Keep client
  components small and leaf-level. Currently client: `Header`, `ContactForm` — nothing else. (The
  live surfaces' browser behaviour is the static `public/assets/live.js`, not a component — §14.)
- Imports use the `@/*` alias. No `../../..` chains.
- Tailwind utilities only, **mobile-first**. Use the `@theme` tokens (`brand`, `steel`, `cta`, `ink`,
  `muted`, `mist`, `line`, `font-heading`, `font-body`) — **never hardcode brand hex in components**.
  Repeated multi-utility patterns live as `.btn`, `.card`, `.section`, `.container-x` in the
  `@layer components` block of `app/globals.css`.
- Components PascalCase; utilities camelCase.
- Every route sets `export const dynamic = "force-static"`.

---

## 8. SEO, schema, images

- **One `<h1>` per page**, matched to search intent. Everything else `<h2>`/`<h3>`, no skipped levels.
  Currently correct on all content routes.
- **Titles:** the root `template` in `app/layout.tsx` appends `| בטון פלוס`. A page's own `title` must
  therefore **never append the brand again**. Service pages pass `absoluteTitle: true` with a
  `metaTitle` that already carries the brand — that is deliberate, and the two mechanisms must not be
  combined. **Job pages** do the opposite: their `metaTitle` is the **bare** searched phrase
  (`קידוח בטון למזגן`) and the template adds the brand — never `absoluteTitle`, never the brand in
  the data. Zero doubled-brand titles exist in the export (the historical `/about/` case was fixed
  2026-08-17 — its subject is now the bare `אודות`). See the `seo-metadata` skill.
- **Bylines:** a page shows "מאת אור שוורץ" (and `author`/`Person` in its schema) only after the
  owner has approved that page, logged in [docs/business-facts.md](docs/business-facts.md) §J. He
  agreed on 2026-10-25 to approve each page under his name and the same day reviewed every page that
  carries it — the 4 job pages (`ownerApproved: "2026-10-25"`), the 4 guides and the 5 service pages.
  Job pages and guides switch the byline with `ownerApproved`; **every new page still needs its own
  approval date**, set only after he has read that page — until then it ships with dates only. The 6
  S2 pages (built unsigned 2026-10-26) he approved on 2026-10-27, so they shipped signed (live
  2026-10-27, Pages `ab365e48`).
- **Canonicals:** self-referencing, trailing slash, emitted by `pageMetadata()` in `lib/seo.ts`. Every
  content route has one; only `/404/` and `/_not-found/` do not, which is correct.
- **JSON-LD** is built with `@ishub/site-kit/seo` via `lib/seo.ts` — `localBusinessJsonLd`,
  `serviceJsonLd`, `faqJsonLd`, `breadcrumbJsonLd`. Target graph:
  [docs/schema-graph.md](docs/schema-graph.md). `Review`/`AggregateRating` ship **only** when sourced —
  currently absent from the graph, which is correct: no sourced review exists. No `Offer` /
  `OfferCatalog` while no prices are published.
- **Images:** the brand artwork in `public/brand/`, the CSS gradient hero, and — from the first
  page-images batch on — the AI illustrations of §15 under `public/images/`. **The logo and
  favicon are the owner's own artwork (supplied 2026-10-29):** `Logo` in `components/ui.tsx` renders
  `public/brand/betonplus-logo-header.webp` (362×168 at h-14), the JSON-LD reads
  `betonplus-logo.png` / `betonplus-mark.png`, the share card embeds the PNG at build time, and
  `app/favicon.ico` + `icon.png` + `apple-icon.png` are the icons — never redraw them, never swap in
  an SVG approximation, and regenerate them only from the owner's files. There is still no
  photography of real work (owner shot lists: [docs/photo-briefs/](docs/photo-briefs/) — real photos
  would enter the same manifest as `owner-supplied` and replace renderings one for one).
  `images.unoptimized` is on and the export has no resizer, so every content image is one prepared
  file with its true `width`/`height` (CLS 0), exactly one `fetchpriority="high"` per page — the
  first content image in DOM order — and `loading="lazy"` on the rest. Every meaningful image needs
  a Hebrew `alt` of 40–160 characters; decorative gets `alt=""` via `SiteImage` `decorative`. The
  slot inventory is the `page-imagery` skill; the `image-art-director` agent authors
  `content/images/plan.json`. **Content images are AI illustrations under the site-wide note —
  never stock, never a real person other than the two consented ones, never presented as a record
  of a job, never in `og:image` or JSON-LD** ([docs/eeat-and-trust.md](docs/eeat-and-trust.md) §6,
  §15 below).

---

## 9. Build gate

```
npm run lint && npm run typecheck && npm run format:check && npm run build
```

All four must pass before any deploy (`npm run gate` runs them and `check:depth`). `npm run build`
also runs the live-kit gates (§14) in `prebuild` and `postbuild`; they fail on unapproved live
wording, so a draft can only be previewed with `LIVE_DRAFT=1 npm run build` — and a draft `out/`
must never be deployed or left as the next `out.prev/`. `postbuild` = `check-titles` →
**`check-links`** (any internal link in `out/` to a page that was not built fails the build) →
`check-live-out` → **`check-images-out`** (last, because it appends to the `.live-draft` marker; §15).
Candidate images preview with `IMAGES_DRAFT=1` (`npm run dev:images`), and such an `out/` is just as
undeployable as a `LIVE_DRAFT` one.

Then, after the build and before any deploy that adds or edits a job page:

```
npm run check:depth
```

It fails when a job page carries fewer than 600 unique-to-page words on `out/`
([docs/content-standards.md](docs/content-standards.md) §1). The `qa-build-gate` skill adds the output
assertions on `out/` (route count, unique titles, one H1, canonicals, JSON-LD presence, sitemap
parity, no fabricated reviews, no price figures, no oversized chunks).

---

## 10. Deploy — read this before shipping

**Production is Cloudflare Pages, direct upload via wrangler. Pushing to `main` deploys nothing.**
Verified from live response headers (`Server: cloudflare`, `cf-cache-status: DYNAMIC`, Cloudflare's
managed `robots.txt`) and the fleet roster (`hosting.target: cloudflare-pages`,
`pagesProject: betonplus`).

```powershell
powershell -File "c:/Users/robiu/antigravity/Projects/Israeli services sites/ops/deploy-site.ps1" -Domain betonplus.co.il -DryRun
powershell -File "c:/Users/robiu/antigravity/Projects/Israeli services sites/ops/deploy-site.ps1" -Domain betonplus.co.il -Confirm
```

The script does the drift check, busts the two staleness traps (npm caches `file:` tarballs; Next
caches under `.next/`), gates the output, preserves `out.prev/` for rollback, and logs the deploy.
**Deploying is a production mutation — always ask first.** See the `deploy-betonplus` skill. An
`out/` that carries `.live-draft` or `.images-draft` is a draft preview and is never deployed
(`deploy-site.ps1` refuses it). A deployed image file under `public/images/` is never deleted or
renamed as part of a rollback (§15): redeploy `out.prev/` or revert the manifest commit instead.

`.github/workflows/deploy.yml` is a build-gate leftover of the previous GitHub Pages host (`public/CNAME`
was deleted 2026-08-17; the old origin returns 404).

---

## 11. Commands

| Task             | Command                                                                                                                           |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Dev server       | `npm run dev`                                                                                                                     |
| Production build | `npm run build`                                                                                                                   |
| Lint             | `npm run lint`                                                                                                                    |
| Type-check       | `npm run typecheck`                                                                                                               |
| Format / check   | `npm run format` · `npm run format:check`                                                                                         |
| Job-page depth   | `npm run check:depth` (after a build)                                                                                             |
| Images           | `npm run images:check` (gate on `out/`) · `images:status` (plan vs manifest) · `dev:images` (draft preview) · `gate` (everything) |
| Sync manifest    | `ops/sync-manifest.ps1 -Domain betonplus.co.il -DryRun` / `-Confirm` (fleet hub)                                                  |

---

## 12. Scope guardrails

- Implement real UI, sections, or content only when asked. Don't opportunistically redesign.
- Don't build the location silo before its gates — a verified GBP, one real local job and ≥3
  city-specific procedures per city (roadmap Sprint 9, wave 3). Never a service × city grid.
- Don't link a page that does not exist yet, and don't write a job page for a job the owner has not
  confirmed ([docs/business-facts.md](docs/business-facts.md) §H).
- Don't add dependencies without a reason that survives "can the platform already do this?" Image
  tooling (`sharp`, Gemini, the board) lives in Media Studio; this repo only reads the manifest.
- Don't put PII in `dataLayer`.
- Cloudflare zone settings (AI crawler policy, Scrape Shield, cache rules) are **the owner's to
  change**. Document the exact toggle; never assume it was done.

---

## 13. The docs set

[docs/README.md](docs/README.md) is the index: which file owns which standard, and which agent or skill
enforces it. Start there rather than guessing.

**Registers** (what is true now): [business-facts.md](docs/business-facts.md) ·
[optimization-backlog.md](docs/optimization-backlog.md) · [competitors.md](docs/competitors.md)
(dated competitor register, query watchlist, AI probe set) · the live registers in `content/live/`
(§14) · the image manifest `content/images/manifest.json` (§15).

**Plans** (what ships when): [implementation-roadmap.md](docs/implementation-roadmap.md) (Sprint 9 =
job pages and content growth) · [content-calendar.md](docs/content-calendar.md) (page-by-page order
and gates).

**Standards** (what good means): [content-standards.md](docs/content-standards.md) ·
[keyword-map.md](docs/keyword-map.md) (§8 = the query-ownership table) ·
[keyword-universe.md](docs/keyword-universe.md) (research appendix — owns no query) ·
[schema-graph.md](docs/schema-graph.md) ·
[seo-geo-aeo-strategy.md](docs/seo-geo-aeo-strategy.md) · [eeat-and-trust.md](docs/eeat-and-trust.md) ·
[ux-cro-security.md](docs/ux-cro-security.md) ·
[performance-guidelines.md](docs/performance-guidelines.md) ·
[accessibility-and-i18n.md](docs/accessibility-and-i18n.md) ·
[mobile-ux-and-personalization.md](docs/mobile-ux-and-personalization.md) ·
[data-tracking-infrastructure.md](docs/data-tracking-infrastructure.md).

`SEO-ROADMAP.md` at the repo root is **superseded (2026-10-24)** — it describes the deleted
WordPress snapshot workflow and is kept for history only.

---

## 14. Live surfaces — the announcement bar, the seasonal card, the updates strip

Fleet live-kit (owner decision 2026-10-11; canonical in `../3locksmiths.co.il/fleet/live-kit/`, see
its README); the wording was approved by the owner on 2026-10-12. Every page carries a thin
announcement bar above the sticky header (in flow, **not** sticky) whose line is chosen before first
paint by the Israeli calendar — memorial days and fasts silence it, Shabbat and chag silence the
seasonal lines — and by the fleet status switch (`https://imgquarry.com/status/fleet.json`: quiet /
reduced / off; the `reduced` wartime line ״פועלים בכפוף להנחיות פיקוד העורף״ is confirmed for this
business, owner 2026-10-12). One seasonal card (a native `<dialog>`, the pilot's rules: 2nd page or
20 s + scroll, never from search, once per 14 days, never on calm or no-card pages, never while a
form field has focus or the mobile menu / services dropdown is open — and at any hour outside
Shabbat, chag and memorial days, the owner's fleet decision of 2026-10-12). The homepage shows an
updates strip after the trust bar; it hides itself 45 days after the newest item. The owner shipped
it as is on 2026-10-12 with no new item, so from 31/10/2026 it stays hidden until a newer real item
is added.

- **Edit here:** `content/live/_campaigns.mjs` (lines, windows, the card) and
  `content/live/_updates.mjs` — wording only from sentences the site already shows, each quoted in
  `source` (`lib/articles/<slug>.ts — ״…״` must link to `/guides/<slug>/`; the gate checks it);
  nothing 🔶, no hours or availability (the business is not open 24/7), no shelter wording. Calm /
  no-card pages and this site's own ⛔ claim stems: `live.config.mjs`. Both registers need the
  owner's `approved: "YYYY-MM-DD — who, how"`, or the build fails (`LIVE_DRAFT=1 npm run build`
  previews a draft locally only — never deploy that output). Both carry it since 2026-10-12 (fleet
  wording sign-off page, fingerprint `27c8a0cb72c2`); any wording change needs a new approval.
- **This is the one exception to §5's "wording goes in `lib/site.ts`"** — the registers are fleet
  data checked by their own gates. The markup comes from `lib/live/render.mjs` through
  `components/live/Live.tsx` (server components; no new client component — the behaviour is the
  static `public/assets/live.js`, so §7's list of client components is unchanged).
- **Never edit:** `lib/live/**`, `scripts/live/**`, `public/assets/live.js`,
  `content/live/_calendar*.json`, `live-kit.lock.json` — byte-locked kit copies;
  `scripts/live/check-live-copy.mjs` fails the build if they change. Fix the kit upstream and re-sync.
- **Wiring:** `<LiveHead/>` first in the explicit `<head>` (before GTM), `<LiveTopBar/>` between the
  skip link and `<Header/>`, `<LiveDialogs/>` last in `<body>`, `suppressHydrationWarning` on
  `<html>`, `<LiveUpdates/>` after `<TrustBar/>` on the homepage. `--live-*` colours (the card's
  buttons are the site's own amber and WhatsApp pairs — kept by the owner 2026-10-12 — with dark
  `--live-call-ink` / `--live-wa-ink`) and the 992–1023 px override (the mobile layout runs to Tailwind `lg`: the bar's
  phone rule and the card's place above the sticky call bar) at the end of `app/globals.css`.
  `data-live-block` on the open mobile nav and the open services dropdown (`components/Header.tsx`).
  The 404 marks itself calm — `<div data-live-calm-page hidden />` in `app/not-found.tsx` — since no
  path in `live.config.mjs` can name it.
- **Gates:** `prebuild` = check-live-copy → check-live-register → check-live-schedule;
  `postbuild` = check-titles → check-live-out (the built pages must carry exactly what the registers
  say). The orphan recipes in the `qa-build-gate` and `internal-linking` skills strip the bar and the
  cards as chrome. `.github/workflows/remind.yml` checks production weekly and pushes the owner an
  ntfy message only when THIS site needs something (switch unreadable from this origin, deploy
  drift, a stale updates strip, the seasonal runway); the fleet-wide items — the switch's mode,
  quiet days, the calendar's end — come once from the 3locksmiths reminder. It fails red on GitHub
  without the `NTFY_TOPIC` secret. CI (`deploy.yml`) runs the same prebuild, so it fails on any
  register without the owner's stamp (both carry it since 2026-10-12).
- **Popups:** `docs/mobile-ux-and-personalization.md` §3 forbade modals; the card is the owner's
  2026-10-11 fleet override, recorded there with what still holds and with the owner's 2026-10-12
  answers (any hour outside Shabbat, chag and memorial days; the site's own button colours).
- **Before the first deploy (owner)** — order and commands: the kit README, "Before a site's first
  deploy". Done: ✅ the wording approved 2026-10-12 (both registers stamped); ✅ the kit re-synced
  from committed 3locksmiths `cf3a5460aa8b` (`live-kit.lock.json` names the commit, no `+dirty`).
  Still to do: add the three origins (apex, www, `.pages.dev`) to the status switch's CORS list —
  without it a phone visitor sees a seasonal bar open and then close (measured CLS 0.038 with an
  800 ms switch answer), every 5 minutes, and the card never opens; widen the GTM trigger
  `CE - popup events (3locksmiths)` — owner decision 2026-10-12: ONE shared trigger for the whole
  fleet, its hostname condition matching every fleet site, plus the GA4 custom dimensions
  `surface` / `variant` / `method` (`docs/data-tracking-infrastructure.md` §3); set `NTFY_TOPIC`.

---

## 15. Page images — AI illustrations under one note

**Owner decision 2026-10-29 (the user, in chat).** Every content page carries **two or more**
realistic, Gemini-made images of concrete cutting and drilling — jobs done, jobs in progress, with the
owner, with the technician, with both, or with nobody — in the look of a phone snapshot (trust over
resolution), each one checked for plausibility, captioned in Hebrew, watermarked with the logo
bottom-right, and **approved on the local site before anything goes live**. This replaces the earlier
"real photographs only" rule for page imagery. The honesty rule did not go away; it moved from the
pixels to the words (below).

### What the images are — and are not

- **Illustrations, never evidence.** One site-wide Hebrew note says so, in three places: a footer line
  on every page (`data-images-notice="footer"`, linking to `/gallery/`), a line under the team figure
  on `/about/` (`"about"`), and the intro of `/gallery/` (`"gallery"`). The texts live in
  `content/images/notice.json` (exported as `imagesNote` from `lib/site.ts`), the owner approved them
  with the prompt digest, and the build gate compares the built HTML to them **verbatim** — a wording
  change needs a new approval. The footer line appears on every page exactly when a rendering is
  approved, so the site reads as before until the first batch ships. There is no per-image label.
- **The words around a picture never claim a record.** Alt text (40–160 characters) and captions
  describe only what is visible. No specific job, city or area name, date, customer, count, rating,
  price, warranty, duration, and no size with a unit (ס״מ, מ״מ, אינץ׳, מ״ר, ק״ג, קוטר + digits). No
  "הדמיה" or "AI" inside an alt (the note carries that), no ASCII quote touching Hebrew. The rules are
  in `scripts/images/lib/manifest-rules.mjs`, shared by `lib/images.ts` (throws at module init) and
  the postbuild gate.
- **Never** a rendering in `og:image`, in JSON-LD (`image`, `ImageObject`, `Review`) or on a Google
  Business Profile; never a stock photograph; never a person other than the two below; never a
  customer, a certificate, a rating, a before/after split or a readable character in frame (the NO
  TEXT block names every machine blank); never a ממ״ד frame that shows more than drilling or implies
  a passage product (business-facts §H, the 2026-10-26 watch row).

### The people

- **אור שוורץ** (owner) — stays named as today (byline, `Person`, `/about/`). **אביעד** (technician) —
  face shown, **first name only, and only in captions or notes on `/about/`**; never a surname; no
  caption on another page names him (a manifest rule: a caption may name the technician only when
  every placement of its entry is `/about/`). No other person is used. The two other portrait sets
  the owner supplied (איציק מלכי, אלי שמשון) are **not used**.
- The reference portraits and the emblem file live in `Media Studio/page-images/refs/betonplus/`
  (gitignored, never copied into this repo) with the consent record `CONSENT.md` (Hebrew; the user
  relayed both consents in chat on 2026-10-29). Signed copies are an open owner item:
  [docs/business-facts.md](docs/business-facts.md) §K. Revocation = swap, not delete: a people-free
  twin at the same dimensions under a new slug, the old entry retired.
- **The company emblem** — the round blade-and-copper-plus mark, text-free — sits small on the left
  chest of the technician's grey polo in about **half** of the frames with a person, alternating
  within each service. It is sent to the model as its own reference image and checked by the judges
  (`badge-mismatch` is a hard reject). The lettered logo is never drawn on clothing.

### The slots — 28 content routes, 56 renders, every route ≥ 2 images counting reuse

`/privacy/`, `/accessibility/`, `/thank-you/` and the 404 carry none. Ratios are layout decisions:
nothing crops, **4:3 scenes, 3:2 details**, one ratio per row. The slot ids are in `lib/images.ts`.

| Route                       | Slots (ratio · size class)                                                                                                               |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                         | `strip-1..3` 4:3 tile (`FieldStrip band`, under the hero) · `team` 3:2 half (`TeamTeaser`; the same entry serves `/about/`, `/contact/`) |
| `/services/`                | `pair-1..2` 4:3 half after the answer block                                                                                              |
| 5 pillars                   | `main` 4:3 large (under the answer) · `detail` 3:2 half (after «ציוד ושיטת העבודה») · `work` 3:2 half (after «איך אנחנו עובדים»)         |
| 7 jobs                      | `main` 4:3 half (under the answer, `ArticleBody route leadSlot="main"`) · `detail` 3:2 half (a `figure` block in the data file)          |
| `/guides/` + 7 guides       | cards show the 480×360 thumbnail derived from each guide's `lead` · `lead` 4:3 half · `mid` = a reuse placed by a `figure` block         |
| `/about/`                   | `team` (reuse) with the about note · `story` 4:3 half inside the owner card · `work` 3:2 half after «איך עבודה מתנהלת אצלנו»             |
| `/contact/` · `/pricing/`   | `main` 3:2 + `team` reuse below the form · `survey` + `layers` 3:2                                                                       |
| `/faq/` · `/service-areas/` | `strip-1..2` reuse of two pillar mains · `strip-1..3` 4:3 tile — building-stock archetypes, never a city                                 |
| `/gallery/`                 | `generated-1..18`: 6 made for it + 12 reuse (the pillar and job mains), each with a caption and a link to the page it illustrates        |

### Rendering rules

- **`components/Figure.tsx` is the only way** a content image renders (through the kit's `SiteImage`):
  a plain `<img>` with its true `width`/`height`, no `next/image`, no srcset (the export has no
  resizer). Page code never writes an `<img>` for a content image.
- **Exactly one `fetchpriority="high"` per image-bearing page — the first content image in DOM
  order — and `loading="lazy"` on every other.** Pages compute it from what actually renders
  (`leadSlotOf`, `stripShown`, `ArticleBody`'s `firstFigure`), so a rejected `main` never leaves a page
  with two eager images or none.
- Article and job data files place detail/reuse images with `{ kind: "figure", slot }` blocks
  (`lib/articles/types.ts`); the lead sits under the `answer` block (`ArticleBody route leadSlot`).
  A slot with no approved image renders nothing, so every page reads correctly with zero images.
- Logical Tailwind utilities only (§6), tokens not hex (§7), server components only (§7).
- Budgets: large ≤ 200 KB, half ≤ 170 KB, tile ≤ 120 KB, thumb ≤ 45 KB; a page ≤ 600 KB of images
  (`/gallery/` ≤ 2 MB, `gates.pageBudgets`); `out/images/` ≤ 12 MB.

### The pipeline (skill `page-images-pipeline`; toolkit `Media Studio/page-images/`)

`onboard → refs → doctor → plan lint → brief → digest → the owner's yes in chat → approve → generate →
qa → alt → finish → stage → review (board on :4310 + this site's draft preview) → install → gate →
deploy (ask first)`.

- `content/images/plan.json` is authored here (agent `image-art-director`): one entry per render slot
  with an English `subject`, the Hebrew `context` quoted from the page, `people`, `badge`, `phase`,
  `differentiateFrom`; the toolkit only reads it. `npm run images:status` prints plan vs manifest.
- The prompt files in Media Studio are the approval unit: the owner approves a **digest** (the
  prompts, the people, the three Hebrew notes, the cap); nothing is generated before `approve` stamps
  it, and every paid call is written to the ledger first. Spend cap **US$60**.
- Every frame passes deterministic checks and two vision judges (Claude and Gemini) with **strict
  mode**: any hard code from either judge blocks it (wrong kit, a breaker, dry sparks, a second
  person, a face that is not the consented person, readable text or a brand, a drawn logo, a wrong
  chest emblem, missing eye or ear protection with a running blade, an unsupported bearing opening).
  The agent `image-qa-reviewer` is the read-only second opinion before the owner's board session.
- **Preview first:** `npm run dev:images` (or `IMAGES_DRAFT=1 npm run build`) renders candidates from
  `public/images/_candidates/` with a "טיוטה" badge. Such a build writes `out/.images-draft` **and**
  appends to `out/.live-draft`, so `deploy-site.ps1` refuses it; a production build prunes
  `_candidates/` from `out/`. The owner approves on the board; `install` copies the approved files to
  `public/images/<group>/<slug>.webp` and writes the manifest.
- After `install`: flip `gates.minPerContentPage` to 2, bump `routeUpdated` and each job/guide
  `dateModified` for the pages that gained images (and `ACCESSIBILITY_UPDATED`), run `npm run gate`,
  then deploy only when the owner says so.

### The gate — `scripts/images/check-images-out.mjs` (postbuild, last)

Fails the build on: a manifest that breaks `manifest-rules.mjs`; an approved file missing from
`public/` or `out/` or differing from its recorded dimensions, bytes or sha256; a candidate in a
production export; any file under `out/images/` the manifest does not vouch for; an `<img>` without
numeric `width`/`height` or a non-empty alt; more or fewer than one priority image, or a priority
image that is not the first; a page over its byte budget; a page under `minPerContentPage`; a
rendered alt or caption that breaks the text rules; a placement that does not render, or an image that
renders without a placement; an `/images/` path inside JSON-LD or `og:image`; a disclosure marker
missing, doubled or not word-for-word `notice.json`. It prints a coverage table per route.

### Operating rules

- **Never delete a deployed image file.** Replace = install the new file at a **new slug**, set
  `retired: "YYYY-MM-DD"` on the old entry, keep the old file ≥ 60 days, then remove both in one
  commit. A rollback redeploys `out.prev/` or reverts the manifest commit.
- Never edit `content/images/manifest.json` or `public/images/**` by hand; never commit
  `public/images/_candidates/` or anything under `assets/images/` except its README.
- Never invent a caption's claim: the writer is Claude, the validator is code, and the reviewer is
  the owner — if a caption states a fact, it is wrong.
- Real phone photos from the owner would enter the same manifest as `owner-supplied` and replace
  renderings one for one; the shot lists stay in [docs/photo-briefs/](docs/photo-briefs/).
- Open items: signed consent copies (business-facts §K); the hub's `deploy-site.ps1` words the
  refusal as "LIVE_DRAFT" for an images draft too.
