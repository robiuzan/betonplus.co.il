---
name: schema-structured-data
description: Emit the JSON-LD graph with the lib/seo.ts wrappers over @ishub/site-kit/seo — GeneralContractor from the manifest, Service per service page, BreadcrumbList on every nested route, FAQPage matched to visible FAQs, no Offer/OfferCatalog (the site publishes no prices), WebSite on the homepage, and Review/AggregateRating only when genuinely sourced. Use when wiring or auditing structured data, or before a Rich Results Test. Triggers: "add schema", "JSON-LD", "BreadcrumbList", "structured data", "rich results", "Offer".
---

# Structured data

Target graph: `docs/schema-graph.md`. This skill is how to emit it.

## The builders

```ts
import { pageMetadata, serviceJsonLd, faqJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
```

`lib/seo.ts` wraps `@ishub/site-kit/seo` and injects the manifest, so you never pass business facts by
hand. `components/JsonLd.tsx` renders one or many nodes:

```tsx
<JsonLd
  data={[
    serviceJsonLd(svc.slug) ?? {},
    breadcrumbJsonLd([
      { name: "שירותים", path: "/services/" },
      { name: svc.title, path: `/services/${svc.slug}/` },
    ]),
  ]}
/>
```

The site-wide `GeneralContractor` node is emitted once in `app/layout.tsx` — never repeat it on a page.

**Never hand-assemble a node the builders cover, and never hardcode a value the manifest carries.**

## What's already right — don't regress it

