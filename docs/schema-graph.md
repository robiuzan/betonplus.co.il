# Schema graph — target JSON-LD

What the structured data on betonplus.co.il should be. The `schema-structured-data` skill is how to
emit it; the `schema-auditor` agent validates the export against this file.

All nodes are built with `@ishub/site-kit/seo` through the thin wrappers in `lib/seo.ts`
(`localBusinessJsonLd`, `serviceJsonLd`, `jobServiceJsonLd`, `faqJsonLd`, `breadcrumbJsonLd`, plus the
page-node builders `webPageJsonLd` / `collectionPageJsonLd` / `aboutPageJsonLd` / `contactPageJsonLd`
and `articleJsonLd`). Per-page nodes are rendered
by `components/JsonLd.tsx`; the **site-wide business node is rendered inline in `app/layout.tsx:35,66`**
with its own escaped `<script>`, not through that component. **Never hand-assemble a node the builders
cover.**

---

## 1. `@id` scheme

**The `@id`s in the export today** (verified on `out/` 2026-10-24): `#business` — which the kit
hardcodes as `` `${m.url}/#business` `` (`@ishub/site-kit/src/seo/index.ts:98`) — `#website`, `#owner`
(the `Person`), `<canonical>#page` on every page-type node (`WebPage` on the service pages,
`CollectionPage` on `/services/`, `/service-areas/` and `/guides/`, `AboutPage`, `ContactPage`; the job
pages add a `WebPage` each) and `<canonical>#article` on the articles (seven on the 2026-10-26
build). `Service`, `FAQPage` and
`BreadcrumbList` nodes carry no `@id` at all.

The two rows marked _target_ below are not built. Adopting them means extending the kit builders —
don't hand-assemble `@id`s per page to fake it.

```
https://betonplus.co.il/#business                     the business node (site-wide)
https://betonplus.co.il/#website                      WebSite
https://betonplus.co.il/#owner                        Person — אור שוורץ
https://betonplus.co.il/services/wall-sawing/#page    page-type node
https://betonplus.co.il/guides/<slug>/#article        Article
https://betonplus.co.il/services/wall-sawing/#service target — Service has no @id yet
https://betonplus.co.il/pricing/#breadcrumb           target — BreadcrumbList has no @id yet
```

`@id`s use the same percent-escaped form as the canonical and the sitemap `<loc>`. Betonplus's routes
are ASCII, so escaping is a non-issue here — but keep the property if a Hebrew route is ever added.

---

## 2. Node per route type

