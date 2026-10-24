---
name: internal-linking
description: Build the link mesh on betonplus — the relatedServices adjacency map, the header services dropdown that puts every service one hop from every page, the deliberately unlinked service-area chips, service↔location cross-links once the silo exists, maintaining 2–3 contextual in-copy links per depth entry, breadcrumbs matched to BreadcrumbList, and a zero-orphan check. Use when wiring related links, fixing orphans, or auditing navigation. Triggers: "internal linking", "orphan pages", "navigation", "related links", "footer links", "breadcrumbs".
---

# Internal linking

Twenty-three content routes, a healthy skeleton, zero orphans, and — since Sprint 2 (2026-08-31) — a
real first layer of connective tissue: every service one hop from every page, an adjacency map for
related services, and links inside the copy. Since 2026-10-24 a second layer hangs under the pillars:
the **job pages** and their link mesh (§8). What remains is maintenance, and the silo.

## Current state (backlog §9)

| Item                             | Detail                                                                                                                |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| ✅ Zero orphans                  | every emitted content route has an inbound internal link                                                              |
| ✅ No dead links                 | `scripts/check-links.mjs` (postbuild) fails the build on any internal link to a page that is not in the export        |
| ✅ Breadcrumbs                   | render **and** emit `BreadcrumbList` from the same crumb data on every nested route (22 routes; 4 items on job pages) |
| ✅ Header + footer               | 8 nav items reach every static page; the footer lists all 5 services and every job page ("עבודות נפוצות")             |
| ✅ Header reaches every service  | services dropdown (desktop) + inline list under שירותים (mobile) — every service is one hop from every page           |
| ✅ Related services by relevance | `relatedServices` adjacency map in `lib/site.ts`, read by `app/services/[slug]/page.tsx`                              |
| ✅ Contextual in-copy links      | per-service "קשור לנושא" blocks (`serviceDepth[slug].links`); prose links on `/faq/`, `/service-areas/`, `/contact/`  |
| ✅ Job mesh                      | pillar ↔ job, job ↔ sibling jobs, job ↔ guides, `/services/` hub, home row, footer — all derived from `jobs[]` (§8)   |
| ⚠️ Service-area chips            | 14 chips, deliberately unlinked until the silo exists; the section carries an onward link to `/service-areas/`        |
| ❌ Service ↔ location            | no silo exists yet                                                                                                    |

## 1. Relevance-based related services — done

The old `slice(0, 3)` handed all internal equity to whichever services came first in the array.
`app/services/[slug]/page.tsx` now reads the explicit adjacency map in `lib/site.ts`:

```ts
export const relatedServices: Record<string, readonly string[]> = {
  "wall-sawing": ["core-drilling", "demolition", "floor-ceiling-sawing"],
  "core-drilling": ["wall-sawing", "floor-ceiling-sawing", "wire-saw"],
  "floor-ceiling-sawing": ["wall-sawing", "wire-saw", "demolition"],
  "wire-saw": ["demolition", "floor-ceiling-sawing", "core-drilling"],
  demolition: ["wire-saw", "wall-sawing", "floor-ceiling-sawing"],
};
```

A new service goes in on **both sides** of each edge (`/new-service`). With five services the
difference in reach is small; the difference in _relevance_ is not — a visitor on the wire-saw page
is far likelier to want הריסה מבוקרת than a generic next card.

## 2. The service-area chips

`/service-areas/` renders the 14 `serviceAreas` entries (grouped via `serviceAreaGroups`) as plain,
unlinked chips — deliberately: `slug` is reserved for `/locations/[city]/` and nothing may link to it
until that route exists. Two honest options:

- **Build the silo** (`/new-city`) and link each chip to its page — but only after the service pages
  clear the depth bar — both now done (depth in wave 2, coverage 2026-08-30). See `/local-seo-il` §5–§6.
- **Until then** — the current state — they stay plain text, and the page carries a real
  introduction (answer block + logistics) that links contextually into the service pages, `/faq/`
  and `/pricing/` instead.

What you must not do is link 14 chips to 14 thin pages generated from a template. That is the doorway
pattern, and the penalty lands on the domain.

## 3. Service ↔ location cross-links (when the silo lands)

The single biggest missing edge once locations exist. On each **service** page, link 4–6 areas chosen
by proximity to the core service area, not by array order. On each **location** page, render the full
service list plus 2–4 **nearby locations** driven by a `nearby?: readonly string[]` field chosen by
real geographic adjacency. The edge is bidirectional — a one-way `nearby` link is a modelling error.

## 4. Contextual in-copy links — maintain them

The first layer exists: each `serviceDepth[slug].links` entry renders a "קשור לנושא" block with
descriptive Hebrew anchors, and `/faq/`, `/service-areas/` and `/contact/` link from inside their
prose. The rule from here: **every depth entry keeps 2–3 links inside the copy** (`/new-service`),
and the moment the silo exists, each service links to its areas and each area page back to the
services (§3).

- ✅ `<Link href="/services/core-drilling/">קידוח ליבות למעבר צנרת</Link>`
- ❌ "לחצו כאן", "למידע נוסף", a bare URL

Anchor text is a ranking signal, and it is the cheapest one on this list.

## 5. Header reach — done, and the lesson

`components/Header.tsx` has a services disclosure on the שירותים item (a desktop dropdown; an inline
list under שירותים in the mobile menu), so every service is one hop from every page. It is
keyboard-operable — `aria-expanded`, `aria-controls`, Escape closes and returns focus to the trigger,
click-outside dismisses — and the state lives in the same `"use client"` leaf as the mobile toggle.