- The site-wide `GeneralContractor` node from the manifest (layout), the `WebSite` node on `/`, and
  page-type nodes everywhere: `CollectionPage` (`/services/`, `/service-areas/`, `/guides/`),
  `AboutPage` (`/about/`, with the owner's `Person` `#owner`), `ContactPage` (`/contact/`),
  `WebPage` with `dateModified` on the service pages.
- All 5 service pages emit `Service` + `WebPage` (`author: {@id #owner}` + the `Person` node on the
  same page, matching the visible `<Byline>`) + `BreadcrumbList` + their own `FAQPage`.
- Every article emits `Article` (publisher, dates from the article's own fields) + `BreadcrumbList` +
  `FAQPage` derived from its `faq` block (`lib/articles`); `author` on the `Article` and the `Person`
  node only when `ownerApproved` is set (since 2026-10-26) — all 7 guides carry both: the first 4
  approved 2026-10-25, the 3 S2 guides (`exterior-wall-permit`, `mamad-drilling`, `noise-hours`,
  built unsigned 2026-10-26) on 2026-10-27.
- Every **job page** (`/services/<pillar>/<job>/`, `lib/jobs`, since 2026-10-24) emits:
  - `Service` via `jobServiceJsonLd(job, path)` — the kit's `serviceJsonLd` with an explicit
    absolute `url` (the canonical), `provider` → the business `@id`;
  - `WebPage` via `webPageJsonLd(path, …, { author: approved, dateModified: job.dateModified })` —
    `PageNodeOptions.dateModified` lets the job's own date drive the node, the visible `עודכן:` line
    and the sitemap `<lastmod>`;
  - `personJsonLd()` **only when `ownerApproved` is set** — the same condition that shows the byline
    and adds `author`. It is set only after the owner has read and approved that page
    (business-facts §J). The 4 S1 job pages were approved 2026-10-25 and the 3 S2 job pages
    (`core-drilling/mamad`, `dryer-vent`, `range-hood`, built unsigned 2026-10-26) on 2026-10-27,
    so all 7 emit `author` + `Person`; a new, unapproved job page carries dates and no author;
  - `BreadcrumbList` with 4 items (בית › שירותים › pillar › job), from the same array `PageHero` renders;
  - `FAQPage` from `jobFaq(job)` — the job's single `faq` block, rendered visibly by `<Faq>`.
- `BreadcrumbList` on every nested route (29 of 30 content routes; the homepage correctly does not).
  `/gallery/` is a `CollectionPage` + `BreadcrumbList` with **no image node**: renderings never enter
  JSON-LD (no `image`, `ImageObject` or `thumbnailUrl`), and `og:image` stays the build-time share card.
  `breadcrumbJsonLd()` prepends בית itself, because `PageHero` renders that crumb outside the
  `crumbs` prop — the two surfaces cannot drift.
- `FAQPage` on exactly the routes that own a distinct Q&A set — **20**: `/faq/` (15 questions since
  2026-10-24), the 5 service pages, the 7 articles, the 7 job pages. **Not** on `/` or `/pricing/` —
  removed 2026-09-01 because three URLs marking up the same six Q&As competed for one entity.
- **The "מקורות" list adds no node.** `components/SourcesList.tsx` renders a page's official sources
  and the "מידע כללי ולא ייעוץ משפטי, נכון ל-…" line as visible HTML only. Don't invent `citation` or
  `isBasedOn` markup for it without a decision recorded in `docs/schema-graph.md`.
- No `Review` or `AggregateRating` anywhere. This is correct and load-bearing — see the gating rules.

## The gaps

| Route     | Missing                                                                         | Backlog |
| --------- | ------------------------------------------------------------------------------- | ------- |
| site-wide | `sameAs` is `[]` — needs the Google Business Profile URL in the roster          | §4.5    |
| site-wide | `Review`/`AggregateRating` — only after real, publicly verifiable reviews exist | §7      |

**`OfferCatalog` / `Offer` is not a gap — it is not planned.** The owner decided on 2026-10-22 that
the site publishes no price figures (`docs/business-facts.md` §C); `priceFrom` and its helpers were
deleted 2026-10-24, and `/pricing/` is now a cost-factors page with nothing an `Offer` could match.
Never add price markup. The business node's `priceRange: "₪₪"` comes from the roster manifest — a
price-level symbol, not a figure; any change to it is a roster decision, not a page edit.

## Per route type

| Route                     | Emit                                                                                                                                         |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                       | `GeneralContractor` (layout) + `WebSite` — no `FAQPage` (owned by `/faq/`)                                                                   |
| `/services/{slug}/`       | `Service` + `WebPage`(author, dateModified) + `Person` + `BreadcrumbList` + `FAQPage`                                                        |
| `/services/{slug}/{job}/` | `Service` (absolute `url`) + `WebPage`(dateModified; author only if approved) + `Person` only if approved + `BreadcrumbList` (4) + `FAQPage` |
| `/services/`              | `CollectionPage` + `BreadcrumbList`                                                                                                          |
| `/pricing/`               | `WebPage` + `BreadcrumbList` — no `FAQPage` (since 2026-09-01), no `Offer`/`OfferCatalog` (no prices)                                        |
| `/faq/`                   | `FAQPage` (15 visible questions) + `BreadcrumbList`                                                                                          |
| `/guides/`                | `CollectionPage` + `BreadcrumbList`                                                                                                          |
| `/guides/{slug}/`         | `Article` (author only if approved) + `Person` only if approved + `BreadcrumbList` + `FAQPage` from the `faq` block                          |
| `/service-areas/`         | `CollectionPage` + `BreadcrumbList`                                                                                                          |
| `/about/` `/contact/`     | `AboutPage` / `ContactPage` + `BreadcrumbList`                                                                                               |
| `/locations/{slug}/`      | `Service` with `areaServed` + `BreadcrumbList` (silo not built)                                                                              |

## Location pages, when the silo is built

⚠️ **The builders can't express this yet.** The kit is
`serviceJsonLd(m, { name, description?, slug?, url? })` — it derives `serviceType` from `name` and
hardcodes `areaServed` from `m.schema.areaServed` as an `AdministrativeArea`
(`@ishub/site-kit/src/seo/index.ts:118-134`); `serviceJsonLd()` in `lib/seo.ts` narrows it to a single `slug` string.
A per-city `areaServed` means **extending the kit first** — not hand-assembling a node around it.
Target once extended:

```ts
serviceJsonLd(manifest, {
  name: `ניסור וקידוח בטון ב${loc.prefixed}`,
  areaServed: { "@type": loc.kind === "region" ? "AdministrativeArea" : "City", name: loc.name },
});
```

`גוש דן` and `השרון` are regions — typing a region as a `City` is a factual error in the graph.

**Never emit a `GeneralContractor`/`LocalBusiness` node per location.** One operation means one node.
Fourteen of them would imply fourteen premises that don't exist and is a recognised local-spam pattern.

## The gating rules — correctness, not preference

1. **`Review` / `AggregateRating` ship only with a verifiable public source.** This is not theoretical
   here: three **invented** testimonials once shipped on this site and were removed 2026-08-17
   (backlog §7.1). Marking up anything like them would convert a content problem into a
   structured-data policy violation and a Rich Results failure. Do not add the markup — not even to
   "test it". Real reviews first (see `docs/business-facts.md` §B), schema after.
2. **Schema must match visible content.** A `FAQPage` question not rendered on the page is a
   violation. There is no visible price anywhere, so there is no `Offer`, `price` or
   `priceSpecification` anywhere. `author` appears only where the byline is visible. Never mark up
   hidden content.
3. **`FAQPage` only where FAQs are visible.** `/`, `/faq/` and `/pricing/` all render the full `faqs`
   array unconditionally, so all three _qualify_ — but since 2026-09-01 only `/faq/` emits it, because
   three URLs marking up the same six Q&As competed for one entity. One `FAQPage` per distinct Q&A set. If `components/Faq.tsx` ever becomes a conditionally
   rendering accordion, the markup stops qualifying — keep the answers in the DOM.
4. **No dangling `@id`s.** `serviceJsonLd` wires `provider` to the business `@id`; don't invent refs.
5. **`foundingDate` follows `foundedYear` — and is absent.** The roster set `foundedYear` to `null` on
   2026-10-25 (the owner said the 2005 claim is not true) and the sync carried it to
   `site.config.json`, so the kit omits `foundingDate`. Never add it back by hand, never infer it from
   copy; it returns only if the owner supplies a true year, recorded in business-facts §A and the
   roster first.
6. **One business node, site-wide.** It lives in `app/layout.tsx`. Pages add nodes; they never repeat it.

## Missing business fields and what blocks each

`sameAs` (empty), `geo`, `hasMap`, `aggregateRating`, `founder`, `streetAddress` — all blocked on
`docs/business-facts.md`. Add the row; don't fill the value. And they belong in the **roster manifest**
(`Israeli services sites/roster/sites/betonplus.json`), never in `site.config.json` directly.

## Checklist

- [ ] Every nested route emits `BreadcrumbList` built from the same array the UI renders.
- [ ] Every `FAQPage` question is visible on the page.
- [ ] `author` on a `WebPage`/`Article` node only where a visible byline names the same person, with the `Person` node emitted on that page — on job pages and guides only once `ownerApproved` is set.
- [ ] Job pages: `Service` with the absolute canonical `url`, `dateModified` from the job, a 4-item `BreadcrumbList`.
- [ ] No `Offer`, `OfferCatalog`, `price` or `priceSpecification` anywhere.
- [ ] No `Review` or `AggregateRating` without a public source URL.
- [ ] The business node appears exactly once, from the layout.
- [ ] `@id`s match the canonical.

## Verify

```bash
grep -rL 'application/ld+json' out --include=index.html          # pages with no schema
grep -rl 'BreadcrumbList' out --include=index.html | wc -l       # expect 28
grep -rl 'FAQPage' out --include=index.html | wc -l              # expect 20 — never / or /pricing/
grep -rl 'aggregateRating\|"@type": *"Review"' out --include=index.html   # expect none
grep -rlE 'OfferCatalog|"@type":"Offer"|priceSpecification' out --include=index.html  # expect none
diff <(grep -rlF 'href="/about/">אור שוורץ</a>' out --include=index.html | sort) \
     <(grep -rlF '"author":{"@id"' out --include=index.html | sort)   # expect no output
```

(Before the job pages are in the export the counts are 18 and 10; with only the four S1 job pages and
four guides, 22 and 14.)

Then run Google's Rich Results Test on one URL per route type. Zero errors is the bar.
