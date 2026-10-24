# Business facts — intake sheet

Every claim this site makes must trace to a source. This file is the register of what is **confirmed**
and what is **🔶 unconfirmed**. Nothing here may be filled in by inference, industry norm, or a
competitor's page.

**How to use it:** if you need a fact that is 🔶, do not state it. Write around it, mark the line
`// 🔶 confirm` in code, and make sure the row below exists. When the owner supplies a value, update
the row, update the roster manifest (`Israeli services sites/roster/sites/betonplus.json`) if it is an
identity/NAP/schema field, sync, and remove the marker.

**Never edit `site.config.json` directly** — it is synced from the roster.

**Sections:** A identity · B proof · C commercial terms (no prices since 2026-10-22) · D media ·
E coverage · F infrastructure · G live surfaces · H capabilities (which jobs) · I legal watch rows ·
J byline sign-off log · **K open owner questions Q1–Q11** — send §K as one list.

---

## A. Identity & history

| Fact               | Current value                                        | Source                                                                                                                                                                                                                                                                                                                                                           | Status                                                                                                                                                     |
| ------------------ | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand name         | בטון פלוס                                            | roster manifest                                                                                                                                                                                                                                                                                                                                                  | ✅ confirmed                                                                                                                                               |
| Legal entity / ח.פ | `legalName: "בטון פלוס"`                             | roster, echoed in `lib/site.ts` (`site.legalName`)                                                                                                                                                                                                                                                                                                               | 🔶 is this the registered entity?                                                                                                                          |
| Founded            | 2005                                                 | roster `foundedYear` → `foundingDate` in the JSON-LD on every page, plus the literals in `lib/site.ts` (FAQ answer, trustStats, differentiator), `components/Hero.tsx` (chip + stat) and `app/about/page.tsx` (hero lead, AboutPage description, first paragraph) — **all marked 🔶 since 2026-09-06**; removed from the `/about/` meta description the same day | 🔶 owner-asserted, never evidenced                                                                                                                         |
| "מעל 20 שנה"       | `site.yearsLabel` in `lib/site.ts`                   | derived from 2005                                                                                                                                                                                                                                                                                                                                                | ✅ consistent **if** 2005 is right                                                                                                                         |
| Named person       | **אור שוורץ** — בעלים                                | owner-supplied 2026-08-30                                                                                                                                                                                                                                                                                                                                        | ✅ name + photo consent given                                                                                                                              |
| His biography      | `owner` in `lib/site.ts`                             | his own words, 2026-08-30                                                                                                                                                                                                                                                                                                                                        | ✅ published on `/about/`                                                                                                                                  |
| His years in trade | "למעלה מעשור" (his phrasing)                         | owner-supplied 2026-08-30                                                                                                                                                                                                                                                                                                                                        | 🔶 **held back — conflicts with "מעל 20 שנה"**                                                                                                             |
| His ממ״ד scope     | "פתיחת חלונות ודלתות בקירות בטון, כולל ממ״דים" (bio) | his own words, 2026-08-30 — echoed as "פתחים … לממ״דים" in the wall-sawing meta description (`lib/site.ts`), the home meta description (`app/page.tsx`) and `public/llms.txt` (summary + service list)                                                                                                                                                           | 🔶 **what does "כולל ממ״דים" cover?** — conflicts with Home Front Command's rules unless it means the opening that connects a **new** ממ״ד (Q1, see below) |
| Address            | region only (`מרכז`, `IL`)                           | roster `schema.address`                                                                                                                                                                                                                                                                                                                                          | 🔶 street address? or deliberate?                                                                                                                          |
| Hours              | א׳–ה׳ 07:00–18:00 · ו׳ 07:00–13:00                   | `hoursLines` in `lib/site.ts`                                                                                                                                                                                                                                                                                                                                    | 🔶 marked confirm in code                                                                                                                                  |

**✅ The anonymity problem is solved (2026-08-30).** אור שוורץ, בעלים, is named on `/about/` in his own
words, with a `Person` node in the graph (`#owner`, `worksFor` the business — deliberately **not**
`founder`, see below). He consented to publishing his name and photographs. His four biographical
paragraphs are first-person claims by a real, identifiable person: **nothing in them may be
embellished, extended or "improved".**

