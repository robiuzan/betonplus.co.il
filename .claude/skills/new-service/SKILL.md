---
name: new-service
description: Add or deepen a service page the data-driven way — append to services in lib/site.ts with a valid IconName and add the serviceDepth entry (answer block, depth blocks, per-service FAQs, contextual links) the page template already renders, so the route, the services grid, the header dropdown, the pricing table, the form select, cross-links, schema and the sitemap update automatically. Use when adding a service or retrofitting one of the 5 thin service pages. Triggers: "add a service", "new service page", "deepen the service copy", "per-service FAQ", "service page is thin".
---

# Add or deepen a service page

**State as of 2026-08-17:** all 5 service pages clear the 450 floor (456–574 unique-to-page words)
through the **`serviceDepth` map** in `lib/site.ts` — answer block, intro, included/excluded, method,
site impact, a קונסטרוקטור note, 3–4 FAQs (→ `FAQPage`) and descriptive contextual links. The page
template in `app/services/[slug]/page.tsx` renders all of it when a `serviceDepth[slug]` entry
exists, and falls back to the old bullets-only layout when it doesn't.

**A new service therefore needs TWO entries: one in `services` and one in `serviceDepth`.** A service
without a depth entry ships thin and fails `docs/content-standards.md` §1 — the build won't warn you.

## The data model

```ts
// lib/site.ts — what exists today
export interface Service {
  slug: string;
  icon: IconName; // must be a member of the IconName union — components/Icon.tsx keys off it
  title: string;
  teaser: string; // one-liner for cards
  description: string; // the page hero lead
  audience: string;
  bullets: string[];
  process: string[];
  metaTitle: string; // ⚠️ already contains "| בטון פלוס" — the page uses absoluteTitle: true
  metaDescription: string;
}
```

```ts
// lib/site.ts — the depth layer, a SEPARATE map keyed by slug (shipped 2026-08-17)
export interface ServiceDepth {
  answer: Faq; // 40–60 words, the AEO answer block — rendered first under a question-form h2
  intro: string[]; // 2–3 paragraphs of genuine substance
  included: string[]; // what's in — replaces the card-level `bullets` on the page
  excluded: string[]; // what's out, and who owns it (engineer / contractor / client)
  method: string; // equipment, substrate, wet vs dry, and why for this job
  siteImpact: string; // noise, dust, water, weight, neighbours, occupied buildings
  structural: string; // when a קונסטרוקטור must sign off — never imply it can be skipped
  faqs: Faq[]; // 3–5 service-specific Q/A → FAQPage on this route
  links: ContextLink[]; // 2–3 descriptive-anchor links to related routes
}
export const serviceDepth: Record<string, ServiceDepth> = { "wall-sawing": { … }, … };
```

Also add the new slug to **`relatedServices`** (the adjacency map) on both sides of each edge, and a
**`pricingBasis[slug]`** entry — one line on how the trade commonly prices this kind of work, in
words (`/pricing/` shows "לפי היקף העבודה" when it is missing). Only drilling has an owner-confirmed
unit (per hole, no minimum — 2026-10-25), stated as "אצלנו: מחיר לכל קידוח, ללא מינימום הזמנה"; any
other service stays in trade wording until the owner names its unit.

**There is no price field.** `priceFrom` and the `priceOf`/`priceLabel`/`priceAmount` helpers were
deleted 2026-10-24: the owner decided on 2026-10-22 that the site publishes no price figures
(`docs/business-facts.md` §C). Don't add one back.

`icon` must be one of the `IconName` union members (`saw`, `drill`, `layers`, `wire`, `demolition`, …)
— `components/Icon.tsx` is keyed by it and TypeScript will surface a miss at compile time.

## The depth bar

450 unique words, and the doorway test applies here too: **swap the service name — does the page still
read correctly?** If yes, it isn't a service page, it's a template.

