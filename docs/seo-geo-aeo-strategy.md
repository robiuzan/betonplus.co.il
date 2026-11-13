# SEO · GEO · AEO strategy — בטון פלוס

The **strategy layer**. It answers _what we are trying to rank for, where, and how an answer engine
should reach us_. It deliberately does **not** restate mechanics that already have an owner:

| For…                                                              | Read instead                                                                                                               |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| The keyword→route table, query ownership, title/H1/description    | [keyword-map.md](keyword-map.md)                                                                                           |
| Every searched phrase found, with its evidence (no ownership)     | [keyword-universe.md](keyword-universe.md)                                                                                 |
| Competitors, the query watchlist, the monthly AI probe set        | [competitors.md](competitors.md)                                                                                           |
| Which page ships when, and what each one waits on                 | [content-calendar.md](content-calendar.md) · [implementation-roadmap.md](implementation-roadmap.md) Sprint 9               |
| The depth bar, doorway test, answer-block spec                    | [content-standards.md](content-standards.md)                                                                               |
| The target JSON-LD graph                                          | [schema-graph.md](schema-graph.md)                                                                                         |
| What may be stated as fact                                        | [business-facts.md](business-facts.md)                                                                                     |
| The ranked defect register                                        | [optimization-backlog.md](optimization-backlog.md)                                                                         |
| Mechanics (how to write metadata, emit schema, build a city page) | the `/seo-metadata`, `/schema-structured-data`, `/local-seo-il`, `/aeo-answer-content`, `/new-city`, `/new-article` skills |

---

## 1. The demand model

A diamond-cutting contractor is bought on **four axes simultaneously**, and a page can only win one
of them well:

1. **Service axis** — _which method_ (ניסור קירות, קידוח בטון ביהלום, ניסור רצפות, כבל יהלום, פירוק
   והריסה). The head terms. Owned by the five pillars, `/services/<pillar>/`.
2. **Job axis** — _the one job I have_ (פתיחת דלת בקיר בטון, פתיחת חלון בקיר בטון, קידוח בטון למזגן,
   הורדת קיר בטון בדירה, קידוח חור למייבש כביסה, פתיחת פיר מעלית). Owned by the job pages,
   `/services/<pillar>/<job>/` — **seven built (four 2026-10-24, three 2026-10-26), not deployed**.
3. **Place axis** — _who is near me_ (`<service> ב<city>`). **Owned by nothing today** — wave 3,
   gated (§2).
4. **Question axis** — _can this even be done / is it allowed / what drives the cost / is it safe_
   (Tier 3 in [keyword-map.md](keyword-map.md) §2). Short answers on `/faq/`; long-form on the
   `/guides/` hub (four articles live since 2026-09-06; three more built 2026-10-26, not deployed).

**Why the job axis matters most now.** Real demand sits in job-specific searches — Google
autocomplete (he/IL) returns the job phrases above and many more, while two former pillar titles
("הריסה מבוקרת", "קידוח ליבות") returned no autocomplete at all. Of 19 sawing-contractor sitemaps
crawled, a dedicated door-opening URL appears on 19, window 18, ממ״ד 17; the five competitors read in
depth run 12–36 job pages each. _(Evidence: WebSearch tool / Google autocomplete, 2026-10-22/24 — not
a Google.co.il SERP; autocomplete shows that a phrase is searched, never how much. No search volumes
exist in this repo.)_ Details: [keyword-universe.md](keyword-universe.md),
[competitors.md](competitors.md).

The site covers axis 1 well (5 pillars, 456–574 unique words each, answer blocks, per-service
`FAQPage`), axis 4 at `/faq/` and seven guides (three on a branch), axis 2 with its first seven pages
(on a branch), and
axis 3 **not at all**. That imbalance — not any technical defect — is the ranking ceiling.