**🔴 One open conflict, and it needs the owner.** He describes himself as being in construction
**"למעלה מעשור"**, while the site claims the business has run **"מעל 20 שנה"** (from
`foundedYear: 2005`, which drives `foundingDate` in the JSON-LD plus the `yearsLabel` claim in four
places). Both appear on `/about/`. That sentence is therefore **held back from the published bio** —
shipping both would put a visible contradiction on a single page, which is worse for trust than either
claim alone. Three ways it resolves:

1. The business really has run since 2005 and אור came to it later — then both are true and the
   sentence can ship once the relationship is stated.
2. The business is roughly a decade old — then `foundedYear` is wrong and must change in the **roster**,
   which also corrects `foundingDate` and all four `yearsLabel` sites.
3. He has more years in the trade than "עשור" conveys — then the number simply gets restated.

Until one of those is confirmed, neither figure gains evidence and the bio ships without the claim.

**🔴 A second open question (2026-10-24): what "כולל ממ״דים" means.** His bio says the jobs he is
called to most are "פתיחת חלונות ודלתות בקירות בטון, כולל ממ״דים". Home Front Command's own FAQ says
otherwise for an **existing** ממ״ד: "אסור לחצוב בקירות הממ״ד. יש להעביר צנרת במעבר תקני", and
"אסור לבצע שינויים בחלון הממ״ד"; an AC goes on the inner wall only, its piping through an
HFC-approved passage
([oref.org.il protected-space FAQ](https://www.oref.org.il/heb/questions-answers/protected-space-faq/),
read 2026-10-22/24). On 2026-10-22 the owner confirmed one ממ״ד job: **the opening that connects a
new ממ״ד** to the home (§H). So the bio sentence can be true in three ways, and only the owner knows
which (Q1):

1. Only the cut that connects a **new** ממ״ד, built by others to an HFC-approved plan.
2. Also sawing openings in **existing** ממ״ד walls — under which HFC-approved plan and approval?
3. Also drilling AC or pipe passages through **existing** ממ״ד walls — with which HFC-approved passage
   system?

The bio stays as published — it is his own words and nothing in it may be "improved". But **no new
page may expand on ממ״ד work** — no ממ״ד rules or quotes on the job pages, no ממ״ד guide, no ממ״ד job
page — until Q1 is answered and recorded here. Where a page must mention a ממ״ד (decided 2026-10-24),
it carries at most **one neutral sentence** — "בממ״ד חלים כללי פיקוד העורף; בכל שאלה על פתח או קידוח
בממ״ד — פנו לפיקוד העורף" — linked to oref.org.il, and the AC page may cite reg 19(4) (an AC in a
ממ״ד is installed per ת״י 994 part 5). No quoted HFC ban ("אסור לחצוב…") and no paraphrased ממ״ד rule:
until Q1 is answered, either could read as contradicting the owner's bio, and nothing may claim what
this business does or does not do in a ממ״ד.

---

## B. Proof & authority — the site's biggest liability

| Fact                | Current value                                                                               | Source                               | Status                                                                       |
| ------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------ | ---------------------------------------------------------------------------- |
| Customer reviews    | none published — the 3 invented testimonials + `/reviews/` route **removed 2026-08-17**     | —                                    | ✅ resolved; real GBP reviews still needed                                   |
| Google rating       | —                                                                                           | none                                 | 🔶 does a GBP exist at all? Asked 2026-10-22 — the owner does not know (Q11) |
| Project count       | `+1,000 פרויקטים בוצעו`                                                                     | `trustStats` in `lib/site.ts`        | 🔶 marked confirm in code — keep with proof or remove (Q7)                   |
| Insurance (צד ג׳)   | claimed **4×** (three copy sites in `lib/site.ts` + the hero chip in `components/Hero.tsx`) | `grep -rn "צד ג" lib app components` | 🔶 policy? insurer? cover amount? (Q7)                                       |
| Licences / תעודות   | —                                                                                           | nowhere                              | 🔶 any certification to show?                                                |
| `schema.sameAs`     | `[]`                                                                                        | roster                               | 🔶 no off-site profile at all                                                |
| Photos of real work | **none** — `public/` has brand only                                                         | —                                    | 🔶 can the owner supply photos?                                              |