| Route                         | Emit                                                                                                                                                                                                           | Today                                                                                                                                                                                                                                                                                              |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                           | `GeneralContractor` + `WebSite`                                                                                                                                                                                | ✅ both (WebSite added 2026-08-17). `FAQPage` removed 2026-09-01 — never re-add it here (backlog §4.2)                                                                                                                                                                                             |
| `/services/{slug}/`           | `Service` + `WebPage` (`author`, `dateModified`) + `Person` + `BreadcrumbList` + `FAQPage`                                                                                                                     | ✅ all five (per-service FAQPage 2026-08-17, author 2026-09-06)                                                                                                                                                                                                                                    |
| `/services/{slug}/{job}/`     | `Service` (kit builder, explicit absolute `url`) + `WebPage` (`dateModified` from the job; `author` only once `ownerApproved` is set) + `Person` (only when approved) + `BreadcrumbList` (4 items) + `FAQPage` | 🟡 7 pages on branch `seo-job-pages-wave-1`, not deployed. All 7 owner-approved (`ownerApproved`) → `author` + `Person` on each: the 4 S1 pages (built 2026-10-24) on 2026-10-25, the 3 S2 pages (`core-drilling/mamad`, `dryer-vent`, `range-hood`, built unsigned 2026-10-26) on 2026-10-27 (§7) |
| `/services/`                  | `CollectionPage` + `BreadcrumbList`                                                                                                                                                                            | ✅ both (2026-08-25)                                                                                                                                                                                                                                                                               |
| `/pricing/`                   | `BreadcrumbList`                                                                                                                                                                                               | ✅. `OfferCatalog` **not planned** — no prices are published (owner decision 2026-10-22, backlog §4.3). `FAQPage` removed 2026-09-01                                                                                                                                                               |
| `/faq/`                       | `FAQPage` + `BreadcrumbList`                                                                                                                                                                                   | ✅ both                                                                                                                                                                                                                                                                                            |
| `/service-areas/`             | `CollectionPage` + `BreadcrumbList`                                                                                                                                                                            | ✅ both (2026-08-25)                                                                                                                                                                                                                                                                               |
| `/about/`                     | `AboutPage` + `Person` + `BreadcrumbList`                                                                                                                                                                      | ✅ all three                                                                                                                                                                                                                                                                                       |
| `/contact/`                   | `ContactPage` + `BreadcrumbList`                                                                                                                                                                               | ✅ both (2026-08-25)                                                                                                                                                                                                                                                                               |
| `/reviews/`                   | — route **removed 2026-08-17** (fabricated testimonials); 301 via `public/_redirects`                                                                                                                          | ✅ gone; still **never** `Review`/`AggregateRating` without a source (§4)                                                                                                                                                                                                                          |
| `/thank-you/`                 | nothing — noindex conversion page                                                                                                                                                                              | ✅ intentionally bare                                                                                                                                                                                                                                                                              |
| `/privacy/` `/accessibility/` | `BreadcrumbList`                                                                                                                                                                                               | ✅                                                                                                                                                                                                                                                                                                 |
| `/locations/{slug}/` (wave 3) | `Service` + `areaServed` + `BreadcrumbList`                                                                                                                                                                    | — silo doesn't exist (gated — roadmap Sprint 9)                                                                                                                                                                                                                                                    |
| `/guides/`                    | `CollectionPage` + `BreadcrumbList`                                                                                                                                                                            | ✅ both (2026-09-06)                                                                                                                                                                                                                                                                               |
| `/guides/{slug}/`             | `Article` (`author` only once `ownerApproved` is set) + `Person` (only when approved) + `BreadcrumbList` + `FAQPage` (from the `faq` block)                                                                    | ✅ 4 shipped 2026-09-06 (`articleJsonLd()` in `lib/seo.ts`), owner-approved 2026-10-25 → `author` + `Person`. 🟡 3 S2 guides built unsigned 2026-10-26, not deployed, owner-approved 2026-10-27 → `author` + `Person`                                                                              |

**Counts.** Verified on the export on disk 2026-10-26 (the S2 build, 7 job pages + 7 guides): 33 HTML
files (27 with the four S1 job pages alone, 23 before them), 29 sitemap URLs, 30 routes with an H1
(29 indexable + `/thank-you/`), `BreadcrumbList` on **28** (every content route except `/` and
`/thank-you/`) — **and with `/gallery/` (2026-10-29): 34 HTML files, 30 sitemap URLs, 31 routes with an
H1, `BreadcrumbList` on 29, an image in none** (`/gallery/` is a `CollectionPage` + `BreadcrumbList`;
a rendering never enters the graph — no `image`, no `ImageObject` — and `og:image` stays the share
card). `FAQPage` on **20** (`/faq/` + 5 pillars + 7 guides + 7 jobs — never `/` or
`/pricing/`), `Article` on 7, `Service` on 12 (5 pillars + 7 jobs). Since the owner approved the six
S2 pages on 2026-10-27, every bylined page is signed: `Person` (`#owner`) on **20** (the 19 signed
pages — 5 pillars, 7 guides, 7 jobs — plus `/about/`) and `author` on **19** (`Article.author` on
the 7 guides, `WebPage.author` on the 5 pillars and 7 jobs); the 2026-10-26 build, with the S2 pages
unsigned, had 14 and 13. Before the job route (2026-10-24):
20 routes (19 indexable + `/thank-you/`), `BreadcrumbList` on 18, `FAQPage` on 10, 19 sitemap URLs;
with the four S1 job pages: 23 sitemap URLs, `BreadcrumbList` on 22, `FAQPage` on 14. Re-count with
§8 after every batch of new pages.

`CollectionPage` / `AboutPage` / `ContactPage` shipped 2026-08-25 (backlog §4.4). `OfferCatalog` is
not planned while no prices are published — the owner decided on 2026-10-22 that the site shows no
price figures ([business-facts.md](business-facts.md) §C). It returns only with a new owner decision.

---

## 3. The business node

`@type: GeneralContractor` (a `LocalBusiness` subtype), sourced from the manifest — never hardcoded.