The lesson worth keeping: **the dropdown is always rendered and toggled with `hidden`**, never mounted
on open. Behind `{servicesOpen && …}` the five links were absent from the static export entirely —
the SEO half of the task silently not happening. Verify any change to it by grepping `out/`:

```bash
grep -c 'href="/services/wire-saw/"' out/pricing/index.html   # must be ≥ 1 on every route
```

## 6. Breadcrumbs

`components/PageHero.tsx` renders the visible trail and the page feeds **the same crumb array** to
`breadcrumbJsonLd()`. That coupling is why the markup and the graph can't drift here. Preserve it in
every new page — see `/schema-structured-data`.

## 7. Hub pages

`/services/` and `/service-areas/` are the natural hubs. `/services/` is a grid; `/service-areas/` is a
chip list. Give each a real intro that links contextually into its children — for `/services/`, help
the reader choose between ניסור and קידוח; for `/service-areas/`, say something true about working
across גוש דן. Since 2026-10-24 `/services/` also lists each pillar's jobs under it ("עבודות נפוצות:").

## 8. The job-page mesh

Job pages (`/services/<pillar>/<job>/`, `lib/jobs/`) are deep pages, so their equity has to be
carried in deliberately. Every edge below is derived from the `jobs[]` registry — adding a job wires
all of them; none is hand-maintained:

| Edge                    | Where                                                                                                                 |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------- |
| pillar → its jobs       | "עבודות נפוצות" cards on the pillar (`jobsForService`), in the static HTML; only pillars that have jobs               |
| job → pillar            | the 4-item breadcrumb, the "חלק מהשירות" line under the byline, the "השירות המלא" sidebar card, and ≥1 in-copy anchor |
| job ↔ sibling jobs      | "עבודות קשורות" cards from `relatedJobs` — set it on **both** jobs                                                    |
| job → guides            | "מדריכים בנושא" in the sidebar, from `relatedGuides` (1–3)                                                            |
| guide → jobs (reverse)  | "עבודות קשורות" on the guide, from `jobsForGuide` — appears automatically when a job lists the guide                  |
| `/services/` hub → jobs | the job list under each pillar card                                                                                   |
| home → jobs             | the "עבודות נפוצות" link row in `ServicesGrid`                                                                        |
| footer → jobs           | the "עבודות נפוצות" column, every page                                                                                |
| sitemap                 | `app/sitemap.ts`, `<lastmod>` from the job's own `dateModified`                                                       |

Rules:

- **Link only to pages that exist.** `lib/jobs/index.ts` fails the build if a job's in-copy link,
  related job or related guide does not resolve, and `check-links` fails it for every other surface.
  Plan links for a page that is not built yet in the brief — add them in the commit that ships it.
- **One URL owns each query** (`docs/keyword-map.md`). A job page links **up** to its pillar with the
  pillar's head term and the pillar links **down** with the job's searched phrase; never anchor a
  link to a sibling with the phrase this page owns.
- In-copy job links use `paragraphLinks` blocks with descriptive Hebrew anchors and the trailing
  slash (`/services/core-drilling/air-conditioner/`), never "לחצו כאן".
- Frozen sentences (CLAUDE.md §14) are never split by a link — add the link in a new sentence beside
  them (the core-drilling FAQ's two frozen sentences get their job link **after** them).

## Zero-orphan check

```bash
find out -name index.html | sed 's|^out||; s|index.html$||' | sort > /tmp/routes.txt
# Strip the live surfaces first (CLAUDE.md §14): the announcement bar and the seasonal cards are
# on every page, so their links are chrome — counted, they would hide a real orphan.
find out -name index.html -print0 \
  | xargs -0 perl -0777 -ne 's/<div class="live-topbar".*?<\/div><\/div>//gs; s/<div class="live-dialogs".*?<\/dialog><\/div>//gs; print' \
  | grep -o 'href="/[^"]*"' | sed 's|href="||; s|"$||' | sort -u > /tmp/linked.txt
comm -23 /tmp/routes.txt /tmp/linked.txt
```

Currently prints only `/404/`, `/_not-found/` and `/thank-you/` (form-navigation only, by design),
which is correct. **Target: nothing else ever.**

## Checklist

- [ ] Related services come from `relatedServices`, with the new slug on both sides of each edge.
- [ ] Every chip or card either links somewhere real or is honestly plain text.
- [ ] Every depth entry carries 2–3 contextual in-copy links with descriptive anchors.
- [ ] Header service links present in the static HTML of every route (grep `out/`).
- [ ] Breadcrumbs render **and** emit `BreadcrumbList` from the same array.
- [ ] Every job page: linked from its pillar, the hub, the home row and the footer; links up to its
      pillar, to 2–3 siblings and 1–3 guides; the guides link back.
- [ ] `npm run build` passes — the job registry and `check-links` found no link to an unbuilt page.
- [ ] The orphan check returns nothing beyond `/404/`, `/_not-found/` and `/thank-you/`.

## Gotchas

- All internal links need the trailing slash (`trailingSlash: true`), or they 301 and waste a hop.
- Adding links to a thin page doesn't fix the thin page. Depth first (`/new-service`), then the mesh.
- Use `next/link` for internal routes; a bare `<a href="/…">` costs a full page load.