**✅ Resolved 2026-08-17.** The three invented testimonials (אבי כהן, מאיה לוי, דניאל אזולאי) and the
`/reviews/` route were **removed**; `public/_redirects` 301s the old URL, and a note at the former
array site in `lib/site.ts` documents the rule. This ends the policy exposure — it does **not** create
social proof. The permanent rules:

1. **Never write a testimonial, a customer name, or a quote** — not even as a placeholder. Fabricated
   reviews are a Google spam-policy violation and, in Israel, a consumer-protection exposure.
2. Reviews return only as **real, attributed quotes with a verifiable public source** — realistically
   from a Google Business Profile (§F). Only then may a reviews section, route, and eventually
   `Review`/`AggregateRating` schema come back, in that order.

**No `Review` or `AggregateRating` JSON-LD may be added until real, publicly verifiable reviews
exist.** Currently the graph correctly emits none.

---

## C. Commercial terms

| Fact                                    | Current value                                                                                       | Source                                  | Status                                                                                 |
| --------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------- | -------------------------------------------------------------------------------------- |
| **Price figures on the site**           | **none** — no figure anywhere: copy, titles, descriptions, FAQs, schema, `llms.txt`                 | owner decision 2026-10-22, via the user | ✅ **decided** — a figure returns only with a new owner decision recorded here first   |
| ניסור קירות — price from                | ~~`₪150 למ״ר`~~ — **removed 2026-10-24**                                                            | was `services[].priceFrom`              | ✅ off the site (was 🔶, never confirmed)                                              |
| קידוח יהלום — price from                | ~~`₪190 למ׳`~~ — **removed 2026-10-24**                                                             | was `services[].priceFrom`              | ✅ off the site (was 🔶, never confirmed)                                              |
| Pricing unit this business quotes       | — per hole by diameter × thickness? per running metre? per m²?                                      | nowhere                                 | 🔶 **Q2** — until answered, `/pricing/` says how the trade commonly prices, never "we" |
| Minimum call-out / travel fee           | —                                                                                                   | nowhere                                 | 🔶 Q2                                                                                  |
| Multi-hole discount                     | —                                                                                                   | nowhere                                 | 🔶 Q2                                                                                  |
| Warranty / אחריות                       | not claimed                                                                                         | —                                       | ✅ nothing to substantiate                                                             |
| Payment terms, VAT inclusion            | —                                                                                                   | nowhere                                 | 🔶                                                                                     |
| Response speed ("מענה מהיר", "במהירות") | **removed 2026-10-24** from `CtaBanner`, the CTA card, `ContactSection`, `/contact/`, `/thank-you/` | no policy on record                     | 🔶 Q8 — returns only if the owner confirms a real policy                               |
| "ללא התחייבות"                          | **removed 2026-10-24** from the same surfaces                                                       | no policy on record                     | 🔶 Q8                                                                                  |

**✅ Decided 2026-10-22 (owner, via the user): no price numbers on the site.** Shipped 2026-10-24 on
branch `seo-job-pages-wave-1` (commit `039f28e`, not deployed): `services[].priceFrom` and the
`priceOf()` / `priceLabel()` / `priceAmount()` helpers deleted; the hero's two price tiles replaced
by confirmed facts ("5 שירותי ניסור וקידוח", "14 ערים באזור השירות"); the sidebar price block, the
`/services/` card prices and the guide's price mention removed; the FAQ "כמה עולה ניסור בטון?"
rewritten. `/pricing/` is now **"כמה עולה ניסור בטון? ממה מורכב המחיר"** — cost factors per service
and an "איך נהוג לתמחר בענף" column (`pricingBasis` in `lib/site.ts`, trade wording, no "we" until
Q2); the nav label is "כמה זה עולה?". `public/llms.txt` states that the site publishes no prices.
The old "מחירי התחלה להמחשה בלבד" disclaimer went with the table it qualified.

Why: neither figure was ever confirmed, every competitor read in depth contradicts its own prices,
and a wrong number is a worse lead than none. The cost: price queries ("…מחיר", "כמה עולה…") become
an expected loss — the site answers _what drives the price_ instead.