| Field                       | Source                                                                                                                       | State                                                       |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `name`, `url`               | `brandName`, `url`                                                                                                           | ✅                                                          |
| `telephone`                 | `contact.phoneE164`                                                                                                          | ✅                                                          |
| `email`                     | `contact.email`                                                                                                              | ✅                                                          |
| `image`, `logo`             | `public/brand/betonplus-logo.png` (1200×557) and `betonplus-mark.png` (512²) via `lib/seo.ts` — the owner's logo, 2026-10-29 | ✅                                                          |
| `priceRange`                | `schema.priceRange` (`₪₪`)                                                                                                   | ✅                                                          |
| `areaServed`                | `schema.areaServed`                                                                                                          | ✅ but contradicts the FAQ — business-facts §E              |
| `openingHoursSpecification` | `schema.openingHours`                                                                                                        | ✅                                                          |
| `address`                   | region only (`מרכז`, `IL`)                                                                                                   | ⚠️ no `streetAddress`/`postalCode`                          |
| `foundingDate`              | `foundedYear: null` (2026-10-25)                                                                                             | ✅ correctly absent — 2005 was not true (business-facts §A) |
| `sameAs`                    | `schema.sameAs: []`                                                                                                          | ❌ empty — nothing corroborates the entity                  |
| `geo`, `hasMap`             | —                                                                                                                            | ❌ absent                                                   |
| `aggregateRating`           | —                                                                                                                            | ✅ correctly absent — see §4                                |

A `PostalAddress` with only `addressRegion` and `addressCountry` is valid, and for a mobile trade with
no walk-in premises it may be deliberate. But **an empty `sameAs` plus no `geo` means there is nothing
anywhere that corroborates this business exists** — that is a local-SEO and an AEO problem at once.
Route both to [business-facts.md](business-facts.md), don't invent values.

---

## 4. Gating rules — correctness, not preference

1. **`Review` / `AggregateRating` ship only with a verifiable public source.** Correctly absent from
   the graph today. **This is load-bearing here:** the three invented testimonials this site once
   rendered were removed 2026-08-17 — marking up anything like them would convert a content problem
   into a structured-data policy violation and a Rich Results failure. Do not do it — not even "to
   test the markup". Real reviews first (a GBP is the realistic source), schema after. See
   [business-facts.md](business-facts.md) §B.
2. **Schema must match visible content.** A `FAQPage` question not rendered on the page is a violation.
   No `Offer` or `OfferCatalog` while the site publishes no price (owner decision 2026-10-22); if a
   figure ever returns by a new owner decision, an `Offer` price must equal the visible figure. Never
   mark up hidden content.
3. **`FAQPage` only where FAQs are visible, and one URL per Q&A set.** It ships on `/faq/`, the five
   pillars, each guide and each job page — each with its own visible set, derived from the same
   data that renders it. `/` and `/pricing/` stay unmarked since 2026-09-01 (backlog §4.2): marking up
   the same questions on three URLs made them compete for one entity. Keep the unconditional rendering
   in `components/Faq.tsx` — an accordion that conditionally renders would disqualify the markup.
4. **One business node, site-wide.** When the location silo is built, **never emit a `LocalBusiness`
   per city** — one operation means one node. Locations get `Service` + `areaServed`.
5. **No dangling `@id`s.** `serviceJsonLd` wires `provider` to the business `@id`; don't invent refs.
6. **`foundingDate` follows `foundedYear`.** Since 2026-10-25 the roster has `foundedYear: null` — the
   owner said the 2005 claim is not true — so the field is absent, correctly. It is never inferred from
   copy, and it returns only if the owner supplies a true year, recorded in business-facts §A and the
   roster first.
7. **`author` follows the visible byline.** A page carries `author` → `#owner` and the `Person` node
   only when it renders "מאת אור שוורץ" — and since 2026-10-24 a new page renders it only after the
   owner has approved that page ([business-facts.md](business-facts.md) §J). On job pages — and on
   guides since 2026-10-26 — one field, `ownerApproved`, switches the byline, `author` and `Person`
   together, so they cannot disagree. The owner agreed on 2026-10-25 (Q9) to approve each page under
   his name and reviewed the four S1 job pages and the four guides that day, so all eight carry
   `ownerApproved: "2026-10-25"`. The six S2 pages (three jobs, three guides), built unsigned
   2026-10-26, carry `ownerApproved: "2026-10-27"`, the day he approved them. A **new** page gets
   `ownerApproved` only with its own dated approval.

---