What actually creates depth in this trade (and what competitors' pages usually lack):

- **Substrate and thickness** — plain vs reinforced concrete, block, stone; what changes at 20 cm vs
  40 cm; what dense rebar does to the time and to the price (in words — never a figure).
- **Equipment choice and why** — the threshold where a disc saw stops being viable and a wire saw
  starts; when core drilling beats sawing.
- **Wet vs dry** — what water the job needs, where it goes, and what the customer must prepare.
- **What's included and excluded** — scaffolding, waste removal, making good, permits. **Removal of
  the cut concrete off site is not included on every job** (owner, 2026-10-25, Q12): it goes first in
  `excluded` as "פינוי הבטון שנחתך מהאתר — לא כלול בכל עבודה; נקבע בהצעת המחיר", never in `included`,
  and never "פינוי כלול" in a bullet, process step or meta description. Taking the cut piece out of
  the wall is part of the cut and may be described.
- **Site impact** — decibels, dust containment, working hours in an occupied building, what the
  neighbours will notice.
- **Structural honesty** — when a קונסטרוקטור approval is required. Saying so plainly is both correct
  and disproportionately trusted; implying it can be skipped is a liability.
- **Failure modes** — cutting into rebar, hitting a live conduit, corner cracking at an opening.

## Steps

1. Add or edit the entry in `services` (`lib/site.ts`). Array order drives the grid, the `/pricing/`
   cost-factors table, the header dropdown and the footer column; related services come from
   `relatedServices`, not array order.
2. Fill the depth fields above. **`answer` first**, then the substance.
3. Add 3–5 service-specific `faqs`. These become a `FAQPage` on the route
   (`/schema-structured-data`).
4. No template change needed — `app/services/[slug]/page.tsx` renders every block once
   `serviceDepth[slug]` exists. Order: byline → answer block → intro → "עבודות נפוצות" (only when the
   pillar has job pages) → what's included/excluded → method → site impact → structural note →
   process → audience → guides → "קשור לנושא" links → FAQ → related services → CTA. The sidebar is
   `ServiceCtaCard` with
   `ctaPrefix="sidebar"` — no price block.
5. Add the slug to `relatedServices` on both sides of each edge (`/internal-linking` §1) and 2–3
   contextual in-copy `links`.
6. Metadata per `docs/keyword-map.md` §3 — `metaTitle` carries the brand and the page passes
   `absoluteTitle: true`. **Don't mix that with the layout template** (`/seo-metadata`) — the
   `postbuild` title guard fails the build if you do.
7. Confirm `Service` + `WebPage` (with `author`) + `Person` + `BreadcrumbList` + the new `FAQPage`
   are emitted, and date the route in `routeUpdated`.
8. **Images (CLAUDE.md §15):** a new pillar needs three slots in `content/images/plan.json` —
   `main` (4:3 large, under the answer, the page's priority image), `detail` (3:2, after the method
   paragraph) and `work` (3:2, after the process list) — and the page template already renders them
   (`imageFor`, `leadSlotOf`). Brief them with `image-art-director`, run `page-images-pipeline`, and
   add a `TRADE:<slug>` block to `Media Studio\sites\betonplus\style.md` (the toolkit's `doctor`
   fails without one). The page reads correctly without images until they are approved.
9. `npm run lint && npm run typecheck && npm run format:check && npm run build`, then verify the route
   in `out/` **and** in `out/sitemap.xml`.

## What follows automatically

`generateStaticParams` picks up the route · the header services dropdown · `ServicesGrid` on `/` and
`/services/` · the footer service column · the `/pricing/` table row · the `ContactForm` service
`<select>` · `app/sitemap.ts` (service URLs are derived from `services`). **Not** automatic:
`serviceDepth`, `relatedServices`, `pricingBasis` and `routeUpdated` — each needs its own entry.

## Checklist

- [ ] Valid `IconName`; entry complete.
- [ ] ≥450 unique words of genuine substance.
- [ ] Opens with a 40–60 word answer block under a question-form `<h2>`.
- [ ] `included` / `excluded` present — no shared bullets across services.
- [ ] 3–5 service-specific FAQs, all rendered on the page.
- [ ] No price figure anywhere; a `pricingBasis[slug]` line in words.
- [ ] Passes the service-name substitution test.
- [ ] `Service` + `BreadcrumbList` + `FAQPage` emitted.
- [ ] Present in `out/` and `out/sitemap.xml`.
- [ ] `main` / `detail` / `work` planned and a `TRADE:<slug>` style block written.

## Gotchas

- `params` is a `Promise` in Next 16 — `const { slug } = await params` in both `generateMetadata` and
  the component. The existing route does this; don't regress it.
- A new service means a new row appears on `/pricing/` automatically — give it a `pricingBasis` line
  (how the trade commonly prices it, no "we" until the owner names his unit for that work, no figure;
  drilling's "per hole, no minimum" is the one confirmed "we" line).
- Never invent thicknesses, durations, decibel figures, insurance terms or prices. Unverified →
  `// 🔶 confirm` + a row in `docs/business-facts.md`. Prices are not 🔶 — they stay out.
- Five services with genuine depth beat eight that paraphrase each other. `wall-sawing` and
  `floor-ceiling-sawing` already overlap and need differentiating, not company. A **job** people
  search for ("פתיחת דלת בקיר בטון") is usually a job page under an existing pillar, not a sixth
  service — see below.

## Job pages (sub-services)

A job page is one real job under its pillar: `/services/<pillar>/<job>/` — seven are built: four
since 2026-10-24 (S1, signed 2026-10-25: `wall-sawing/door-opening`, `wall-sawing/window-opening`,
`core-drilling/air-conditioner`, `demolition/wall-removal`) and three since 2026-10-26 (S2, built
unsigned, signed 2026-10-27: `core-drilling/mamad`, `core-drilling/dryer-vent`, `core-drilling/range-hood`); none deployed yet. The demand behind them is Google autocomplete (he/IL) — research
2026-10-22/24 with the WebSearch tool and Google autocomplete, not a Google.co.il SERP, so no
volumes and no rankings are claimed. The page H1 is the searched phrase; the page **owns** that query
in the `docs/keyword-map.md` ownership table.

**The machinery** (all of it exists — a new job is data, not code):

- `lib/jobs/types.ts` — the `Job` shape: `pillar`, `slug`, `title` (the H1 = the searched phrase),
  `metaTitle` (**bare** — the layout template appends the brand; job pages do not use
  `absoluteTitle`), `metaDescription`, `lead`, `cardTeaser`, `whatsappText`, `datePublished`,
  `dateModified`, `ownerApproved?`, `blocks` (the guide block model), `quoteChecklist`,
  `priceFactors`, `sources?`, `relatedJobs`, `relatedGuides`.
- `lib/jobs/index.ts` — the `jobs[]` registry plus helpers (`jobPath`, `jobsForService`,
  `jobsForGuide`, `jobFaq`, `jobWhatsappHref`). It **validates itself at build time** and throws on
  an unknown pillar, a non-ASCII slug, a duplicate, an answer block that is not first or not unique,
  not exactly one `faq` block, an unknown related job or guide, or an in-copy link to a page that is
  not built.
- `app/services/[slug]/[job]/page.tsx` — the route: `generateStaticParams()` from `jobs`,
  `dynamicParams = false`, `Service` + `WebPage` + `BreadcrumbList` (4 items) + `FAQPage`, the
  `jobcard-*` quote card, the `job-*` body CTA, the WhatsApp prefill, `JobQuoteChecklist`,
  `SourcesList` after the FAQ, sibling cards, `CtaBanner`.

**How to add one:**

1. Confirm the job is one the owner does (below) and that no other URL owns its query.
2. Create `lib/jobs/<slug>.ts` exporting a `Job`. ASCII kebab-case `slug`; `pillar` must be an
   existing `services` slug. Real `datePublished`/`dateModified`. Leave `ownerApproved` unset.
3. Write the blocks to the job page bar in `docs/content-standards.md` §3 (and the
   `hebrew-copywriter` agent): one `answer` block first whose first sentence states the scope, one
   decision `table`, the rules for this job with their conditions and who decides, the method for
   _this_ job, included / not included, 4–6 FAQs in one `faq` block. `quoteChecklist` and
   `priceFactors` job-specific and qualitative; `sources` official only (law, oref.org.il, gov.il,
   municipal pages, maker manuals). On a **drilling** job, the first price factor may state the
   confirmed terms — "מחיר לכל קידוח, ללא מינימום הזמנה" (the AC page's model) — never a figure. In
   the included list, removal of the cut concrete off site is "לפי הסיכום בהצעת המחיר", never
   "כלול".
4. Import it in `lib/jobs/index.ts` and add it to `jobs[]`. Set `relatedJobs` (2–3 `"pillar/slug"`
   keys) and `relatedGuides` (1–3 guide slugs) — both must already exist, and add this job to the
   siblings' `relatedJobs` too.
5. Nothing else to wire: the pillar's "עבודות נפוצות" cards, the `/services/` hub list, the home
   "עבודות נפוצות" row, the footer, the guides' "עבודות קשורות" and the sitemap all derive from
   `jobs[]`. Add the URL to `public/llms.txt` by hand (it lists pages explicitly).
6. **Images:** plan a `main` (4:3 half, rendered under the answer by `ArticleBody leadSlot="main"`)
   and a `detail` (3:2 half) for the job in `content/images/plan.json`, and place the detail with a
   `{ kind: "figure", slot: "detail" }` block at the end of the section it illustrates (CLAUDE.md
   §15). The `detail` caption is generated; it never states a diameter, a duration or a result.
7. `npm run lint && npm run typecheck && npm run format:check && npm run build` (the registry and
   `check-links` run inside it), then **`npm run check:depth`** — ≥600 unique-to-page words (figures
   and captions are stripped from the count) — and the
   swap test against each sibling job by reading.
8. Ship it **unsigned** (dates, no byline) unless the owner has read and approved the page; then set
   `ownerApproved` to that approval's date and log it in the byline sign-off log
   (`docs/business-facts.md` §J). He agreed on 2026-10-25 to approve each page under his name and
   approved the first four job pages that day (`ownerApproved: "2026-10-25"`) and the three S2 job
   pages (built unsigned 2026-10-26) on 2026-10-27 — but only a dated approval of _this_ page sets
   the field on a new one.

**The route only exists with ≥1 job.** Next's static export fails on a dynamic route with zero
paths, so never empty `jobs[]` while `app/services/[slug]/[job]/` exists — remove the route in the
same commit, or keep one job.

**When NOT to build a job page:**

- **It fails the swap test.** If putting a sibling's noun in place of this one ("חלון" for "דלת")
  leaves the page true, the job does not have enough of its own substance — fold it into the
  sibling or the pillar instead.
- **The owner has not confirmed the job.** Only owner-confirmed work gets a page. Not yet: anything
  implying a specific hydraulic tool, stitch drilling, apartment merging, post-tensioned slab work,
  in-house scanning, a sawing pricing unit, a multi-hole discount or the bit sizes carried. Never:
  asphalt or floor-joint sawing (the business does not do them, owner 2026-10-22). **Block walls
  are confirmed (2026-10-25, Q5):** a block-wall page (it owns the `…בקיר בלוקים` queries,
  keyword-map §8.3) and block-wall sections on the door and wall-removal pages may now be planned.
- **Existing ממ״ד walls — confirmed 2026-10-25, with conditions.** The S2 page
  `core-drilling/mamad` ("קידוח בקיר ממ״ד — למזגן ולמעבר צנרת") was built on 2026-10-26 under these
  rules (signed 2026-10-27, not deployed); any edit keeps them. It must state Home
  Front Command's rules with the official oref.org.il link — no chiselling ממ״ד walls; pipes only
  through an HFC-approved standard passage; an AC only on the ממ״ד's inner wall per ת״י 994 part 5;
  no change to the ממ״ד window or blast door without HFC approval — name HFC as the decider, name no
  passage system or product (he uses an HFC-approved one, unnamed — business-facts §A), never
  interpret the bio's "כולל
  ממ״דים". Our own practice, confirmed 2026-10-27: a structural engineer's written instruction always
  before the passage hole (Q13); we drill the hole only — the passage, its installation and sealing
  are not included (Q14). It is a calm page (`live.config.mjs`, set 2026-10-26, confirmed by the
  owner 2026-10-27, Q10). The four S1 pages keep their one neutral HFC sentence.
- **Another URL already owns the query** in the keyword-map ownership table — improve that page.
- **It would only exist for a city name** — that is the doorway pattern (`/new-city`).
- **It needs a fact nobody has sourced** — a figure, a duration, a legal rule without its official
  text. Wait for the source or the owner's answer.