**Any new price literal is a regression.** Both greps in
[content-standards.md](content-standards.md) §6 must print nothing.

**Promise wording, removed 2026-10-24.** "מענה מהיר", "במהירות" and "ללא התחייבות" were removed from
every CTA surface — no response-time or no-obligation policy is on record. Neither returns without
the owner (Q8).

---

## D. Media

| Asset                     | Status                                                      |
| ------------------------- | ----------------------------------------------------------- |
| `public/brand/*`          | ✅ logo + mark, referenced by the JSON-LD                   |
| OG card (`imgquarry.com`) | ✅ in the manifest with sha256 + dimensions                 |
| `app/opengraph-image.tsx` | ✅ build-time 1200×630, used by every page via `lib/seo.ts` |
| Photos of completed work  | 🔶 **none exist**                                           |
| Team / equipment photos   | 🔶 none                                                     |

**The gap:** a concrete-cutting site with zero photographs of concrete being cut. Before/after openings,
core-drilled penetrations and the diamond kit itself are the proof this trade sells on, and competitors
all show them. This is an owner-supply item, not something to source from stock. **Never use a stock or
generated image as evidence of this business's own work** — that is the same class of error as the fake
reviews.

---

## E. Coverage

| Fact                  | Current value                       | Source        | Status                              |
| --------------------- | ----------------------------------- | ------------- | ----------------------------------- |
| `schema.areaServed`   | `גוש דן והמרכז, ישראל`              | roster        | ✅                                  |
| Area list (14 cities) | תל אביב … ראש העין                  | `lib/site.ts` | ✅ confirmed 2026-08-30             |
| Area groups           | 3 groups, all inside גוש דן והמרכז  | `lib/site.ts` | ✅ confirmed 2026-08-30             |
| FAQ coverage answer   | names the real area, no wider claim | `lib/site.ts` | ✅ confirmed 2026-08-30             |
| Hero coverage stat    | `גוש דן` / אזור הפעילות             | `Hero.tsx`    | ✅ confirmed 2026-08-30             |
| Travel / minimum job  | —                                   | nowhere       | 🔶 is there a callout minimum? (Q2) |

**✅ Resolved 2026-08-30 (owner decision).** The service area is **גוש דן והמרכז**, matching
`schema.areaServed` exactly. All four surfaces were aligned in one pass:

1. **ירושלים and מודיעין removed** from `serviceAreas` (16 → 14 cities), and the fourth area group
   ("מחוץ לגוש דן — בתיאום מראש") was deleted.
2. **"פריסה ארצית" removed** from the FAQ answer, replaced by the real city list.
3. **The hero stat "ארצי" replaced** with `גוש דן`.

Rationale, recorded so it is not silently re-widened: a coverage claim wider than the business can
service does nothing for proximity-weighted local ranking, and it generates leads that have to be
declined. Re-widening requires an owner decision and an update to this row.

**Still open:** whether there is a minimum job size or a callout/travel fee (Q2). That one matters
for the location silo (`/new-city`) and for `/pricing/`. Whether to publish a street address for
directories is Q11.

---

## F. Infrastructure — owner-only changes

| Item                             | State                                                                                                                                                                                                                                                                                       |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GTM container                    | ✅ `GTM-KWGGH438` — verified 200, live in production, **version 5** (2026-09-16). Shared across the Israeli fleet; GA4 is resolved inside it by a hostname lookup.                                                                                                                          |
| GA4 property for betonplus.co.il | ✅ `G-VMVP7XQKMG` — in the roster, synced to `site.config.json`, routed by hostname. **Lead events tagged 2026-09-16** (container v5); `page_view` and `cta_click` confirmed in DebugView. GA4-side settings (key events, custom dimensions, Search Console link) still open — roadmap 7.8. |
| Search Console verification      | ✅ resolved 2026-08-17 — token lives in the roster manifest (`analytics.googleSiteVerification`), synced down, read from the manifest in `app/layout.tsx`                                                                                                                                   |
| Google עסק שלי (GBP)             | 🔶 unknown whether one exists — asked 2026-10-22, the owner does not know (Q11). A **verified** GBP is a hard gate for the city pages (roadmap Sprint 9, wave 3).                                                                                                                           |
| Bing Webmaster Tools             | 🔶 not set up as far as the repo knows — owner account; verify the site and submit the sitemap ([seo-geo-aeo-strategy.md](seo-geo-aeo-strategy.md) §4).                                                                                                                                     |
| Cloudflare Crawler Hints         | 🔶 not known — zone setting (Caching → Configuration → Crawler Hints), the owner's toggle.                                                                                                                                                                                                  |
| Cloudflare AI-crawler policy     | ✅ **verified live 2026-08-30** — `robots.txt` matches `app/robots.ts` exactly; the managed block is gone. Still a zone setting: re-verify with `curl`, never infer from source.                                                                                                            |
| Security headers                 | ✅ **verified live 2026-08-30** — HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy and the report-only CSP all present on the origin response.                                                                                                            |