## 5. Location-page schema (when the silo is built)

⚠️ **The current builders cannot express this yet.** The kit's signature is
`serviceJsonLd(m, { name, description?, slug?, url? })` — it derives `serviceType` from `name` and
hardcodes `areaServed` to `{ "@type": "AdministrativeArea", name: m.schema.areaServed }`
(`@ishub/site-kit/src/seo/index.ts:118-134`). The local wrapper narrows it further to
`serviceJsonLd(slug: string)` (`lib/seo.ts:71-79`).

So a per-city `areaServed` — and the `City` vs `AdministrativeArea` distinction — requires **extending
the kit builder first**, not hand-assembling a node around it. Target shape once extended:

```ts
serviceJsonLd(manifest, {
  name: `ניסור וקידוח בטון ב${city.prefixed}`,
  areaServed: { "@type": city.kind === "region" ? "AdministrativeArea" : "City", name: city.name },
});
```

`גוש דן` and `השרון` are regions, not cities — typing a region as a `City` is a factual error in the
graph. Add `kind` and `prefixed` to the location entries before building the silo (`/new-city`).

---

## 6. Article schema (shipped 2026-09-06)

`Article` with `headline`, `description`, `image`, `datePublished`, `dateModified`, `author`
(`@id` → `#owner`, a `Person` with a **real** name — only once `ownerApproved` is set), `publisher` (`@id` → `#business`),
`mainEntityOfPage`. Plus `BreadcrumbList` (`בית › מדריכים › {title}`) and `FAQPage` derived from the
article's own FAQ block, so the schema cannot drift from the copy.

The author is אור שוורץ, the owner (business-facts §A). He agreed on 2026-10-25 to approve each page
under his name (Q9) and reviewed the four guides that existed the same day (business-facts §J). A new
article is signed only after its own logged approval and ships `Article` without `author` and no
`Person` until then — as the three S2 guides did from their build on 2026-10-26 until he approved
them on 2026-10-27. Never invent a byline.

---

## 7. Job-page schema (built 2026-10-24 and 2026-10-26, not deployed)

`app/services/[slug]/[job]/page.tsx` emits, per job:

- **`Service`** via `jobServiceJsonLd()` — the kit's `serviceJsonLd` with `name` = the job title and
  `url` passed **explicitly as an absolute URL**: the kit builds `url` from a slug as
  `/services/<slug>/`, which is wrong one level down. Same `provider` (`#business`) and `areaServed`
  as every other `Service` node.
- **`WebPage`** via `webPageJsonLd(path, …, { author, dateModified })` — `dateModified` from the
  job's own field (`PageNodeOptions.dateModified`), the same date the visible line and the sitemap
  use. `author` only when `ownerApproved` is set (the 4 S1 pages since 2026-10-25, the 3 S2 pages
  since 2026-10-27).
- **`Person`** (`#owner`) — only when `ownerApproved` is set, so the `author` reference resolves
  in-page.
- **`BreadcrumbList`** — 4 items: בית › שירותים › the pillar › the job, matching the visible trail.
- **`FAQPage`** — from the job's single `faq` block, which also renders the visible FAQ.

No `Offer`, no `Review`, no `HowTo`. A `VideoObject` is planned only once the owner supplies real
job videos (none exist).

---

## 8. Verification

```bash
# every deep page carries JSON-LD
grep -rL 'application/ld+json' out --include=index.html

# breadcrumbs everywhere they should be — expect 29 with seven job pages, seven guides and /gallery/
# (28 before /gallery/, 22 with the four S1 job pages, 18 before them): every content route except / and /thank-you/
grep -rl 'BreadcrumbList' out --include=index.html | wc -l

# FAQPage — expect 20: /faq/ + 5 pillars + 7 guides + 7 jobs; never / or /pricing/
grep -rl '"FAQPage"' out --include=index.html | wc -l

# job pages: 4 breadcrumb items each (expect 4 per file)
for f in out/services/*/*/index.html; do echo "$f $(grep -o '"@type":"ListItem"' "$f" | wc -l)"; done

# no price markup — expect no output
grep -rl 'OfferCatalog\|"@type":"Offer"' out --include=index.html

# nothing fabricated — expect no output
grep -rl 'aggregateRating\|"@type": *"Review"' out --include=index.html
```

Then run Google's Rich Results Test on one URL per route type. **Zero errors is the bar.**
