---
name: betonplus-architecture
description: Start-here orientation for betonplus.co.il — the roster → site.config.json → lib/site.ts → routes data flow, the file map, static-export constraints (no headers, redirects, middleware or API routes), Next 16's Promise params, the npm scripts, and the deploy truth. Use at the start of any task in this repo, or when unsure where content, routes, metadata or business facts come from. Triggers: "where does X live", "how is this site built", "orient me", "architecture", "why is this not working in production".
user-invocable: true
---

# betonplus.co.il architecture

בטון פלוס — diamond concrete cutting, coring and controlled demolition, גוש דן והמרכז. Hebrew RTL
marketing site, 29 indexable routes (+ a noindex `/thank-you/`) — 9 static pages, the `/guides/` hub
and its 7 guides, 5 service pillars and, since 2026-10-24, 7 job pages under them (S2 added three
guides and three jobs on 2026-10-26, not deployed) — Next.js 16 App Router compiled to static HTML. Read this before changing anything.

## The thing that will confuse you first

This repo **used to** contain two sites. The original project was a strict 1:1 WordPress→Next port;
that approach was abandoned for the brief-driven build (`brief.md`, commit "Build brief-driven
betonplus marketing site"), and the migration machinery — `scripts/*.mjs`, `content/site.json`,
`lib/content.ts`, `lib/wp.ts`, `lib/enrich/`, `app/enrich.css`, `SiteFrame`/`SiteAssets`/`ThemeScripts`,
the `snapshot`/`enrich` npm scripts and five dependencies — was **deleted 2026-08-31 in `58d0749`**
(Sprint 2). Any reference to it you still meet is stale; see `/legacy-wordpress-layer`.

**`lib/site.ts` is the content source for the site's facts and shared copy.** `lib/` holds `site.ts`
(manifest facade + every shared Hebrew string), `seo.ts` (metadata + JSON-LD builders), `articles/`
(the guides as typed blocks), `jobs/` (the job pages as typed blocks, with a registry that validates
itself at build time) and `live/` (the byte-locked live-kit, CLAUDE.md §14).

## The stack, and what it forbids

Next **16.2.9** · React **19** · TypeScript strict (**`noUncheckedIndexedAccess` is NOT on**) ·
Tailwind **v4** (CSS-first `@theme` in `app/globals.css` — **there is no `tailwind.config.ts`**; the
full framework including preflight is imported) · icons from the hand-rolled inline-SVG set in
`components/Icon.tsx`, keyed by the `IconName` union in `lib/site.ts` (no icon library) ·
`@ishub/site-kit` (vendored tarball, ships raw TS, hence `transpilePackages`). Runtime dependencies
are exactly `next`, `react`, `react-dom` and the kit.

```ts
// next.config.ts
output: "export",       trailingSlash: true,
images: { unoptimized: true },
transpilePackages: ["@ishub/site-kit"],
```

`output: "export"` **forbids** `headers()`, `redirects()`, `rewrites()`, middleware, API routes, ISR
and server actions. Response headers come from `public/_headers` at the Cloudflare edge (HSTS,
X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, report-only CSP — **live**) and
redirects from `public/_redirects` (`/reviews/` → `/` 301, plus exact 301s for six old WordPress
URLs, 2026-10-24). If a task seems to need one of the forbidden APIs, the answer is at the edge, not
in Next (`/web-security-headers`).

**Next 16 specifics.** `params` is a `Promise` — `const { slug } = await params` in both
`generateMetadata` and the page component. Every route sets `export const dynamic = "force-static"`.
Read `node_modules/next/dist/docs/` before touching routing, metadata or image APIs (`/nextjs-app-router`).

## Data flow — the thing to internalise

```
Israeli services sites/roster/sites/betonplus.json   ← EDIT HERE for NAP, brand, schema, analytics
        │  (ops sync)
        ▼
site.config.json          SiteManifest              ← NEVER edit directly
        │
        ▼
lib/site.ts    manifest · site · services[5] · serviceDepth · relatedServices · serviceAreas[14]
        │      serviceAreaGroups · navItems · staticRoutes[10] · routeUpdated · owner · faqs
        │      telHref · whatsappHref · whatsappHrefFor() · hoursLines · pricingBasis · trustStats …
        ├─► lib/articles/   the 7 guides (typed blocks) + registry
        ├─► lib/jobs/       the 7 job pages (typed blocks) + registry, validated at build time
        ├─► lib/seo.ts   pageMetadata() · localBusinessJsonLd() · personJsonLd() · serviceJsonLd()
        │                jobServiceJsonLd() · articleJsonLd() · faqJsonLd() · breadcrumbJsonLd()
        │                webPage/collectionPage/aboutPage/contactPageJsonLd() · webSiteJsonLd()
        │                (over @ishub/site-kit/seo)
        ▼
app/**/page.tsx  →  components/**
```

**No prices.** The owner decided on 2026-10-22 that the site publishes no price figures;
`priceFrom` and the `priceOf`/`priceLabel`/`priceAmount` helpers were deleted 2026-10-24 and
`/pricing/` explains what drives the cost (`pricingBasis`, in words — the core-drilling row states the
owner-confirmed terms "per hole, no minimum" since 2026-10-25; the rest are trade practice). Removal
of the cut concrete is **not included on every job** — `pricingExtra`, not `pricingIncluded`.

**Identity and NAP go up to the roster. Wording goes in `lib/site.ts`. Layout goes in components.**
A phone number or service name typed into a component is a bug.

## File map

```
app/         layout.tsx (explicit <head> for GTM, LocalBusiness JSON-LD, lang/dir) · page.tsx
             services/page.tsx · services/[slug]/page.tsx · services/[slug]/[job]/page.tsx
             guides/page.tsx · guides/[slug]/page.tsx · pricing/ service-areas/ about/ faq/
             contact/ privacy/ accessibility/ · thank-you/ (noindex) · not-found.tsx (Hebrew 404)
             sitemap.ts · robots.ts · opengraph-image.tsx (embeds the owner's logo PNG at build time)
             favicon.ico · icon.png · apple-icon.png (the owner's mark) · globals.css (.ltr helper)
components/  ui.tsx (Section, SectionHeading, Button, Logo) · Header (client) · Footer · FloatingCTA
             PageHero · CtaBanner · ContactSection · ContactForm (client) · Hero · TrustBar
             ServicesGrid · WhyUs · ProcessSteps · Faq · ServiceAreasSection · CompareTable
             Hours (LTR-isolated time ranges) · Byline (author + dates) · Icon · JsonLd
             ArticleBody (typed-block renderer) · ServiceCtaCard (quote card, ctaPrefix)
             JobQuoteChecklist · SourcesList · live/Live.tsx
lib/         site.ts ⭐ · seo.ts ⭐ · articles/ · jobs/ · live/ (byte-locked)
scripts/     check-titles.mjs + check-links.mjs (postbuild) · check-depth.mjs (npm run check:depth)
             · live/ (the live-kit gates, byte-locked)
public/      _headers · _redirects · llms.txt · brand/ (the owner's logo: -header.webp, .png, mark.png) · assets/live.js
docs/        the acceptance bars (see below)
```

## Routes

| Route                                                                                                             | Source                                                  | Count |
| ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ----- |
| `/`                                                                                                               | `app/page.tsx`                                          | 1     |
| `/services/{slug}/`                                                                                               | `app/services/[slug]/page.tsx`                          | 5     |
| `/services/{slug}/{job}/`                                                                                         | `app/services/[slug]/[job]/page.tsx` ← `lib/jobs/`      | 7     |
| `/services/` `/pricing/` `/service-areas/` `/about/` `/faq/` `/contact/` `/privacy/` `/accessibility/` `/guides/` | own dirs under `app/` — with `/`, the 10 `staticRoutes` | 9     |
| `/guides/{slug}/`                                                                                                 | `app/guides/[slug]/page.tsx` ← `lib/articles/`          | 7     |
| `/thank-you/`                                                                                                     | `app/thank-you/page.tsx` — noindex, not in the sitemap  | 1     |
| `/404/` `/_not-found/`                                                                                            | `app/not-found.tsx`                                     | —     |
| `/sitemap.xml` `/robots.txt` `/opengraph-image`                                                                   | `app/sitemap.ts` `robots.ts` `opengraph-image.tsx`      | —     |

**29 sitemap URLs** (`staticRoutes` 10 + 5 services + 7 guides + 7 jobs, derived in
`app/sitemap.ts`; 19 before the job pages, 23 before S2) and **30 routes with an H1** (those 29 +
`/thank-you/`); the export holds 32 `index.html` files (33 `.html` with `out/404.html`). All emitted slugs are ASCII — Next 16.2.9's static export
aborts on a Hebrew dynamic param. `/reviews/` was removed 2026-08-17 (fabricated testimonials) —
there is no `reviews` export and no `Reviews` component. **There is no location silo** —
`serviceAreas` is a typed `ServiceArea[]` (`slug`, `name`, `kind`, `prefixed`) rendered as
deliberately unlinked chips; its `slug` values must become ASCII before `/locations/[city]/` exists.
That is the biggest structural gap left (`/local-seo-il`, `/new-city`).

## The two metadata mechanisms

`app/layout.tsx` sets `title.template = "%s | בטון פלוס"`. Static pages, guides and job pages pass a
bare subject to `pageMetadata()` and let the template append the brand. **Service pages pass
`absoluteTitle: true`**
with a `metaTitle` that already carries the brand. Both are correct; mixing them produces a doubled
suffix — which `scripts/check-titles.mjs` now catches at `postbuild`. See `/seo-metadata`.

## What `@ishub/site-kit` gives you

| Subpath        | Symbols                                                                       | Used here                                                          |
| -------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| root           | `telHref`, `whatsappHref`, `ogImageMeta`, `SiteManifest`                      | yes, via `lib/site.ts` / `app/layout.tsx`                          |
| `./seo`        | `localBusinessJsonLd`, `serviceJsonLd`, `faqJsonLd`, `breadcrumbJsonLd`       | yes, via `lib/seo.ts`                                              |
| `./analytics`  | `gtmHeadSnippet`, `gtmNoScriptSrc`, `trackEvent`                              | yes                                                                |
| `./media`      | `mediaUrl`, `srcsetFor`, `preloadPropsFor`                                    | **unused** — see `/performance-web-vitals`                         |
| `./components` | `SiteImage` (a plain `<img>` for a local path; the srcset needs a media host) | yes — through `components/Figure.tsx` (page images, CLAUDE.md §15) |

The page-type nodes (`WebSite`, `Person`, `WebPage`…) have no kit builder and are hand-assembled in
`lib/seo.ts`.

## Commands

```
npm run dev · build (prebuild: live-kit gates → next build → postbuild: check-titles, check-links,
check-live-out) · check:depth (job pages ≥600 unique words, after a build) · lint · typecheck
· format · format:check
```

Build gate: `npm run lint && npm run typecheck && npm run format:check && npm run build`.

## Deploy

**Cloudflare Pages, direct upload via wrangler (`ops/deploy-site.ps1`). Pushing to `main` deploys
nothing.** `.github/workflows/deploy.yml` is build-gate CI only; the GitHub Pages origin is dead
(404) and `public/CNAME` is gone. See `/deploy-betonplus`.

## Where to go next

`/seo-metadata` · `/schema-structured-data` · `/rtl-hebrew` · `/local-seo-il` · `/new-service` ·
`/new-city` · `/qa-build-gate` · `/deploy-betonplus`. The acceptance bars live in `docs/`:
`optimization-backlog.md`, `content-standards.md`, `keyword-map.md`, `schema-graph.md`,
`business-facts.md`.