**Price queries are an expected loss.** "…מחיר" and "כמה עולה…" variants are among the most common
completions, but the owner decided on 2026-10-22 that the site publishes no price figures. We answer
_what drives the price_ (`/pricing/` "ממה מורכב המחיר", each job page's price factors) and track
those queries — we do not claim them.

### Buyer segments, in the order the copy must serve them

| Segment                                | Enters via             | Decides on                                                                                |
| -------------------------------------- | ---------------------- | ----------------------------------------------------------------------------------------- |
| Renovation contractor / קבלן שיפוצים   | service + job, repeat  | availability, tolerance, mess, schedule adherence                                         |
| Builder / project manager              | service + place        | insurance, method statement, coordination                                                 |
| Plumber / electrician / HVAC installer | job (קידוח בטון למזגן) | speed, small-job willingness, callout minimum (none — "גם לקידוח בודד", owner 2026-10-25) |
| Engineer / קונסטרוקטור                 | question axis          | method competence, structural judgement                                                   |
| Homeowner / ועד בית                    | question → job         | noise, dust, price, trust                                                                 |

B2B first is not a style preference — it is why specificity (thickness, reinforcement, access,
tolerance) outranks adjectives everywhere in this repo.

"Insurance" in the table is what a builder asks about, not something the site may claim: the old
"ביטוח צד ג׳" line was not true and came off on 2026-10-25 (business-facts §B). Never answer that
question with a claim.

---

## 2. Cluster architecture

Three silos, one hub each, cross-linked in both directions — and since 2026-10-24 the services silo
has **two levels**: a pillar per method, and a job layer under each pillar.

```
                         /  (homepage — head terms, entity, top jobs, routes into every silo)
                         |
   +---------------------+------------------------+-------------------------+
   |                     |                        |                         |
/services/          /service-areas/          /guides/                 /faq/  /pricing/
(hub: 5 pillars +   (hub; 14 chips,          (hub, 7 articles)        (cross-silo support,
 jobs per pillar)    unlinked until wave 3)       |                    not a silo)
   |                     |                   N x /guides/<slug>/
5 x /services/<pillar>/  /locations/<city>/   one question, cited sources,
   PILLAR — head term    WAVE 3 — gated        900w floor
   |                     NOT BUILT
   N x /services/<pillar>/<job>/
   JOB — one searched job, the phrase as H1, 600w floor
   7 built: 4 on 2026-10-24, 3 on 2026-10-26 (branch, not deployed)
```

```
/services/<pillar>/          PILLAR  head term ("קידוח בטון ביהלום")      ← every child links up to it
/services/<pillar>/<job>/    JOB     one real job, searched phrase as H1    Service schema · CTA · WhatsApp prefill
/guides/<slug>/              GUIDE   one question, cited sources            → 1 pillar + 1–3 jobs
/locations/<city>/ (wave 3)  CITY    only with demand + a real local job + 3 city-specific procedures
```

**Rules that hold the architecture together:**

- **Every silo child links up to its hub and sideways to 2–3 siblings** — see the `/internal-linking`
  skill. A chip that links nowhere (today's `/service-areas/`) is a dead end that leaks crawl and
  intent.
- **The job-layer link mesh** (all of it in the static HTML, none behind a click):
  - **job → pillar:** the breadcrumb, the "חלק מהשירות" line under the hero, and at least one in-copy
    anchor.
  - **pillar → its jobs:** the "עבודות נפוצות" cards.
  - **job ↔ 2–3 sibling jobs** (`relatedJobs`) and **job → 1–3 guides** (`relatedGuides`).
  - **guide → pillar + jobs:** the guide shows the jobs that cite it under "עבודות קשורות".
  - **home + footer → the top jobs;** `/services/` lists the jobs under each pillar.
- **One URL owns each query.** The ownership table lives in [keyword-map.md](keyword-map.md) §8 only,
  and a page's owned phrases are written there **before** it is drafted. Two URLs ranking for one
  query is a merge signal (§7), not a win.
- **A link is added only when its target exists.** `lib/jobs/index.ts` fails the build on a job's
  in-copy link to a page that is not built; `scripts/check-links.mjs` (postbuild) does the same for
  every `href` in the export. Planned pages are never linked in advance.
- **A page belongs to exactly one silo.** `/pricing/` and `/faq/` are cross-silo support, not silo
  members; they link _into_ silos, never form a fourth one.
- **Cross-silo links are contextual, in-copy, and descriptive** — `קידוח בטון למזגן`, never "לחצו
  כאן". Today: per-service "קשור לנושא" blocks, the job mesh above, prose links on `/faq/`,
  `/service-areas/`, `/pricing/` and `/contact/`, and a header dropdown that puts every service one
  hop from every page. Still missing: service ↔ city, once the silo exists.

### Expansion order — do not reorder this

1. ✅ Service pages past the 450-word bar. _(Done — waves 2–4.)_
2. ✅ Support pages past their floors. _(Done — `/faq/` 852w, `/pricing/` 602w, `/about/` 525w.)_
3. ✅ **Coverage resolved 2026-08-30** ([business-facts.md](business-facts.md) §E) — the area is
   **גוש דן והמרכז**. ירושלים and מודיעין removed, the "פריסה ארצית" claim removed, the hero stat
   corrected. All four surfaces now agree with `schema.areaServed`. _(A location silo built on a
   contradiction would have been a liability, not an asset — this was the gate.)_
4. ✅ **Guides hub** `/guides/` + four articles — shipped 2026-09-06, deployed 2026-09-16. The
   Tier-3 spine and the AEO engine (§4).
5. 🟡 **Wave 0 + S1 — built 2026-10-24 on branch `seo-job-pages-wave-1`.** Prices off
   everywhere, search-language titles, old WordPress URLs 301'd, and the job layer with its first four
   pages (door opening, window opening, AC drilling, wall removal). Wave 0 deployed 2026-10-25
   (Pages `42b1aa49`, no job pages); S1 not deployed.
6. 🟡 **S2 — guides + small drilling jobs — six pages built 2026-10-26 on the same branch, not
   deployed** — built unsigned, owner-approved 2026-10-27 (`ownerApproved: "2026-10-27"`). The
   exterior-wall permit guide, the ממ״ד guide and a
   job page for drilling and cutting **existing** ממ״ד walls (`core-drilling/mamad`) — both unblocked
   on 2026-10-25 by owner question Q1, and both stating Home Front Command's rules with the official
   link and HFC as the decider — the noise-hours guide (after reading the demand cities' noise
   by-laws), dryer-vent and range-hood holes. Still to come: the hole-sizes page (after Q3).
7. **S3 — B2B and slabs.** The elevator-shaft job + the "הוספת מעלית לבניין קיים" guide; the opening
   that connects a **new** ממ״ד (written for the state after the temporary order's 26.10.2026 expiry);
   floor-and-ceiling drilling for plumbers and electricians; stair opening and roof exit.
8. **Wave 2.** Stairs, column and beam removal, floor cuts to move a toilet or sewer point,
   service-balcony openings, the installers' page, anchors, core samples — and apartment merging
   **only if the owner confirms it** (existing-ממ״ד work was confirmed 2026-10-25 and moved to S2).
   Guides: noise/dust/water at home,
   post-tensioned slabs, choosing a contractor, cracks, a glossary, concrete weight by thickness.
9. **Wave 3 — cities.** Hard gates, all three: a **verified Google Business Profile**, **one real
   local job** from that city, and **three or more city-specific procedures** (the building-file
   archive, debris-container rules, renewal or preservation plans — never national rules restated).
   Order: **תל אביב, רמת גן, פתח תקווה, חולון → ראשון לציון → נתניה** (Netanya only after its own
   research). ASCII slugs; `/locations/תל-אביב/` (an old WordPress URL) is re-pointed straight to
   `/locations/tel-aviv/`; the hub's chips become links.

The page-level order, with each page's owned queries and gates, is
[content-calendar.md](content-calendar.md); the sprint view is
[implementation-roadmap.md](implementation-roadmap.md) Sprint 9.

**Never a service × city grid.** 5 services × 14 areas is 70 cells, and the job layer multiplies it
again. Building them mechanically is the single fastest way to convert this site into a doorway
network — Midrag runs about 3,300 job × city pages for this trade (sitemap research, 2026-10-24) and
wins on domain strength, not on depth, which is a game this site cannot and should not play. Scaling a
thin pattern multiplies risk, not reach.

---

## 3. Local SEO (GEO in its literal sense)

### NAP — one source, four surfaces

```
roster/sites/betonplus.json  ->  site.config.json  ->  lib/site.ts  ->  { visible copy, JSON-LD, GBP }
```

The phone `055-6601006` and `info@betonplus.co.il` are consistent everywhere today (verified
2026-08-16). **Any new surface must read from `lib/site.ts`, never retype the value.** A hardcoded
phone in a component is a NAP-drift bug waiting for the next number change.

### The signals we have, and the ones we don't

| Signal              | State                                                                                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `areaServed`        | ✅ `גוש דן והמרכז, ישראל` in the manifest                                                                                                              |
| Region-only address | ✅ legitimate for a mobile trade — but it forfeits the strongest local signal, so confirm it is deliberate ([business-facts.md](business-facts.md) §A) |
| `geo` / `hasMap`    | ❌ absent                                                                                                                                              |
| Google עסק שלי      | 🔶 still unknown — asked 2026-10-22, the owner does not know (Q11). **The single highest-leverage off-page asset for this trade**                      |
| `sameAs`            | ❌ `[]` — nothing off-site corroborates the entity                                                                                                     |
| Location pages      | ❌ none — wave 3, gated on a verified GBP (§2)                                                                                                         |
| Local reviews       | ❌ none real; the three fabricated ones were removed 2026-08-17                                                                                        |

**Priority is unambiguous:** GBP → real reviews on it → `sameAs` pointing at it → location pages.
Pages built before the profile exists rank into a vacuum — which is why a verified GBP is a hard gate
for wave 3. The owner-led proof work runs in parallel with the job pages: claim or create the GBP as a
service-area business (its services = the job pages), photos and short phone videos of real jobs,
and directory listings with identical NAP (d.co.il, b144, easy.co.il) feeding `sameAs`.

**Who wins `<service> ב<city>` today:** directories and paid advertorials, not contractors. In 41
city queries d.co.il appeared in 30 result sets, inn.co.il advertorials in 22, midrag.co.il in 19 —
and none of the eight contractor sites with Gush Dan city pages appeared in any. _(WebSearch tool,
2026-10-22 — not a Google.co.il SERP and not the local pack; a weak signal.)_ City pages without a
GBP and real local proof would join a fight the contractors are already losing.

### Hebrew place grammar

`ב` + city is not uniform. Since 2026-08-31 `serviceAreas` is a typed `ServiceArea[]` with `kind` and
`prefixed` (and a Hebrew `slug` reserved for the silo), so a template must use `prefixed` — never
interpolate a bare `ב${name}`, which produces wrong Hebrew for regions. See the `/new-city` skill.

---

## 4. AEO / GEO — being the sentence an assistant quotes

An answer engine has to do four things in order. A failure at any step makes the next three moot.

| #   | Step          | Our state                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --- | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Reach**     | ✅ `app/robots.ts` names 11 AI agents in an explicit allow list. ⚠️ Cloudflare's managed robots.txt can prepend an override at the edge — it blocked everything until at least 2026-08-17. **Verify with `curl https://betonplus.co.il/robots.txt`, never from source.**                                                                                                                                                                                                                                                           |
| 2   | **Parse**     | ✅ Static HTML, answers in the DOM at first paint, no client-fetched content, valid JSON-LD.                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 3   | **Lift**      | 🟡 Answer blocks on the 5 pillars, the 7 guides and every job page; `/faq/`'s two comparison tables and one table per guide and job. **No cost table** — the site publishes no prices (owner decision 2026-10-22); cost questions get _what drives the price_ instead.                                                                                                                                                                                                                                                             |
| 4   | **Attribute** | 🟡 `dateModified` in every page node with a visible `עודכן:` line (2026-08-31); a named owner with a `Person` node and bylines (2026-09-06); seven guides citable by title (three not deployed); `public/llms.txt` live. Job pages and guides carry a sources slot (`SourcesList`, with a "נכון ל-" date) and ship unsigned until the owner approves them (he agreed 2026-10-25 to approve each page and signed 13 that day, the 6 S2 pages on 2026-10-27 — all 19 bylined pages signed). Still missing: `sameAs` (needs the GBP). |

### The extraction unit

Assistants quote **a heading plus the paragraph under it**, not a page. Therefore:

- Question-form `<h2>`, in the autocomplete wording people actually type (`איך יודעים אם קיר תומך?`
  — not the trade's "קיר נושא" alone).
- **40–60 words**, complete in the first sentence, no pronouns pointing outside the block, carrying the
  range/duration where one is confirmed — never a price. Full spec:
  [content-standards.md](content-standards.md) §5.
- **Never behind a tab or a fetch.** `components/Faq.tsx` renders every answer unconditionally — that
  property is load-bearing for AEO; keep it.

### Table-shaped answers win comparison queries

`/faq/` already carries two: **ניסור מול שבירה בפטישון** (8 criteria) and **method selection** (4
diamond methods with each method's limit). These are the most liftable assets on the site. Every new
comparison question should ship as a table, not prose — **one table per question**, never a second
copy of a table another page owns. `components/CompareTable.tsx` exists for this.

### Cited official sources — the gap nobody fills

On legal questions — permits for a facade opening, drilling in a ממ״ד, noise hours, an elevator in an
existing building — none of the competitors read in depth cites an official text: one states ממ״ד
rules with no source, another's legal posts cite nothing _(competitor deep reads, 2026-10-22/24 —
[competitors.md](competitors.md))_. Our edge is the opposite: every rule stated **with its conditions,
who decides, a dated "מידע כללי ולא ייעוץ משפטי, נכון ל-" line and a link to the official text**
(Nevo or the Knesset legislation database, oref.org.il, gov.il, the municipality) —
[content-standards.md](content-standards.md) §6. A dated, sourced sentence on a consistent site is
what an assistant can quote without hedging.

Two cautions from the research: oref.org.il is a client-rendered app, so automated fetches can return
an empty shell — quote Home Front Command text only from a page a person has actually opened, with its
URL; and time-limited rules (the ממ״ד permit-exemption temporary order, valid until 26.10.2026) get a
watch row in [business-facts.md](business-facts.md) §I and a re-check before every deploy.

### The AI probe set

Monthly, about **20 questions** — the job and question phrases this site owns — asked in ChatGPT,
Perplexity, Gemini and Google AI Overviews; who is cited is logged with the date in
[competitors.md](competitors.md) §8, which holds the question list. Alongside it, a GA4 segment for AI
referrers (`chatgpt.com`, `perplexity.ai`, `gemini.google.com`, `copilot.microsoft.com`) shows whether a
citation becomes a visit. The research baseline: for this trade, answer engines currently lift short
declarative sentences from a news-site advertorial and from Midrag, because no better Hebrew source
exists _(WebSearch tool, 2026-10-22/24)_.

### Owner items — Bing and Crawler Hints

- **Bing Webmaster Tools:** verify the site and submit `https://betonplus.co.il/sitemap.xml` (it can
  import from Search Console). ChatGPT's search draws on Bing's index, so a site Bing does not know is
  invisible there. Owner account — 👤.
- **Cloudflare Crawler Hints:** a zone toggle (Cloudflare dashboard → the zone → Caching →
  Configuration → Crawler Hints) that tells participating search engines when content changes. A zone
  setting, so it is the owner's change (CLAUDE.md §12) — document it, never assume it was done.

### Entity clarity

An assistant must be able to state, from our HTML alone: _who this is, what it does, where, and how to
reach it._ `localBusinessJsonLd()` covers name, phone, hours, area and services. What it cannot supply
is **corroboration** — that requires `sameAs` (§3) and a named human
([eeat-and-trust.md](eeat-and-trust.md)).

### `llms.txt`

✅ Shipped 2026-08-31 at `public/llms.txt` (live, `text/plain`): what the business is, the service
list, the area, the phone, links to the highest-value pages, and an explicit statement that the site
carries no ratings. Since 2026-10-24 (branch, not deployed) it also lists the guides and states
that the site publishes no prices; since 2026-10-26 it lists all seven job pages and seven guides. **It carries no claim that [business-facts.md](business-facts.md)
has not confirmed** — keep it that way when services or areas change, and group it by pillar / job /
guide as the job pages ship.

---

## 5. Freshness & attribution

Assistants and Google both discount undated, unattributed content. Three moves, in order:

1. **`routeUpdated` already exists** in `lib/site.ts` and feeds real `lastModified` dates into the
   sitemap — deliberately _not_ `new Date()`, which would falsely stamp every URL fresh on every
   deploy. **Bump a route's date only when its content actually changes.** Keep that discipline.
   Articles and job pages carry their own `datePublished` / `dateModified` in their data files —
   one date for the visible line, the page node and the sitemap.
2. Surface `dateModified` **visibly** on service pages, articles and job pages, and in the page-type
   schema.
3. Attribute to the named owner — **only on pages he has approved** (backlog §7.3,
   [eeat-and-trust.md](eeat-and-trust.md), [business-facts.md](business-facts.md) §J). He agreed on
   2026-10-25 to approve each page under his name (Q9) and reviewed the 4 S1 job pages, the first 4
   guides and the 5 service pages that day; each new page's approval is dated in §J. The 6 S2 pages,
   built unsigned 2026-10-26, he approved on 2026-10-27. An unsigned, dated, sourced page
   is better than a signature he never gave.

---

## 6. Technical SEO invariants

Non-negotiable properties of the export. `/qa-build-gate` asserts each one:

- Exactly one `<h1>` per route, no skipped heading levels.
- Unique `<title>` per route, brand appearing **exactly once** — the layout template appends
  `| בטון פלוס`; service pages opt out with `absoluteTitle: true`; job pages pass a bare `metaTitle`
  and let the template add the brand. **Never combine both mechanisms.**
- Self-referencing canonical with trailing slash on every content route (only `/404/` and
  `/_not-found/` may lack one).
- `sitemap.xml` parity with the emitted route tree, derived from `staticRoutes` + `services` +
  `articles` + `jobs`, never hand-maintained (29 URLs with seven job pages and seven guides).
- `/thank-you/` is `noindex` and absent from the sitemap — it is a conversion target, not a page.
- No orphans: every indexable route reachable from the homepage in ≤3 clicks.
- No internal link to a page that is not built — `scripts/check-links.mjs` fails `npm run build`.
- Every dynamic segment is ASCII (Next 16.2.9's static export aborts on a Hebrew param); Hebrew lives
  in the `<h1>`, the breadcrumb and the copy.

---

## 7. How this strategy is measured

| Question                         | Instrument                                                                                                                     |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Are we reachable by assistants?  | `curl https://betonplus.co.il/robots.txt` + server-log agent sampling                                                          |
| Are we being cited?              | The monthly AI probe set (§4), logged in [competitors.md](competitors.md) §8; the GA4 AI-referrer segment                      |
| Are we ranking for what we own?  | Search Console page × query for the ~15-query watchlist in [competitors.md](competitors.md) §7                                 |
| Are we ranking locally?          | Search Console queries filtered to `ב<city>` patterns; GBP insights once it exists                                             |
| Is intent converting?            | `lead_submit` + `/thank-you/` conversions ([data-tracking-infrastructure.md](data-tracking-infrastructure.md))                 |
| Is a job page earning its place? | GA4 landing page × `contact_click` / `lead_submit`, read with Search Console at 30 / 60 / 90 days after it ships (rules below) |

**Baseline first.** Export Search Console (page × query, plus the indexing report) **before** the
Wave 0 deploy — the title changes and the removed prices move rankings, and without the export there
is nothing to compare against.

**The 30 / 60 / 90-day rules** for every new page:

- Two URLs ranking for one query → merge them, or re-point one in the
  [keyword-map.md](keyword-map.md) ownership table.
- Impressions without clicks → a new title (record the old one in keyword-map for rollback).
- A job page with no leads by day 90 → review it: the substance, the CTA, or whether the job is real
  demand at all.

✅ **GA4 measures intent as of 2026-09-16.** Container v5 tags `cta_click` (carrying the `data-cta`
id) and `lead_submit` / `lead_fallback` / `form_error`
([data-tracking-infrastructure.md](data-tracking-infrastructure.md) §2). `page_view` and `cta_click`
are confirmed arriving; container v7 adds `contact_click` for call and WhatsApp taps (the job pages'
`jobcard-*` and `job-*` ids are counted by the same rule). Two caveats before trusting a report: the
custom dimensions were reported registered by the owner on 2026-09-16 but cannot be verified from the
repo (roadmap 7.8 — check that `cta_id` shows button ids, not "(not set)"); and `www` currently
collects nothing because of two settings on the container's hostname lookup table (roadmap 7.9).