_(The Search Console token drift was resolved 2026-08-17 — the value now lives in the roster manifest,
so a sync manages it and cloned sites no longer inherit betonplus's token.)_

The AI-crawler policy is a **zone setting**, changed only in the Cloudflare dashboard by the owner. No
repo change overrides it — which is why `app/robots.ts` being correct proves nothing on its own.
Verified allowing on 2026-08-30 (`curl https://betonplus.co.il/robots.txt` matched the source exactly),
but a zone change could silently reverse it. **Re-verify against the live file, never against source.**
See `/aeo-answer-content`.

---

## G. The live surfaces (fleet live-kit, owner decision 2026-10-11)

The announcement bar, the seasonal card and the homepage updates strip (CLAUDE.md §14) print only
sentences this site already shows, quoted in each line's `source`; `live.config.mjs` turns every 🔶
row above into a ⛔ stem the build enforces.

| Fact                                                | Current value                                                                 | Source                                                   | Status                                                                                                          |
| --------------------------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| The live wording (bar lines, the card, the updates) | `content/live/` as approved — fingerprint `27c8a0cb72c2`                      | quoted from `lib/articles/*.ts` and `lib/site.ts`        | ✅ approved by the owner 2026-10-12 (fleet wording sign-off page)                                               |
| Wartime line (`reduced` in `_campaigns.mjs`)        | `פועלים בכפוף להנחיות פיקוד העורף`, shown only in the switch's `reduced` mode | worded for 3locksmiths, owner-confirmed there 2026-10-04 | ✅ confirmed for בטון פלוס 2026-10-12 — it keeps working under Home Front Command restrictions; the entry stays |
| When the card may open                              | any hour, except Shabbat, chag and memorial days                              | fleet decision, owner, 2026-10-12                        | ✅ not limited to the hours in §A — also weekday evenings, Friday afternoon and Saturday night                  |
| The card's two buttons                              | the site's own amber call button and bright-green WhatsApp button             | owner, 2026-10-12                                        | ✅ kept (a dark pair was offered instead and not chosen)                                                        |
| The updates strip                                   | the two items as approved, the newest dated 16/09/2026                        | owner, 2026-10-12 — no new item added                    | ✅ ships as is; it hides itself from 31/10/2026 until a newer real item is added                                |

**✅ Signed off 2026-10-12 (owner, fleet wording sign-off page).** Every line was approved as
drafted, with no line notes, at fingerprint `27c8a0cb72c2` (sha256 of `_campaigns.mjs` +
`_updates.mjs` as approved). Both registers carry the `approved` stamp and the build refuses a
register without it, so any wording change — a new updates item included — needs a new approval.
Two answers on the same page apply to the whole fleet: the card may open at any hour (when the phone
may not be answered, its WhatsApp button still works), and the card's two GTM events go through
**one shared trigger** for every fleet site
([data-tracking-infrastructure.md](data-tracking-infrastructure.md) §3).

---

## H. Capabilities — which jobs the business does

A job page exists only for a job confirmed here. Nothing may imply a job, a tool or a method in the
🔶 rows (content-standards §6, "owner-confirmed jobs only").

| Job / capability                                                    | Status                                                                                 | Source                 | Still open                                                        |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ---------------------- | ----------------------------------------------------------------- |
| The five services (wall, core, floor/ceiling, wire saw, demolition) | ✅                                                                                     | roster + `lib/site.ts` | —                                                                 |
| Door and window openings, AC drilling, wall removal (S1 job pages)  | ✅ inside the confirmed services (doors, windows and AC passages are named in his bio) | owner bio 2026-08-30   | block walls (Q5), typical durations (Q6)                          |
| Quiet hydraulic demolition                                          | ✅ **confirmed 2026-10-22**                                                            | owner, via the user    | which tool — splitter/burster, crusher jaws, robot? (Q4)          |
| Elevator shafts in existing buildings                               | ✅ **confirmed 2026-10-22**                                                            | owner, via the user    | methods beyond wire saw, wall saw and core drilling (Q4)          |
| Openings for **new** ממ״ד rooms (the cut that connects them)        | ✅ **confirmed 2026-10-22**                                                            | owner, via the user    | the builder builds the ממ״ד to an HFC-approved plan; watch row §I |
| Concrete core samples                                               | ✅ **confirmed 2026-10-22**                                                            | owner, via the user    | scope against accredited labs (who tests the sample)              |
| Anchor drilling                                                     | ✅ **confirmed 2026-10-22**                                                            | owner, via the user    | the maker-approved method he uses                                 |
| Asphalt sawing                                                      | ❌ **not offered** — never target it                                                   | owner, 2026-10-22      | —                                                                 |
| Floor-joint sawing (תפרים)                                          | ❌ **not offered** — never target it                                                   | owner, 2026-10-22      | —                                                                 |
| Work in **existing** ממ״ד walls (passages, openings)                | 🔶                                                                                     | —                      | Q1 — see §A                                                       |
| Stitch drilling                                                     | 🔶                                                                                     | —                      | Q4                                                                |
| Block walls · apartment merging · post-tensioned slab work          | 🔶                                                                                     | —                      | Q5                                                                |
| Concrete scanning — in-house or a partner?                          | 🔶 the core-drilling page says scanning is ordered separately                          | `lib/site.ts`          | Q5                                                                |
| Core bits he carries (mm), maximum depth                            | 🔶                                                                                     | —                      | Q3 — blocks the hole-sizes page                                   |

---

## I. Legal watch rows — rules that expire

A rule with an end date gets a row here. **Re-check it at source before every deploy that touches
copy relying on it**, and update the row with the date of the check.

| Rule                                        | What it says                                                                                                                                                                                                                                                                                                                                                                       | Valid                                                                                                                                                                                                                             | Source                                                                                                                                                                                 | Last checked                                     |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| ממ״ד permit exemption — **temporary order** | Exempt-works regulations (תקנות התכנון והבנייה (עבודות ומבנים הפטורים מהיתר), התשע״ד–2014, sign ו׳1, regs 30א–30ו): one ממ״ד per unit in low-rise or detached housing without a building permit, with Home Front Command approval. The completion notice (45 days) includes a registered structural engineer's confirmation that the frame and stability were not harmed (30ד(4)). | **26.10.2023 – 26.10.2026.** Reg 30ו: requests filed during the period stay covered after it ends. No extension found as of 2026-10-24 — HFC's page says an extension "may be examined"; one undated media piece predicts a year. | [Nevo, the regulations](https://www.nevo.co.il/law_html/Law01/501_065.htm) · [HFC article](https://www.oref.org.il/heb/articles/emergency-preparedness/shelters-protected-rooms/2305/) | 2026-10-24 (research) — 🔶 **expires in 2 days** |

**Consequence for copy:** any page about the opening for a new ממ״ד (S3 `connect-new-mamad`) is
written for the state **after** 26.10.2026 — "expired unless extended", the 30ו carry-over for
requests filed in time, a dated status line — and re-checked on Nevo and oref.org.il before every
deploy that touches ממ״ד copy.

---

## J. Byline sign-off log

A page shows "מאת אור שוורץ" (and `author` / `Person` in its schema) only after he has read and
approved **that page** (content-standards §6). Log each approval here with its date and how it was
given; for a job page, set `ownerApproved` in `lib/jobs/<name>.ts` to the same date.

| Page(s)                                                                   | Byline shown?                               | Owner approval    | Status                                                            |
| ------------------------------------------------------------------------- | ------------------------------------------- | ----------------- | ----------------------------------------------------------------- |
| 4 job pages (door-opening, window-opening, air-conditioner, wall-removal) | **no** — dates only (`ownerApproved` unset) | pending           | ⏳ ship unsigned, or wait for his OK — the user decides at deploy |
| 4 guides (`/guides/*`)                                                    | yes, since 2026-09-06 (`Article.author`)    | **not on record** | 🔶 Q9 — ask whether he reviewed them; if not, review or unsign    |
| 5 service pages (`/services/<pillar>/`)                                   | yes, since 2026-09-06 (`WebPage.author`)    | not on record     | 🔶 add to Q9                                                      |
| `/about/` bio                                                             | his own words                               | ✅ 2026-08-30     | ✅                                                                |

---

## K. Open owner questions (2026-10-24)

Each answer unblocks named pages. Record the answer in the row it settles, with the date.

| #   | Question                                                                                                                                                                                                                                                                      | Unblocks                                                                      |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Q1  | **ממ״ד:** (a) do you drill AC or pipe passages through **existing** ממ״ד walls — with which HFC-approved system? (b) saw openings in existing ממ״ד walls under an HFC-approved plan? (c) only the cut that connects a **new** ממ״ד? What does "כולל ממ״דים" in your bio mean? | the ממ״ד guide, ממ״ד lines on the AC and window pages, any ממ״ד job page (§A) |
| Q2  | **Pricing:** which unit do you quote — per hole by diameter × thickness, per running metre, per m²? A minimum visit charge? A discount for several holes?                                                                                                                     | `/pricing/` wording ("we" instead of "the trade"), the drilling pages         |
| Q3  | **Core bits** you carry (mm) and the maximum drilling depth.                                                                                                                                                                                                                  | the hole-sizes page (`core-drilling/4-inch`)                                  |
| Q4  | **Quiet demolition tool** — splitter/burster, crusher jaws, a demolition robot? Do you do **stitch drilling**?                                                                                                                                                                | demolition pages, the elevator-shaft page                                     |
| Q5  | **Block walls? Apartment merging? Post-tensioned slab work? Concrete scanning in-house or by a partner?**                                                                                                                                                                     | wave 2 pages; block-wall lines on door and wall-removal pages                 |
| Q6  | **Typical durations** — an AC hole, a door opening — as ranges.                                                                                                                                                                                                               | answer blocks on the job pages                                                |
| Q7  | **Insurance, +1,000 projects, founded 2005** (roadmap 1.6–1.8) — keep with proof, or remove?                                                                                                                                                                                  | §A, §B; the hero and trust bar                                                |
| Q8  | **Response time and "ללא התחייבות"** — is there a real policy?                                                                                                                                                                                                                | CTA wording (§C)                                                              |
| Q9  | Will you **review each new page** — and the four guides and five service pages already under your name — before it goes live signed by you?                                                                                                                                   | bylines (§J)                                                                  |
| Q10 | Should the ממ״ד pages be **"calm"** — no seasonal pop-up card?                                                                                                                                                                                                                | `live.config.mjs` calm-page list, when ממ״ד pages exist                       |
| Q11 | **Google Business Profile** — does one exist? If not, create it. Publish a street address for directories?                                                                                                                                                                    | city pages (hard gate), `sameAs`, reviews (§B, §F)                            |

---

## Verified during the 2026-08-16 audit — no action needed

- Phone `055-6601006` and email `info@betonplus.co.il` are consistent everywhere they appear.
- `GTM-KWGGH438` returns HTTP 200 and is present in the live HTML.
- No `Review` or `AggregateRating` JSON-LD is emitted anywhere in `out/`.
- ~~Prices on `/pricing/` match `services[].priceFrom` and match the FAQ.~~ Superseded 2026-10-24 —
  no prices are published (§C).
- All 15 content routes carry exactly one `<h1>` and one self-referencing canonical.
- Brand-token contrast passes AA: `.btn-cta` (amber `#f59e0b` on brand `#1f2a37`) is **6.77:1**,
  `.eyebrow` steel on white **5.17:1**, muted on white **7.56:1**, footer white on brand **14.54:1**.
