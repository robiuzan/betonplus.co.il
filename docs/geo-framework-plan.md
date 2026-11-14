# GEO framework plan — בטון פלוס

The generic "GEO & site-wide optimization framework" run on betonplus.co.il: a fresh competitive gap
analysis, the plan page by page, and the Hebrew content blocks ready to paste.

> **Status: Waves A + B (§9.2) are built** — approved in chat by the user on 2026-11-13
> ([business-facts.md](business-facts.md) §J); they go live with the first deploy after the commit
> that adds this line (add its date and Pages id here once it is live). The owner's own re-read of
> the Wave B blocks is still open (business-facts §K Q16), and the optional `llms.txt` brand note
> (§5.8) is held until he answers §K Q18. Everything else — the new job-page briefs (§6 C), the
> guides (§7, Wave C) and the new job pages (Wave D) — is still a proposal: nothing from it is on
> the site.
>
> Written 2026-11-13 for the site operator and the owner, אור שוורץ. Every Hebrew block was written to
> [business-facts.md](business-facts.md) and [content-standards.md](content-standards.md), checked by
> a fact checker per section and by two whole-document checks (query ownership, links and the swap
> test; Hebrew wording). Nothing more ships until the steps in §9 — and every new block on a page
> signed by אור שוורץ waits for his re-read.

**How to read it**

| §     | What it is                                                                                |
| ----- | ----------------------------------------------------------------------------------------- |
| 1     | The summary — where the site stands and the five moves that matter most                   |
| 2     | The gap analysis against three benchmarks (framework Phase 3)                             |
| 3     | How each framework item is adapted to this site's rules                                   |
| 4     | The page-by-page change list, with the owner step each change needs                       |
| 5     | The homepage and static pages (framework Phases 1–2)                                      |
| 6     | The five service clusters — pillar blocks, job-page blocks, new job-page briefs           |
| 7     | The guides engine — the question map, ten guide briefs, the seasonal calendar (Phase 3.1) |
| 8     | Internal linking — hub and spoke, before and after (Phase 4)                              |
| 9     | When you decide to build it — where each block goes, the order, the gates                 |
| 10    | Questions for the owner                                                                   |
| 11    | Other findings from this run                                                              |
| A · B | The rules card every block follows · the decisions taken where sections first disagreed   |

**Evidence.** Our pages were measured on the built site (`out/`, byte-identical to production since the
2026-10-29 deploy). The benchmarks were re-read on 2026-11-13 and each key claim was re-fetched by a
second reader. The search sweep used this environment's WebSearch tool, which is not a Google results
page: no rankings, search volumes or traffic are claimed anywhere in this file. The raw research files
were kept outside the repository.

**Conventions.** English explains; Hebrew in a blockquote or a table cell is copy for the site.
`[OWNER: …]` marks a sentence that waits for an answer from אור שוורץ (§10); `[SOURCE: …]` marks a fact
that must be read at its official source before it ships. A route written as plain text with
"(מתוכנן)" is a planned page — it is never linked until it exists. Notes cite the rules in Appendix A
("rules card A4") and the decisions in Appendix B ("D9").

## 1. Summary

**Where the site stands.** betonplus.co.il is smaller than its three strongest competitors (30 URLs
against 123–141) but deeper where it counts: its job pages run about twice their length, every legal
line cites the official text (none of the three links one for a permit, engineer or ממ״ד rule), and it has one set of facts with no price to
contradict. Its weak points are **reach and recognition**, not quality: the brand and the area appear
inside the page body on 1 page of 26; the guides are linked from neither the header, the footer nor
the homepage; two of the five services have no sub-pages; the buyer's first questions — how is it
priced, what does the time depend on, what should I check, what should I prepare — have no
structured answer on the service pages; and in 40 searches with this environment's search tool the
site did not appear once, while its brand name returned a different business.

**The five moves that matter most, in order:**

1. **Make the site findable as an entity — owner work, not copy.** Request indexing in Search
   Console for the pages that went live on 2026-10-27, and create or verify the Google Business
   Profile (Q11). No block in this document does more than these two steps (§11).
2. **Make the depth already on the site reachable** — guides in the footer and on the homepage, a
   sibling grid on every job page built from the registry, `/pricing/` linked from the 15 pages that
   miss it, the first spokes for the floor/ceiling and wire-saw pillars (§8). No owner step for most
   of it.
3. **Answer the buyer's first questions on each service page** — one entity sentence, the five-row
   "בקצרה" card under the answer block, "מה משפיע על המחיר" and "מה לברר לפני שמזמינים", each true
   only for that service (§6). One re-read batch for אור שוורץ.
4. **Publish the two guides no competitor answers well** — how to prepare an apartment for concrete
   sawing (§7.1), and how to choose a contractor and what a quote must state (§7.2); then the other
   eight briefs (§7.3–§7.10), the inch table first among them (two of three competitors get the inch
   wrong).
5. **A homepage hero that converts on the channel buyers use** — a WhatsApp button beside the call
   button, the hours, and a static "what do you need to open?" selector that sends each need to its
   page with a prefilled WhatsApp message (§5).

**What the framework asked for and this plan does not do:** price ranges or per-unit prices (the owner
publishes no figures), warranty / insurance / certification badges (none is true or on record), an
emergency option (there is no emergency service), durations (an open owner question, Q6), and city
pages (gated on a Google Business Profile and real local jobs). §3 shows what replaces each one.

**What is in the document:** the gap analysis (§2), the adaptation table (§3), the change list for
every page (§4), copy for the homepage and six static pages (§5), the five service clusters with 7
job-page block sets and 13 new job-page briefs (§6), the question map, 10 guide briefs and a seasonal
calendar (§7), the linking spec with before/after numbers (§8), the build order and gates (§9), the
owner questions (§10) and seven other findings (§11).

## 2. Competitive gap analysis (Phase 3)

**Benchmarks**, re-read on 2026-11-13: concrete-pro.co.il (35 pages), sela-nisur.co.il (all 141
sitemap URLs) and aloni-drilling.co.il (40 pages) — the three strongest contractors in
[competitors.md](competitors.md). Plus a 40-run sweep with this environment's WebSearch tool (not a
Google results page: no rankings, volumes or traffic are claimed anywhere here). Our side is measured
on the built site (`out/`, identical to production since 2026-10-29). A second reader re-fetched the key
competitor claims; the verdicts are in §2.4.

### 2.1 The gap summary — three bullets

- **Depth and technical specifications.** They publish what we have deliberately left out:
  **price tables on most money pages, durations in hours, and size tables in inches** — and real job
  photos, videos and (for one of them) a Google review widget. They also have far more pages: 23–36
  job pages and 25–61 articles each, against our 7 and 7; their main sawing page runs up to about
  3,100 words against our 771–1,055-word pillars. **But almost none of their numbers survive a
  second look**: every one of the three contradicts its own prices (one door opening is quoted four
  to six different ways on one site), two of three get the inch wrong (2.63 cm instead of 2.54), and
  none links a single official source for a permit, engineer or ממ״ד rule. Our job pages are already
  deeper than theirs (1,805–2,205 words in the page body against roughly 400–1,600), and our rules are
  sourced. **What we are missing is not more words — it is the structured answer a buyer looks for
  first:** how the price is built, what the time depends on, what to check, what to prepare, and the
  inch table done right. That is what §5–§7 add, without a single figure the owner has not given.
- **Internal link flow.** They put **every job page one click from every page** (aloni's header links
  all 23 job pages and 39 city pages; sela's header all 23 service pages) and their homepages push
  links into articles (concrete-pro: 15 of 39 homepage body links go to articles). Our header has the
  5 pillars but **no job page and no guide**; the footer has the 7 jobs but **no guide**; the homepage
  links to **no guide**; and **15 pages do not link to `/pricing/`**. Where it counts we are already
  tighter than all three: every pillar links 100% of its own jobs in its own text (sela's drilling page
  names none of its 7 children in its text — only a template grid reaches them; concrete-pro's job
  pages have no sibling block), 6 of 7 jobs link all their siblings, and
  every guide links 2–3 pillars and 2–5 jobs (most of sela's and aloni's articles link no job page).
  The gap is reach, not structure: guides are hard to find, two pillars have no spokes, and pillar
  copy has no link inside a sentence (§8).
- **Questions they answer that we ignore.** Not the number of questions — we carry about 228
  distinct question headings and FAQ questions on 26 pages, the same density as theirs — but **which
  ones**: "כמה זמן לוקח…" (they answer in hours; we cannot until the owner gives ranges, Q6), "כמה
  זה 4 צול בס״מ" (they answer, mostly wrongly; we have no page), "איך בוחרים קבלן ניסור בטון" and
  "מה צריך להכין לפני ניסור בדירה" (they answer generically — and the search sweep found **no good
  answer to the preparation question on any contractor site**), the weight of a concrete piece, and
  power on site. Price-with-a-number stays an expected loss by the owner's decision
  ([keyword-map.md](keyword-map.md) §8.4). The ממ״ד drilling question has no sourced contractor
  answer anywhere in the sweep — and we already have one live.

### 2.2 The evidence — us against the three

| Measure                                        | betonplus.co.il                                | concrete-pro.co.il                                      | sela-nisur.co.il                                                                    | aloni-drilling.co.il                              |
| ---------------------------------------------- | ---------------------------------------------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------- |
| Sitemap URLs                                   | 30                                             | 123                                                     | 141                                                                                 | 125                                               |
| Job / sub-service pages                        | 7                                              | 36                                                      | 23                                                                                  | 23                                                |
| City / area pages                              | 0 (gated)                                      | 47                                                      | 5                                                                                   | 39                                                |
| Articles / guides                              | 7                                              | 25                                                      | 61 (+ 32 case studies)                                                              | 42                                                |
| Words on the main sawing page                  | 771–1,055 (each pillar)                        | about 3,070                                             | 403–956 per service page                                                            | about 2,460 (hub)                                 |
| Words on a job page                            | 1,805–2,205                                    | 550–1,608                                               | 403–956                                                                             | 801–1,009                                         |
| Price figures                                  | none (owner decision)                          | 41 price tables on 36 of 123 pages                      | on 21 of 23 service pages                                                           | on most money pages                               |
| Their prices agree with each other?            | —                                              | no — one door opening at 4 different prices on 4 pages  | no — one door opening quoted 6 ways                                                 | no — one AC hole at 3 different prices on 3 pages |
| Inch conversion                                | none yet                                       | wrong (2.63 cm)                                         | right (2.54 cm)                                                                     | wrong (2.634 cm)                                  |
| Links to an official source (law, HFC, gov.il) | on every legal line (Nevo, oref.org.il)        | 0 to oref.org.il; the law cited by section with no link | 0 on all 141 pages                                                                  | 0                                                 |
| Durations                                      | none (Q6)                                      | in hours, on 2 pages                                    | loose ranges                                                                        | 2 loose numbers                                   |
| Proof of real work                             | none — AI illustrations under a site-wide note | 9-photo gallery, a short video                          | 32 case studies with photos and video                                               | 4 videos, 25 Google reviews (all 2 years old)     |
| `FAQPage` / `Service` schema                   | 20 routes / every service and job page         | some pages / some pages                                 | 6 URLs / none                                                                       | 7 of 40 pages / none                              |
| Every job page in the header                   | no (pillars only)                              | 5 of 36                                                 | all 23                                                                              | all 23                                            |
| Parent pages link their job pages              | yes — each pillar 100% of its own              | the services hub 30 of 36; the sawing page 23           | no hub (404); the drilling page 0 of its 7 in its text (a template grid links them) | job sidebars: 13 of 14 sawing, 5 of 9 drilling    |
| Articles that link no job page                 | 0 of 7                                         | —                                                       | 28 of 61 link no service page                                                       | 9 of 14                                           |
| WhatsApp in the hero                           | no (sticky bar only)                           | none on the whole site                                  | no (menu and footer)                                                                | no (one button, linked to `#`)                    |
| Last change                                    | 2026-10-27 (pages), 2026-10-29 (images)        | 2026-04-19                                              | 2026-10-27 (one article); service pages 2025                                        | 2026-03-09 (price page); articles 2024            |

Our numbers: the built site, measured 2026-11-13 (word counts are the visible text of the page body,
breadcrumb to FAQ). Theirs: the re-read of 2026-11-13, each key claim re-fetched by a second reader
(§2.4).

### 2.3 Where we are already ahead — keep it

- **Sourced rules.** Every permit, engineer, noise-hours and ממ״ד line links the official text, with
  "מידע כללי ולא ייעוץ משפטי, נכון ל-…". None of the three links one.
- **One source of facts.** No price to contradict, one set of hours, one phone.
- **Job pages that answer the job**, at roughly twice their depth, each with a decision table and its
  own "what to send us for a quote" list.
- **A named owner** who signs only the pages he has read.
- **Schema that matches the page** — `Service`, `FAQPage` only where the questions show, dates.

### 2.4 Second-reader verdicts on the competitor claims

A second reader re-fetched the cited pages and tried to refute each key claim.

| Benchmark            | Claims checked | Confirmed | Refuted | What the second reader corrected                                                                                                                                                                                                                                                                                                            |
| -------------------- | -------------- | --------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| concrete-pro.co.il   | 18             | 17        | 1       | One 2026 city page does show a photo filed as that job (the first read said no case had one). Price tables are on 36 of its 123 pages, not 15 of 35. Its price list explains why a single hole costs more than one in a large job, so "contradicts itself" is weak for that table — the door-opening contradiction across four pages stands |
| aloni-drilling.co.il | 15             | 14        | 1       | Its price page says removal is "usually" included and sometimes priced separately — a hedge, not a contradiction. Some "contradictions" compare different thicknesses; the AC-hole prices on three pages stand                                                                                                                              |
| sela-nisur.co.il     | 15             | 15        | 0       | Its drilling parent links none of its 7 child pages in the text, but a template grid on the same page links all 7, so they are still reachable                                                                                                                                                                                              |

Nothing in §2.1 or §2.2 rests on a refuted claim.

### 2.5 What not to copy

Their price figures and tables, their years-in-business, "leading company", nationwide and insurance
lines, their ממ״ד wording, review widgets with no source, city pages without a local job, and any of their text or
structure ([competitors.md](competitors.md) §5). Their errors are a reason to be right, not material.

## 3. How the framework is adapted to this site

The framework is generic. Four of its asks would break rules this site already lives by (recorded in
[business-facts.md](business-facts.md) and [content-standards.md](content-standards.md)), so the plan
keeps the goal of each ask and changes the means.

| Framework item                                                                                                       | Already on the site (measured 2026-11-13)                                                                                                                                                                                                             | What this plan adds                                                                                                                                                                                                                    | Adapted or not done — and why                                                                                                                                                                                                                                                                                   |
| -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1.1 Entity reinforcement** — brand + core service + area together on every core page                               | On every page **outside** the body: `<title>`, logo alt, footer ("גוש דן והמרכז, ישראל"), `GeneralContractor` JSON-LD. **Inside** the body only on `/about/` (1 of 26 pages). The 5 pillars and 7 jobs never name "בטון פלוס" or the area in the body | One hero sentence per pillar (§6, A1), one entity line per job page (§6, B1), one sentence each on six static pages (§5.7) and the homepage lead (§5.1) — 19 sentences, each built differently                                         | Not a keyword pattern: a repeated "בטון פלוס — ניסור בטון בגוש דן" line on every page would fail the swap test (content-standards §2) and the one-URL-per-query rule (keyword-map §8). The real entity gap is off-site — a Google Business Profile and `sameAs` (owner, Q11)                                    |
| **1.2 Direct answer block** — 3–4 sentences: what it includes, price ranges or the cost model, timeframe or warranty | 26 of 26 pages open with a question H2 and a 39–60-word answer. The cost model is in it only on `/pricing/`; no answer says what the duration depends on                                                                                              | A five-row **"בקצרה" card** directly under each pillar's answer: what is included · how it is priced · what the duration depends on · when an engineer is needed · where we work (§6, A2)                                              | **Price ranges → the cost model**, no figure (owner decision 2026-10-22). **Timeframe → what makes a job longer or shorter**, no number (durations are owner question Q6). **Warranty → nothing**: no warranty is on record. One answer block per page stays the rule (the job and guide registries enforce it) |
| **1.3 Trust badges** — certified, standards, multi-year written warranty, insurance                                  | Byline "מאת אור שוורץ" with dates on 19 pages; chips and a trust bar on `/` and `/about/` only                                                                                                                                                        | Three chips per pillar from confirmed facts only: "באלמנט נושא — רק עם מהנדס" · "הבעלים בשטח" · "ללא מינימום — גם לקידוח בודד" (drilling) · "חיתוך נקי ושקט" · "עמידה בלוחות זמנים" (§6, A5)                                           | **Not done:** insurance is **not true** (owner, 2026-10-25); no licence, certification, standard or warranty is on record. Writing any of them is a stop-ship (qa-build-gate). The proof that would move trust — a Google Business Profile, real job photos, real reviews — only the owner can supply           |
| **2. Homepage pivot + hero** — core service first; call buttons, emergency dispatch, quick quote / service selector  | Title and H1 already lead with ניסור בטון; the services grid and a row of all 7 job pages; hero has call + form, **no WhatsApp**                                                                                                                      | A WhatsApp button and the hours line in the hero; a static **"what do you need to open?" selector** — each need links to its page and offers a WhatsApp message prefilled for that need; a short core-service block; a guides row (§5) | **No emergency option** — the business has no emergency service and is not open 24/7; the announcement-bar gate bans that wording. **No pop-up quote form** — modals are banned (mobile-ux §3); the selector is plain links                                                                                     |
| **3. Gap analysis** against a benchmark                                                                              | `competitors.md` (dated 2026-10-24)                                                                                                                                                                                                                   | A fresh re-read of three benchmarks and a 40-run search sweep (§2)                                                                                                                                                                     | —                                                                                                                                                                                                                                                                                                               |
| **3. Costs** on every service and sub-service page                                                                   | `/pricing/` explains what builds the price; 7 job pages carry "ממה מורכב המחיר"; "per hole, no minimum" on 10 pages                                                                                                                                   | "מה משפיע על המחיר" on each pillar — drivers true only for that service — closing with a link to `/pricing/` (§6, A3); `/pricing/` linked from the 15 pages that miss it (§8.5)                                                        | **No figure, no per-unit price.** Drilling may say "מחיר לכל קידוח, ללא מינימום הזמנה — גם לקידוח בודד"; sawing stays in trade wording ("בענף") until the owner names his unit (Q2)                                                                                                                             |
| **3. Process** step by step                                                                                          | Each pillar has its own 4 steps; the homepage and `/services/` share 5 generic steps; the 7 job pages have prose but no numbered steps                                                                                                                | A 5–7-step list per job page, built only from what that page already says (§6, B2)                                                                                                                                                     | No `HowTo` schema (schema-graph §7)                                                                                                                                                                                                                                                                             |
| **3. Buyer's guide** — what to check before hiring                                                                   | No page has one                                                                                                                                                                                                                                       | "מה לברר לפני שמזמינים" on each pillar (§6, A4) and the guide "how to choose a contractor and what a quote must state" (§7.2)                                                                                                          | It never tells the reader to check insurance, a licence or years **as a reason to choose us** — the site can claim none of them                                                                                                                                                                                 |
| **3.1 Educational content engine**                                                                                   | 7 guides, each with official sources and links to 2–3 pillars and 2–5 jobs                                                                                                                                                                            | The question map (§7.0), ten guide briefs with draft answer blocks (§7.1–§7.10), a seasonal publishing calendar (§7.11)                                                                                                                | Seasonal **demand** is not recorded anywhere in the research, so the calendar is a publishing rhythm, not a forecast                                                                                                                                                                                            |
| **4. Hub and spoke** — the hub links every sub-service and location page; every sub-page links all its siblings      | `/services/` lists every pillar and job; each pillar links 100% of its jobs; 6 of 7 jobs link all siblings; no broken internal link                                                                                                                   | A sibling grid derived from the pillar (it can never miss one), guides in the footer and on the homepage, `/pricing/` links, in-sentence links inside pillar copy, the first spokes for the two pillars that have none (§8)            | **No location pages and no city links.** City pages are gated on a verified Google Business Profile, a real local job and three city-specific procedures (keyword-map §6); the 14 city chips stay plain text                                                                                                    |

## 4. Page-by-page change list

What each page gets, where the copy is in this document, and what has to happen before it can ship.

**Before it ships** — the owner step each change needs:

- **✍️ re-read** — the page is signed "מאת אור שוורץ", so new or changed words need his re-read
  and a dated row in business-facts §J before deploy.
- **🆕 new page** — ships unsigned (dates only) until he has read it; signed after his approval.
- **🔶 owner answer** — waits for an open owner question (§10).
- **✅ no owner step** — no new claim, on a page that carries no byline. Still checked against the
  rules like everything else, and worth showing him before deploy.

| Page                                                | Changes                                                                                                                                                                                              | Copy in          | Before it ships                                                                       |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- | ------------------------------------------------------------------------------------- |
| `/`                                                 | Hero: lead with brand + service + area, a WhatsApp button, the hours line, 3 chips; the "what do you need to open?" selector; a core-service block; a guides row; new section order                  | §5.1–§5.5        | ✅ (the hours line: confirm the hours first — they are still 🔶 in business-facts §A) |
| `/` and `/faq/` — the shared FAQ answer on duration | Replace "רוב העבודות מסתיימות תוך מספר שעות" with an answer that states no duration, or keep it with the owner's confirmation                                                                        | §5.6             | 🔶 Q6                                                                                 |
| `/services/`                                        | Entity sentence in the hero lead                                                                                                                                                                     | §5.7             | ✅                                                                                    |
| `/pricing/` · `/service-areas/` · `/faq/`           | Entity sentence in the hero lead; links to `/pricing/` where missing                                                                                                                                 | §5.7, §8.5       | ✅                                                                                    |
| `/services/wall-sawing/`                            | Hero lead · "בקצרה" card · "מה משפיע על המחיר" · "מה לברר לפני שמזמינים" · chips · FAQ additions · in-sentence links                                                                                 | §6.1 A, §8.6     | ✍️ re-read                                                                            |
| `/services/core-drilling/`                          | The same seven blocks                                                                                                                                                                                | §6.2 A, §8.6     | ✍️ re-read                                                                            |
| `/services/floor-ceiling-sawing/`                   | The same seven blocks; first cross-links in                                                                                                                                                          | §6.3 A, §8.3     | ✍️ re-read                                                                            |
| `/services/wire-saw/`                               | The same seven blocks; first cross-links in                                                                                                                                                          | §6.4 A, §8.3     | ✍️ re-read                                                                            |
| `/services/demolition/`                             | The same seven blocks                                                                                                                                                                                | §6.5 A, §8.6     | ✍️ re-read                                                                            |
| 7 job pages                                         | Entity line · numbered steps · at most one FAQ addition · the sibling grid (template)                                                                                                                | §6.x B, §8.2     | ✍️ re-read (the sibling grid alone is ✅ — it adds links, not words)                  |
| `door-opening` · `wall-removal`                     | A block-wall section (block walls confirmed, Q5) — on wall-removal the answer block changes in the same edit                                                                                         | §6.1 B4, §6.5 B4 | ✍️ re-read                                                                            |
| 7 guides                                            | New in-copy sentences: links to the job pages three of them serve only from the sidebar today, guide ↔ guide links, and a `/pricing/` link on each; `wire-saw` added to two guides’ related services | §8.4, §8.5       | ✍️ re-read — and no frozen sentence may be touched or split                           |
| `/about/` · `/faq/` · `/services/`                  | One `/pricing/` sentence each; `/faq/` also gains two link sentences under its method tables                                                                                                         | §8.4.4, §8.5     | `/about/`: ✍️ show him (the sentence sits outside his biography); the others ✅       |
| All pages — footer                                  | A "מדריכים" column with the 7 guides                                                                                                                                                                 | §8.4             | ✅                                                                                    |
| `public/llms.txt`                                   | The two hubs, the per-hole term, one line per guide, the author line, the jobs not offered                                                                                                           | §5.8             | ✅                                                                                    |
| New job pages (13 briefs)                           | Briefs with draft answer blocks; each needs its query reserved in keyword-map §8 first                                                                                                               | §6.x C           | 🆕 — several also 🔶 (named in each brief)                                            |
| New guides (10 briefs)                              | Briefs with draft answer blocks                                                                                                                                                                      | §7.1–§7.10       | 🆕 — some need a primary source opened first (named in each brief)                    |
| Announcement bar                                    | At most two new seasonal lines, quoted from sentences the site already shows                                                                                                                         | §7.11            | 🔶 a new owner approval of the register (any wording change needs one)                |

Not changed anywhere: titles, meta descriptions, existing answer blocks and FAQ answers, the owner's
biography, the eight frozen sentences, the sticky mobile bar (two actions), JSON-LD types and counts
(`FAQPage` stays on exactly the 20 routes that carry it today; a new FAQ pair joins its page's
existing `FAQPage`).

## 5. Homepage and static pages

**Today.** `/` opens with an eyebrow, an H1 that carries ניסור בטון, the manifest's `shortPitch` as the lead, a call button, a form button and three chips. The brand first appears at word 338 of `<main>` (it fails the entity test). There is no WhatsApp action inside the hero, and no single guide is linked inside `<main>`: the only guides link sits in the updates strip, which the live script has hidden since 31/10/2026 (checked on the live site, 2026-11-13). `/services/`, `/pricing/`, `/service-areas/` and `/faq/` never name the brand inside `<main>`, and the `/contact/` and `/guides/` heroes name neither the brand nor the area. `/about/` is the only static page that passes the entity test. Everything below is a proposal. The title, the meta description and every owner-approved line stay as they are (5.6).

### 5.1 Hero

| Field                                | Today                                                                                                          | Proposed (Hebrew)                                                                                                     |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Eyebrow                              | ניסור וקידוח בטון ביהלום                                                                                       | ניסור, קידוח והריסה מבוקרת ביהלום                                                                                     |
| H1                                   | ניסור בטון וקידוח יהלום — מדויק, נקי ובטוח                                                                     | ניסור בטון וקידוח יהלום — חיתוך בקו מסומן, בלי שבירה                                                                  |
| Lead                                 | חיתוך וקידוח בטון מדויק ביהלום — פותחים פתחים, מנסרים וקודחים בכל מבנה בלי לפגוע בו, בלוח זמנים ובבטיחות מלאה. | בטון פלוס — ניסור וקידוח בטון ביהלום בגוש דן והמרכז: פתחים לדלתות ולחלונות, מעברים לצנרת ולמזגן, ופתחים ברצפה ובתקרה. |
| Button 1 (call, `hero-call`)         | התקשרו 055-6601006                                                                                             | התקשרו 055-6601006                                                                                                    |
| Button 2 (WhatsApp, `hero-whatsapp`) | —                                                                                                              | שלחו תמונה בוואטסאפ                                                                                                   |
| Text link (form, `hero-form`)        | קבלו הצעת מחיר (an outline button)                                                                             | או מלאו **טופס הצעת מחיר**                                                                                            |
| Hours line                           | —                                                                                                              | שעות פעילות: א׳–ה׳ 07:00–18:00 · ו׳ 07:00–13:00                                                                       |
| Chips (3)                            | באלמנט נושא — רק עם מהנדס · עמידה בלוחות זמנים · חיתוך נקי ושקט                                                | באלמנט נושא — רק עם מהנדס · הבעלים בשטח · חיתוך נקי ושקט                                                              |

Notes:

- **Lead and entity.** The lead is 18 words. Its first nine carry the brand, ניסור וקידוח בטון and גוש דן והמרכז, so the area is at word 23 of `<main>`, after the eyebrow and the H1 (today the brand is at word 338). Every phrase is live: the area (business-facts §E) and the four job types (the job pages). The occupied-buildings clause sits in 5.3 only, so the hero and the services block do not repeat each other. Put the lead in a new home-hero field in `lib/site.ts`; `site.shortPitch` is synced from the roster (golden rule 2), so it is not edited and still feeds the footer.
- **H1.** It keeps ניסור בטון first, as the homepage owns that query (keyword-map §8). The three adjectives become one specific claim that the site already makes: «בניסור יהלום לאורך קו מסומן מראש, ולא בשבירה» (wall-sawing answer block) and «יהלום — חיתוך בלי שבירה» (the hero side card).
- **`hero-whatsapp`.** It uses the existing `whatsappHref` (prefill «היי, הגעתי דרך האתר ואשמח לקבל הצעת מחיר לניסור/קידוח בטון.») and the `whatsapp` button variant, as `pricing-whatsapp` does, and opens in a new tab like the sticky bar (`target="_blank"`, `rel="noopener noreferrer"`). Add it to the ux-cro-security §4 inventory.
- **`hero-form`** keeps its id and its target `/contact/`. It becomes a text link because the form is the third goal, after a call and WhatsApp. The anchor «טופס הצעת מחיר» matches the existing `sidebar-form` / `jobcard-form` label.
- **Hours.** Render them through the existing `Hours` component, which isolates each range as LTR; printed as a plain string, `site.hours` turns into 18:00–07:00 (the note on `hoursLines`). `[OWNER: hours still 🔶 in business-facts §A]`.
- **Chips.** The homepage keeps its own three. «עמידה בלוחות זמנים» gives way to «הבעלים בשטח», because the schedule promise already appears three more times on the page (trust bar, why-us card, process step 4). «ללא מינימום — גם לקידוח בודד» belongs to drilling pages, so it stays in the trust bar only.
- **Above the fold at 360×640.** Estimated from the CSS classes, not measured in a browser. Visible: the announcement bar, the header (logo, «חייגו», menu), the eyebrow, the H1, the lead and the call button. The WhatsApp button, the form link, the hours and the chips fall below the fold or behind the sticky bar, which keeps call and WhatsApp in reach. If the H1 wraps to four lines, the call button slips under the sticky bar, so check at 360 px before shipping.
- **What stays:** the gradient, `hero-call` and its label, and the desktop side card (5 · 14 · גוש דן · יהלום). Those values come from the data and the fact rows, so they cannot drift.

**Against the benchmarks** (re-read and re-checked on 2026-11-13, §2): concrete-pro's hero is a three-field form and a phone text link, with no WhatsApp anywhere; sela-nisur's is one pop-up form button; aloni's hero button links to «#».
Ours would be the only hero with call, WhatsApp and a form link side by side under the published hours. It would also be the only one where a visitor picks the job and gets a WhatsApp message that already names it, with no form and no pop-up (5.2).

### 5.2 Service selector — "quick quote without a form"

This is a static block of links, with no pop-up and no script, placed directly under the hero. Each row has two controls: a link to the page that answers the need, and a WhatsApp button whose message already names the need. It replaces nothing on `/services/`, where `serviceChooser` stays exactly as it is.

> **הצעת מחיר בלי טופס** (eyebrow)
>
> **בחרו את העבודה — ההודעה בוואטסאפ כבר מוכנה** (H2)
>
> כל שורה מובילה לעמוד שמסביר את העבודה; כפתור הוואטסאפ שלידה פותח הודעה שאומרת לנו במה מדובר, ואתם רק מצרפים תמונה.

| Key · `data-cta`                    | Need (link text)                     | One-line answer                                                                                                                                                    | Target page                                | WhatsApp prefill                                                                                                                                                |
| ----------------------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| door · `selector-door-whatsapp`     | פתח לדלת בקיר בטון                   | ניסור יהלום עד מפלס הרצפה, במידות שקבעו ספק הדלת או מהנדס הקונסטרוקציה.                                                                                            | `/services/wall-sawing/door-opening/`      | היי, הגעתי מדף הבית באתר ואשמח לקבל הצעת מחיר. העבודה: פתח לדלת בקיר בטון — חדש או הרחבה של פתח קיים. אשלח תמונה של הקיר ואת מידות הפתח.                        |
| window · `selector-window-whatsapp` | חלון חדש או הגדלת חלון               | ניסור במידת הפתח שנקבעה בכתב; הגוש נתמך מבפנים והאזור שמתחת לחלון מגודר.                                                                                           | `/services/wall-sawing/window-opening/`    | היי, הגעתי מדף הבית באתר ואשמח לקבל הצעת מחיר. העבודה: חלון חדש, הגדלת חלון או הפיכת חלון לדלת בקיר בטון. אשלח תמונה של הקיר ואת המידות.                        |
| ac · `selector-ac-whatsapp`         | חור למזגן                            | מעבר עגול לצנרת, לניקוז ולכבל — בנקודה, בקוטר ובשיפוע שמתקין המיזוג קבע.                                                                                           | `/services/core-drilling/air-conditioner/` | היי, הגעתי מדף הבית באתר ואשמח לקבל הצעת מחיר. העבודה: קידוח חור למזגן בקיר בטון. אשלח תמונה של הקיר ואת הנקודה והקוטר שהמתקין קבע.                             |
| mamad · `selector-mamad-whatsapp`   | מעבר למזגן או לצנרת בקיר ממ״ד        | קדח למעבר בעל אישור פיקוד העורף, רק לפי הנחיה בכתב של מהנדס קונסטרוקציה; המעבר עצמו אינו כלול.                                                                     | `/services/core-drilling/mamad/`           | היי, הגעתי מדף הבית באתר ואשמח לקבל הצעת מחיר. העבודה: קידוח בקיר ממ״ד למעבר מזגן או צנרת. אשלח תמונה של הקיר, את פרטי המעבר שנבחר ואת הנחיית המהנדס אם כבר יש. |
| dryer · `selector-dryer-whatsapp`   | חור למייבש כביסה                     | חור יציאה עגול למייבש מפליט, בקוטר ובכיוון שבהוראות היצרן.                                                                                                         | `/services/core-drilling/dryer-vent/`      | היי, הגעתי מדף הבית באתר ואשמח לקבל הצעת מחיר. העבודה: חור יציאה למייבש כביסה. אשלח תמונה של הקיר ואת הקוטר שבהוראות היצרן.                                     |
| hood · `selector-hood-whatsapp`     | חור לקולט אדים או לוונטה             | חור עגול לצינור של קולט שפולט החוצה או של ונטה, בקוטר שבהוראות היצרן.                                                                                              | `/services/core-drilling/range-hood/`      | היי, הגעתי מדף הבית באתר ואשמח לקבל הצעת מחיר. העבודה: חור לקולט אדים או לוונטה. אשלח תמונה של הקיר ואת הקוטר שבהוראות היצרן.                                   |
| wall · `selector-wall-whatsapp`     | הורדת קיר בטון בדירה                 | מנתקים את הקיר מהתקרה ומהרצפה בניסור יהלום ומוציאים אותו בחלקים. מחיצת בטון מורידים אחרי שמהנדס אישר בכתב שאינה נושאת, וקיר נושא רק לפי תוכנית חתומה ובהיתר בנייה. | `/services/demolition/wall-removal/`       | היי, הגעתי מדף הבית באתר ואשמח לקבל הצעת מחיר. העבודה: הורדת קיר בטון בדירה. אשלח תמונה של הקיר ושל מיקומו בדירה, ותוכנית מהנדס אם כבר יש.                      |
| slab · `selector-slab-whatsapp`     | פתח ברצפה או בתקרה — למדרגות או לפיר | ניסור בעומק מבוקר לפי תוכנית קונסטרוקטור; החלק החתוך נתמך ומורד לקומה שמתחת ולא נופל.                                                                              | `/services/floor-ceiling-sawing/`          | היי, הגעתי מדף הבית באתר ואשמח לקבל הצעת מחיר. העבודה: פתח ברצפה או בתקרה מבטון. אשלח תמונה, את המידות ואת תוכנית המהנדס אם כבר יש.                             |
| thick · `selector-thick-whatsapp`   | חיתוך קורה, עמוד או יסוד עבה         | כבל יהלום, בלי מגבלת עומק חיתוך — אחרי תמיכה זמנית ולפי הנחיית מהנדס.                                                                                              | `/services/wire-saw/`                      | היי, הגעתי מדף הבית באתר ואשמח לקבל הצעת מחיר. העבודה: חיתוך קורה, עמוד או יסוד בטון. אשלח תמונה, מידות משוערות ואת הנחיית המהנדס אם כבר יש.                    |

Under the list, one line:

> עבודה אחרת? **איך יודעים איזה שירות מתאים לעבודה שלי** (→ `/services/`)

Notes:

- **Where each answer comes from.** Each one restates live copy: the door, window, AC, dryer and hood job leads; the wall-removal answer block, including its partition rule; the floor-ceiling answer block («נתמך ומורד … ולא נופל»), with the plan now governing the cut; the wire-saw meta description («אין מגבלת עומק חיתוך … לפי תמיכה והנחיית מהנדס»); and the ממ״ד page's scope as approved on 2026-10-27 (Q13: the engineer's written instruction first; Q14: the passage is not included).
- **Wall row.** The label says «קיר בטון» because the wall-removal page leaves block walls out until the owner approves the D3 change.
- **ממ״ד row.** Static homepage markup, not a live-kit surface, so the calm-list rule (Q10) does not reach it. The prefill names no product and only lists what the customer sends, as the job page's checklist does («איזה מעבר בעל אישור פיקוד העורף נבחר», «הנחיית מהנדס הקונסטרוקציה לקדח, אם כבר יש»).
- **Prefills.** All of them start «היי, הגעתי מדף הבית באתר…», so the owner can tell a homepage lead from a job-page lead (job pages say «הגעתי מהעמוד …»). Build them with the existing `whatsappHrefFor(text)` and keep the rows as data in `lib/site.ts` (CLAUDE.md §5).
- **Link text and query ownership.** Each link goes to the page that owns that query. The slab and thick-element labels avoid the reserved «פתח למדרגות בתקרה» and «ניסור קורת בטון»; re-point the two rows when those pages ship. The «עבודה אחרת?» line uses `/services/`' own answer-block question; the hub anchor «כל שירותי הניסור והקידוח» appears once, at the end of the services section (5.5).
- **Tap targets.** Each row's link and button stay 44 px tall and 8 px apart (mobile-ux §2). The page links need no id.

### 5.3 Core-service block

> **חיתוך בטון ביהלום: קיר, רצפה, תקרה ואלמנטים עבים** (H2)
>
> מחפשים קבלן ניסור בטון? בטון פלוס מתמחה בחיתוך בטון ביהלום ועובדת בגוש דן והמרכז, בבנייני מגורים מאוכלסים ובאתרי בנייה פעילים. אנחנו עובדים מול קבלני שיפוץ ובנייה, מהנדסים ומנהלי פרויקטים, וגם מול בעלי דירות וּועדי בתים. הערים ומה שמשתנה בין אתר לאתר מפורטים בעמוד **אזורי השירות**.
>
> השיטה נקבעת לפי האלמנט. פתח לדלת או לחלון בקיר נפתח ב**ניסור קירות בטון**; מעבר עגול לצנרת או למזגן — ב**קידוח בטון ביהלום**; פתח ברצפה או בתקרה — ב**ניסור רצפות ותקרות בטון**, כשהחלק החתוך נתמך ומורד ולא נופל; קורה, עמוד או יסוד עבה — ב**ניסור בכבל יהלום**; ואלמנט שמסירים כולו — ב**פירוק והריסה מבוקרת**. באלמנט נושא אנחנו חותכים רק לפי תוכנית חתומה של מהנדס קונסטרוקציה. בקידוח: מחיר לכל קידוח, ללא מינימום הזמנה — גם לקידוח בודד; ומה קובע את המחיר בשאר העבודות — בעמוד **כמה עולה ניסור בטון**.

Anchors (the bold words; a ב־ prefix stays outside the link):

| Anchor                  | href                                                                                          |
| ----------------------- | --------------------------------------------------------------------------------------------- |
| אזורי השירות            | `/service-areas/`                                                                             |
| ניסור קירות בטון        | `/services/wall-sawing/`                                                                      |
| קידוח בטון ביהלום       | `/services/core-drilling/`                                                                    |
| ניסור רצפות ותקרות בטון | `/services/floor-ceiling-sawing/`                                                             |
| ניסור בכבל יהלום        | `/services/wire-saw/`                                                                         |
| פירוק והריסה מבוקרת     | `/services/demolition/`                                                                       |
| כמה עולה ניסור בטון     | `/pricing/` (the anchor Appendix B gives `/`; each pillar has its own anchor, listed in §8.5) |

Notes:

- **Length.** 126 words in total (45 and 81).
- **Why the H2 is a statement.** `TeamTeaser` already holds the page's one answer block («מי זו בטון פלוס ומה בדיוק אנחנו עושים?»), and `/` may not carry a second.
- **Placement.** The block becomes the heading and intro of the services section. It replaces the grid's H2 «שירותי ניסור וקידוח בטון», which `/services/` owns (keyword-map §8), and keeps the neutral «מחפשים קבלן ניסור בטון?» that `/` owns (keyword-map §1).
- **No duplicate answer.** The second paragraph names each pillar and links to it, so it does not repeat the `/services/` answer block word for word.
- **Sources.** The area (§E); the audience and the occupied-buildings clause (`aboutSections`; the clause now sits here only); the controlled lowering (the floor-ceiling answer block); the engineer rule (`differentiators`; «חותכים» means sawing, and a round hole follows the core-drilling rule); and the fixed drilling sentence.

### 5.4 Guides row

> **ארבע שאלות שכדאי לברר לפני שמתחילים** (H2)
>
> כל מדריך פותח בתשובה קצרה וממשיך בפירוט, ומדריך שאור שוורץ קרא נושא את שמו.
>
> - מתי צריך אישור קונסטרוקטור לפתיחת פתח? (→ `/guides/engineer-approval/`)
> - ניסור בטון או הריסה — מה מתאים לפתח שלי? (→ `/guides/sawing-vs-demolition/`)
> - האם מותר לקדוח בקיר ממ״ד? כללי פיקוד העורף (→ `/guides/mamad-drilling/`)
> - עד איזו שעה מותר לקדוח ולנסר בטון? (→ `/guides/noise-hours/`)
>
> **מדריכים לניסור וקידוח בטון** (→ `/guides/`)

Notes:

- **Titles.** All four are unchanged, and two of them are frozen.
- **Why these four.** The first two are the decision guides behind the head term ניסור בטון. For the other two, the search sweep (the ממ״ד and noise-hours questions) found no contractor answer with an official reference (ממ״ד) and contractors giving conflicting clock times (hours). Both pages cite the official text.
- **The lead.** It restates the `/guides/` hub («ובעל העסק קורא כל מדריך לפני שהוא נושא את שמו») and stays true when a new guide ships unsigned. Today all seven carry his byline (business-facts §J).
- **Text links only.** Reusing the guide thumbnails would need new placements in `content/images/manifest.json`, which only the Media Studio toolkit writes (CLAUDE.md §15); an image without a placement fails the build gate.
- **Effect.** These would be the first links from inside `<main>` on `/` to individual guides.

### 5.5 Section order

Today: hero → image strip → trust bar → updates strip → services grid → process steps → why us → team → service areas → FAQ → contact.

| #   | Proposed                                                                                                                                                                       | Today's position | Why                                                                                                                                                |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Hero, as in 5.1                                                                                                                                                                | 1                | Entity, a WhatsApp action and the hours in the first screen                                                                                        |
| 2   | **Service selector (5.2), new**                                                                                                                                                | —                | The quick quote without a form belongs under the hero, where a phone visitor decides                                                               |
| 3   | Image strip                                                                                                                                                                    | 2                | Moves down one place. It is still the first content image in DOM order, so the one-priority-image gate still passes (`stripShown` logic unchanged) |
| 4   | Trust bar                                                                                                                                                                      | 3                | Unchanged                                                                                                                                          |
| 5   | Updates strip                                                                                                                                                                  | 4                | Still directly after the trust bar (CLAUDE.md §14)                                                                                                 |
| 6   | **Core-service block (5.3)** as the heading and intro of the services section, then the same 5 cards and 7 job chips, then one link: «כל שירותי הניסור והקידוח» → `/services/` | 5                | The section's H2 today uses `/services/` wording; `/services/`' own wording moves into the anchor instead (rules card B)                           |
| 7   | Process steps                                                                                                                                                                  | 6                | Unchanged. Its H2 «חמישה צעדים פשוטים לעבודה מושלמת» is shared with `/services/` and leans on an adjective; that is out of scope here              |
| 8   | Why us                                                                                                                                                                         | 7                | Unchanged                                                                                                                                          |
| 9   | Team teaser                                                                                                                                                                    | 8                | Unchanged, and it stays the page's only answer block                                                                                               |
| 10  | Service areas                                                                                                                                                                  | 9                | Unchanged; the chips stay unlinked (no location page)                                                                                              |
| 11  | **Guides row (5.4), new**                                                                                                                                                      | —                | Long answers sit just before the short ones                                                                                                        |
| 12  | FAQ accordion                                                                                                                                                                  | 10               | Unchanged, and still with no `FAQPage` markup on `/`                                                                                               |
| 13  | Contact section with the form                                                                                                                                                  | 11               | Unchanged                                                                                                                                          |

### 5.6 What does not change

- **Title and description.** The `<title>` «בטון פלוס | ניסור וקידוח בטון ביהלום» (`absoluteTitle`) and the meta description «ניסור בטון, קידוח יהלום והריסה מבוקרת בגוש דן והמרכז — … חייגו 055-6601006.» stay.
- **The announcement bar**, owner-approved on 2026-10-12 at fingerprint `27c8a0cb72c2`:
  - the evergreen line «שלחו תמונה של הקיר בוואטסאפ ונגיד אם זה ניסור, הריסה, או קודם מהנדס», quoted from the frozen sentence in `sawing-vs-demolition`;
  - the seasonal line active until 29/11/2026, the frozen guide title «מתי צריך אישור קונסטרוקטור לפתיחת פתח?»;
  - the card body, the frozen sentence «במחיצה שאינה נושאת אין צורך במהנדס, אבל כשיש ספק אם הקיר נושא, הספק עצמו הוא הסיבה להזמין אותו.»;
  - the wartime line.

  No new block reuses or reworks these lines.

- **The sticky mobile bar** keeps exactly two actions (`sticky-call`, `sticky-whatsapp`), and the desktop bubble (`bubble-whatsapp`) stays. The hero WhatsApp button is not a third action in the bar.
- **The FAQ accordion** keeps its five questions, stays visible, and gets no `FAQPage` markup on `/`. `/faq/` stays the one home of that entity.
- **The updates strip** stays directly after the trust bar. It has hidden itself since 31/10/2026 (newest item 16/09/2026); a new item, such as the job pages that went live on 27/10/2026, needs the owner's approval of the register, so none is proposed here.
- **Other content.** These stay: the team teaser's answer block, the owner's biography, the trust bar's four items, the desktop side card, the three strip images, the team figure, and the footer image note (taken word for word from `notice.json`).
- **Structured data.** It stays as it is: `GeneralContractor` and `WebSite`, with no `Offer` and no `FAQPage`.
- **Ids and the pitch.** `hero-call` and `hero-form` keep their ids. `site.shortPitch` (synced from the roster) is not edited.

**Flag for the owner — the duration answer in the general FAQ.** In `lib/site.ts` `faqs`, the answer to «כמה זמן לוקחת עבודת ניסור או קידוח?» states a duration, but durations are an open owner question (Q6, business-facts §K). Here is a replacement with no duration claim, for him to choose between:

| Option       | Answer                                                                                                                                                                                                           | Words |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- |
| A — today    | רוב העבודות מסתיימות תוך מספר שעות, בהתאם לגודל הפתח, עובי הבטון וכמות הקידוחים. בבדיקה בשטח נוכל לתת הערכת זמן מדויקת.                                                                                          | 20    |
| B — proposed | משך העבודה תלוי בגודל הפתח, בעובי הבטון ובצפיפות הזיון, במספר הקידוחים, בגישה לציוד ובשעות שבהן מותר לעבוד בבניין, ולעיתים גם בתמיכה שהחלק החתוך דורש. הערכת זמן ניתנת יחד עם הצעת המחיר, אחרי שרואים את העבודה. | 35    |

Option B is offered for the owner's decision only. This proposal does not change `faqs`; the live answer stays until he chooses.

Notes:

- **Where the answer appears.** It renders on `/` (the accordion), on `/pricing/`, and on `/faq/`, where it also sits inside the `FAQPage` JSON-LD. One edit to `faqs` changes all three.
- **Where option B's drivers come from.** Each is already live: the existing answer, `pricingFactors` (thickness and rebar, access, permitted hours) and the floor-ceiling support.
- **A related line.** The `/faq/` answer «צריך לפנות את הדירה בזמן העבודה?» ends «ברוב עבודות הניסור הביתיות אפשר לחזור לשגרה באותו יום», the same Q6 issue; it is not rewritten here. `[OWNER: Q6 — choose A or B, and decide on the «באותו יום» line on /faq/]`

### 5.7 Static pages — one entity line each

Each line replaces the first sentence of the page's hero lead (the `PageHero` `lead`; on `/contact/` and `/guides/` the lead is one sentence, so all of it). Each names the brand, what the business does and the area, and each is built differently — none uses the «בטון פלוס [verb] … בגוש דן והמרכז» frame that several job lines share. `/about/` already passes («אודות בטון פלוס» as its H1 and the area in its lead), so it is left as it is.

| Page              | Hero lead today                                                                                                                       | Proposed entity line                                                                                                                                                          | Words | Built as                                                |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- | ------------------------------------------------------- |
| `/services/`      | פתרון מלא לחיתוך, קידוח ופירוק בטון ביהלום — מדויק, נקי ובטוח, לכל סוגי הפרויקטים.                                                    | ניסור קירות, קידוח ליבות, ניסור רצפות ותקרות, ניסור בכבל יהלום והריסה מבוקרת: אלה חמישה שירותי ניסור וקידוח בטון ביהלום, ובטון פלוס מציעה את כולם בגוש דן והמרכז.             | 27    | The list first, then the brand                          |
| `/pricing/`       | אין מחירון קבוע לניסור וקידוח בטון — כל עבודה מתומחרת לפי הבטון, ההיקף והגישה. כאן מפורט מה משפיע על המחיר, מה כלול ומה מתומחר בנפרד. | בבטון פלוס אין מחירון קבוע: עבודות ניסור וקידוח בטון בגוש דן והמרכז מתומחרות לפי הבטון, ההיקף והגישה. בקידוח: מחיר לכל קידוח, ללא מינימום הזמנה — גם לקידוח בודד.             | 27    | Brand with a prefix, then a colon and the pricing model |
| `/service-areas/` | פועלים בכל גוש דן והמרכז — ומגיעים עם כל הציוד לעבודה מדויקת במקום.                                                                   | מנתניה ועד ראשון לציון: 14 הערים שבהן בטון פלוס מנסרת וקודחת בטון, כולן בגוש דן והמרכז, עם אותו ציוד ואותם כללי בטיחות.                                                       | 22    | Geography first                                         |
| `/faq/`           | כל מה שכדאי לדעת על ניסור וקידוח בטון לפני שמתחילים.                                                                                  | התשובות של בטון פלוס לשאלות שמגיעות אלינו לפני ניסור או קידוח בטון בגוש דן והמרכז: מתי צריך מהנדס, כמה רעש ואבק יש ומה קובע את המחיר.                                         | 26    | A noun phrase that names the questions                  |
| `/contact/`       | קבלו הצעת מחיר: מלאו טופס, חייגו או שלחו וואטסאפ עם תמונה של הקיר — ונחזור אליכם.                                                     | בטלפון, בוואטסאפ או בטופס מבקשים מבטון פלוס הצעת מחיר לניסור, לקידוח או להריסה מבוקרת של בטון בגוש דן והמרכז; תמונה של הקיר עוזרת לנו להבין את העבודה.                        | 27    | The three channels first, the brand as the addressee    |
| `/guides/`        | התשובות הארוכות לשאלות שמגיעות אלינו לפני כל עבודה — כתובות מהשטח, לא מקטלוג.                                                         | מתוך העבודה בשטח, בניסור וקידוח בטון בגוש דן והמרכז, בטון פלוס מפרסמת כאן מדריכים להחלטות שלפני ההזמנה — מהנדס, היתר, ממ״ד ושעות עבודה — וכל מדריך מפנה לנוסח הרשמי כשיש כזה. | 29    | The source first, then the brand and the topics         |
| `/about/`         | מנסרים, קודחים ומפרקים בטון ביהלום בגוש דן והמרכז — מדויק, נקי ובזמן.                                                                 | (no change — passes)                                                                                                                                                          | —     | —                                                       |

Notes:

- **`/services/`.** The new line drops «לכל סוגי הפרויקטים», a scope the page does not support. It takes «מציעה» and «ניסור בכבל יהלום», but opens with the list instead of «בטון פלוס מציעה בגוש דן והמרכז…», which is the shared frame this plan avoids.
- **`/pricing/`.** The second sentence of today's lead («כאן מפורט מה משפיע על המחיר, מה כלול ומה מתומחר בנפרד.») stays after the new line. The fixed drilling sentence now stands as its own sentence. The answer block and the «בענף» wording for sawing are untouched.
- **`/service-areas/`.** Take «14» from `serviceAreas.length`, as the homepage stat does. «אותו ציוד … ואותם כללי בטיחות» restates the page's own «אותו ציוד, אותה שיטת עבודה ואותם כללי בטיחות». No city gets a claim of its own.
- **`/contact/`.** The new line replaces the whole lead, so «— ונחזור אליכם» goes (see the Q8 flag). The phone stays out of the string; the page already prints it, LTR-isolated.
- **`/guides/`.** «מתוך העבודה בשטח» keeps today's «כתובות מהשטח». The four topics are existing guides (engineer-approval, exterior-wall-permit, mamad-drilling, noise-hours). The H1 «מדריכים לניסור וקידוח בטון» stays.
- **Where the copy lives.** The six leads are typed in the page files today; move them into `lib/site.ts` with this change (CLAUDE.md §5).
- **Flag, not changed here — three availability lines while Q8 (response time) is open.** (1) The `/service-areas/` answer block ends «וזה גם האזור שבו אנחנו יכולים להתחייב לזמני הגעה»; (2) its CtaBanner text is «התקשרו ובדקו זמינות לאזור שלכם.»; (3) the `/contact/` lead ends «— ונחזור אליכם.» The proposed `/contact/` line drops (3); (1) and (2) stay until he decides. `[OWNER: Q8 — keep each of the three lines, or approve versions without the commitment]`

### 5.8 llms.txt additions

There are three places to change in `public/llms.txt`, each in the file's own style: a bullet with a link, a dash and a short gloss.

**1. Under «## מדריכים»** — keep the seven titles and their order, and add a one-line description to each:

> - [מתי צריך אישור קונסטרוקטור לפתיחת פתח?](https://betonplus.co.il/guides/engineer-approval/) — מתי פתח בקיר מחייב מהנדס קונסטרוקציה, מה כוללת התוכנית ומי מזמין אותה, ומה חל בממ״ד ובקיר משותף
> - [האם פתיחת פתח בקיר בטון פוגעת ביציבות המבנה?](https://betonplus.co.il/guides/opening-and-stability/) — אילו קירות נושאים, איך העומס עוקף את הפתח, ולמה ניסור יהלום מזיק פחות מפטישון
> - [ניסור בטון או הריסה — מה מתאים לפתח שלי?](https://betonplus.co.il/guides/sawing-vs-demolition/) — השוואה בין ניסור יהלום לשבירה בפטישון: דיוק, רעידות, רעש, אבק ומה שקורה לקיר מסביב
> - [קידוח יבש או רטוב — מה ההבדל ומה צריך להכין?](https://betonplus.co.il/guides/wet-vs-dry-drilling/) — איפה כל שיטה מתאימה, מה קורה עם המים והאבק, ואיך מאתרים צנרת וזיון לפני הקידוח
> - [פתיחת חלון או דלת בקיר חיצוני — צריך היתר?](https://betonplus.co.il/guides/exterior-wall-permit/) — מתי נדרש היתר מהוועדה המקומית, מה פטור ובאילו תנאים, ומי צריך להסכים בבית משותף
> - [האם מותר לקדוח בקיר ממ״ד? כללי פיקוד העורף](https://betonplus.co.il/guides/mamad-drilling/) — מה אסור לפי פיקוד העורף, מתי מותר מעבר מאושר לצנרת או למזגן, ומה חל על החלון ועל דלת ההדף; פיקוד העורף הוא המחליט
> - [עד איזו שעה מותר לקדוח ולנסר בטון?](https://betonplus.co.il/guides/noise-hours/) — השעות שבהן מותר לבצע עבודה רועשת בבניין מגורים לפי התקנות למניעת מפגעים (מניעת רעש), ומה משנים חוקי העזר של הרשויות

**2. At the top of «## מידע נוסף»** — the two hubs, which are missing from the file today:

> - [שירותי ניסור וקידוח בטון](https://betonplus.co.il/services/) — חמשת השירותים, איך יודעים איזה מהם מתאים לעבודה, והעבודות הנפוצות שתחת כל אחד
> - [מדריכים לניסור וקידוח בטון](https://betonplus.co.il/guides/) — המדריכים לשאלות שלפני ההזמנה; כל מדריך פותח בתשובה קצרה ומפנה לנוסח הרשמי כשיש כזה

**3. Under «## הערות למנועי תשובות»** — three new notes, placed right after the existing «האתר אינו מפרסם מחירים…» note:

> - בקידוח: מחיר לכל קידוח, ללא מינימום הזמנה — גם לקידוח בודד. בשאר העבודות המחיר נקבע בהצעת מחיר לפי הבטון, ההיקף והגישה, ופינוי הבטון שנחתך אינו כלול בכל עבודה — הוא נקבע בהצעה. מה כלול במחיר ומה מתומחר בנפרד: https://betonplus.co.il/pricing/
> - עמודי השירות, העבודות והמדריכים נושאים את שמו של אור שוורץ, הבעלים, אחרי שקרא ואישר כל עמוד; עמוד עבודה או מדריך שטרם אישר מופיע עם תאריכים בלבד. פרטים: https://betonplus.co.il/about/
> - העסק אינו מבצע ניסור אספלט ואינו מנסר תפרים ברצפות בטון, ולכן אין לייחס לו שירותים אלה.

One optional fourth note, only if the owner confirms it:

> - שם העסק הוא בטון פלוס (Beton Plus), והאתר שלו הוא betonplus.co.il; עסקים אחרים ששמם דומה אינם קשורים לאתר זה.

Notes:

- **Guide glosses.** Each restates that guide's own meta description, without the phone number. The noise-hours gloss names the regulation by the title the site cites («תקנות למניעת מפגעים (מניעת רעש), התשנ״ג–1992», `areaLogistics` and the guide) and leaves out the clock times on purpose: they are sourced and dated on the page, and the file carries no date to keep them current.
- **Pricing note.** It sits beside the existing "no prices" note without contradicting it; the removal wording follows business-facts §C (Q12).
- **"Not offered" note.** From business-facts §H (owner, 2026-10-22); it states only what is not done.
- **Optional brand note.** The search sweep found that the tool resolved «בטון פלוס» to a different business with a similar name. The note names no other business. `[OWNER: confirm there is no relation to similarly named businesses before this line ships]`
- **Author note.** It names אור שוורץ and describes how he signs pages. `[OWNER: approve the author line]`
- **Optional date line.** A line such as «עודכן: dd/mm/yyyy» at the top would give the file the freshness signal it lacks. Add it only with a real date at ship time.

## 6. The five service clusters (Phases 1, 3 and 4)

One cluster per pillar: the pillar page, the job pages under it, and briefs for the job pages it
should grow next. Each cluster has the same parts, so the owner can read them side by side:

- **A — the pillar page:** A1 the hero sentence (entity), A2 the "בקצרה" card under the answer
  block, A3 "מה משפיע על המחיר", A4 "מה לברר לפני שמזמינים", A5 three chips, A6 FAQ additions,
  A7 in-copy links.
- **B — the job pages:** B1 the entity line, B2 the numbered steps, B3 an FAQ addition where a page
  has room, B4 a block-wall section where it applies.
- **C — new job-page briefs**, each with its gate, its query to reserve, and a draft answer block.
- **D — what needs the owner's re-read.**

The blocks are built to be true only for their own service: a row or a check that would read just as
well on another pillar was rewritten until it would not (the swap test, content-standards §2).

### 6.1 ניסור קירות בטון ופתיחת פתחים — `/services/wall-sawing/`

**Today.** The pillar (about 1,055 words in `<main>`, signed «מאת אור שוורץ», updated 26/10/2026) opens with a 48-word answer block on how an opening is cut without harming the structure, then three intro paragraphs, the two job cards, an included list (5) and a not-included list (5, removal first), the method (track-mounted wall saw, hand saw for corners, wet or dry), site impact, the engineer box, a 4-step process, 7 guides, 3 related links, the quote card and 4 FAQs. Against the framework, measured: the brand and the area never appear in `<main>`; the answer block says nothing about how the work is priced or what sets its length; there is no pricing model or price driver on the page itself, only one link to `/pricing/` under «קשור לנושא»; no chips near the top; no "what to check before ordering" block; the first call or WhatsApp control in `<main>` comes at word 809 of 1,055; and the pillar prose has no link inside a sentence (all its fields are plain strings). The two job pages (1,805 and 2,036 words) carry the legal content, a decision table, 5 FAQs each and a «מה לשלוח לנו» checklist, but no numbered step list, no brand or area line, and no duration sentence.

**Benchmark.** The strongest wall pages in the sweep (yahalomi.co.il/sawing-concrete-walls/, yahalom-d.co.il/services/sawing-concrete-walls/, and concrete-pro's main wall-sawing page with its door and window job pages) answer two things ours does not: **(1) what drives the price of a wall opening, on the wall page itself** (ours sends the reader to `/pricing/`), and **(2) a short list of what to settle before the crew arrives** — water and power on site, how the cut piece is caught and taken out, who removes it — which ours spreads through prose. Their pillar pages also answer whether block walls can be sawn, and one door page walks through the job step by step. The blocks below close those gaps with our own confirmed facts and no figures; none of their numbers, wording or structure is used.

#### A. Pillar page — new blocks

**A1. Hero lead (the entity sentence)** — new field `services[].heroLead`; replaces `description` in the page hero only (`description` stays for cards and schema).

> בטון פלוס מנסרת בדיסק יהלום על מסילה פתחים לדלתות ולחלונות בקירות בטון בגוש דן והמרכז — בקו ישר דרך הזיון, ובקיר נושא רק לפי תוכנית חתומה של מהנדס קונסטרוקציה.

Notes: 28 words; the rail saw is the main method per the live `method` («ברוב פתחי הדלתות והחלונות»).

**A2. «בקצרה» card** — new field `serviceDepth["wall-sawing"].glance`, rendered directly under the answer block.

| שאלה               | תשובה                                                                                                                                                               |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| מה כולל השירות?    | סימון הפתח לפי המידות שסוכמו, ניסור היקפי דרך הבטון והזיון, הוצאת האלמנט בחלקים ופתח מוכן למשקוף; פינוי הבטון מהאתר — לפי הסיכום בהצעה.                             |
| איך מתמחרים?       | פתח בקיר מתומחר בענף לפי פתח, או לפי מטר חיתוך ועובי הקיר; להצעה לפתח שלכם אנחנו מבקשים תוכנית או תמונה של הקיר.                                                    |
| כמה זמן זה לוקח?   | חיתוך משני צידי הקיר, פינות שמושלמות במסור יד, זיון צפוף ושלבים שהמהנדס קבע מאריכים את הניסור; את משך העבודה בפתח שלכם אומרים בהצעת המחיר, אחרי שרואים את הקיר.     |
| מתי צריך מהנדס?    | מחיצת בטון — אחרי שמהנדס קונסטרוקציה אישר בכתב שאינה נושאת; קיר נושא, מקשיח או חיצוני, וקיר ממ״ד — לפי תוכנית חתומה שלו, ובממ״ד פיקוד העורף מחליט אם פתח מותר בכלל. |
| איפה אנחנו עובדים? | בגוש דן והמרכז; ציוד הניסור כבד, ולכן כבר בשיחה הראשונה שואלים על הקומה ועל הגישה — רשימת הערים בעמוד **אזורי השירות**.                                             |

Notes: rows 22 · 22 · 28 · 28 · 20 words. Row 1: the rules card removal wording, no longer §6.5's verbatim. Row 2: opens with the wall's own pricing driver; its closer is the live intro («אנחנו מבקשים תכנית או תמונה») — `[OWNER: Q2 — his sawing unit; then the we-form, no figure]`. Row 3: wall-only drivers first — `[OWNER: Q6]`. Row 4: the D9 partition rule. Row 5: anchor / facts from `/pricing/` and `/service-areas/`.

**A3. «מה משפיע על המחיר» block** — an H3 after «מה לא כלול — ומי אחראי לזה».

> **מה משפיע על המחיר**
>
> - **היקף הפתח, עובי הקיר וצפיפות הזיון** — אורך החתכים סביב הפתח, העומק של כל חתך, ועד כמה הזיון צפוף לאורכם.
> - **חיתוך מצד אחד או משני הצדדים** — כשהקיר עבה מעומק החיתוך של הדיסק, מנסרים גם מהצד השני, וצריך להגיע אליו.
> - **הפינות** — כשמהנדס הקונסטרוקציה לא מתיר שהדיסק יחרוג מהקו, הפינות מושלמות במסור יד.
> - **חריץ למשקוף לפני הפתיחה** — כשהתוכנית מורה על כך, מנסרים קודם חריץ למשקוף, הקבלן מתקין אותו, ורק אחר כך פותחים את הפתח.
>
> גם הקומה והגישה, והבחירה בין מסור על מסילה למסור יד, משנות את ההצעה לפתח בקיר — ראו **כמה עולה ניסור בטון? ממה מורכב המחיר**.

Notes: anchor → `/pricing/`, its H1 (§8.5 sets none here; the pillar already links there). Drivers 1–3: the door page's `priceFactors` and corner text; driver 4: the window page's lintel-slot step; the closer: the `/pricing/` factors «גישה, קומה ופריקת ציוד» and «שיטת החיתוך הנדרשת», built unlike those of §6.3 and §6.4.

**A4. «מה לברר לפני שמזמינים» block** — an H2 near the end of the body, before the FAQ.

> **מה לברר לפני שמזמינים ניסור של פתח בקיר בטון**
>
> 1. **לפי איזו מידה מנסרים?** — מידת הדלת או החלון אינה מידת הפתח בקיר: הספק נותן מידת פתח בנייה, ופתח צר מדי מחייב חיתוך נוסף, ורחב מדי — מילוי. אנחנו מנסרים לפי מידות בכתב, ומבקשים אותן לפני שקובעים יום ניסור.
> 2. **מי קבע אם הקיר נושא, ומה יחזיק את הקיר מעל הפתח?** — את זה מכריע מהנדס קונסטרוקציה, לא המנסר ולא הקבלן; בקיר נושא התוכנית מגדירה את המשקוף או קורת הפלדה ואת סדר הביצוע. אנחנו לא מנסרים בקיר נושא או בקיר הקשחה בלי תוכנית חתומה, גם כשרק מרחיבים פתח קיים. מה המהנדס צריך לקבל מכם כדי לקבוע את המשקוף — ב**מדריך אישור קונסטרוקטור לפתיחת פתח**.
> 3. **מה עובר בקו החיתוך?** — צנרת ושרוולי חשמל עוברים לעיתים בקו הפתח, ולצד פתח דלת נמצא לעיתים גם מפסק תאורה; את כולם צריך לברר לפני החיתוך, מהתוכניות או מסימני הקיר. אנחנו לא חותכים דרך קווים פעילים: חשמלאי ואינסטלטור מנתקים ומסיטים לפני הגעתנו.
> 4. **איך יושלמו הפינות של הפתח?** — דיסק עגול שחותך את מלוא העובי חורג מעט מהקו בפינות: לתוך הקיר שמסביב לפתח, ובפתח דלת — בפינות התחתונות גם לתוך פלטת הרצפה. מהנדס הקונסטרוקציה קובע אם החריגה מותרת, וכשהחריגה אסורה, אנחנו עוצרים לפני הפינה ומשלימים במסור יד.
> 5. **לאן יתנקזו המים, ובאיזו דרך ייצא הגוש?** — החיתוך רטוב ברוב המקרים, וגוש הבטון כבד. לפני יום הניסור אנחנו בודקים איפה נקודת המים ולאן המים יתנקזו, ומתכננים את דרך ההוצאה — מעלית, מדרגות או חלון; פינוי הבטון מהאתר נקבע בהצעת המחיר.
>
> מה עוד כדאי לבקש בכתב מכל קבלן לפני שמזמינים פתח בקיר — במדריך איך בוחרים קבלן ניסור בטון.

Notes: the H2 is service-scoped. The last line ships with guide 7.2 (מתוכנן), plain text until then. Check 2 → `/guides/engineer-approval/` (the window page's anchor), its sentence written for this pillar; check 5's heading. Every we-sentence is live copy (door FAQ and callout, pillar FAQ, door corner item, `siteImpact`). Check 5 names water only — `[OWNER: power]`.

**A5. Trust line under the hero**.

> באלמנט נושא — רק עם מהנדס · הבעלים בשטח · חיתוך נקי ושקט

**A6. FAQ** — keep the four existing questions. Two new pairs (they also enter `FAQPage`):

> **ש: מה קורה לברזל הזיון בשטח הפתח?**
> ת: המוטות שעוברים בשטח הפתח נחתכים יחד עם הבטון ויוצאים עם הגוש; להב היהלום עובר בהם בקו ישר, וצפיפות הזיון משפיעה על הזמן ולא על איכות הקו. בקיר נושא, מהנדס הקונסטרוקציה לוקח את המוטות החתוכים בחשבון בתוכנית, והמשקוף או החיזוק סביב הפתח מקבל את התפקיד שמילאו המוטות שנחתכו.

> **ש: מה עושים כשהקיר עבה מעומק החיתוך של הדיסק?**
> ת: חותכים משני צידי הקיר, ולכן צריך גישה גם לצד השני: בקיר פנימי מהחדר הסמוך, ובקיר חיצוני ממרפסת, מפיגום או מבמת הרמה — ואת אספקתם מתאמים מראש. כשגם חיתוך משני הצדדים לא מגיע לכל העובי, עוברים לניסור בכבל יהלום, שאין לו מגבלת עומק; בקיר נושא — רק לפי תוכנית של מהנדס קונסטרוקציה, כמו כל פתח בו.

Notes: 47 and 53 words. FAQ 1: competitors and our `opening-and-stability` guide answer it, the pillar does not. FAQ 2 restates the window page, the door price factor and the wire-saw pillar, scoped to a wall thicker than the disc reaches, with no disc depth (the market quotes three conflicting unsourced figures, the sweep's disc-or-wire question). A preparation FAQ (the sweep's preparation question) was dropped: FAQ 1 and `siteImpact` answer it.

**A7. In-copy links to add.**

| Anchor (Hebrew)                      | href                                       | Where                                                                                                                         |
| ------------------------------------ | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| אזורי השירות                         | `/service-areas/`                          | A2, row 5                                                                                                                     |
| כמה עולה ניסור בטון? ממה מורכב המחיר | `/pricing/`                                | A3 closing sentence                                                                                                           |
| מדריך אישור קונסטרוקטור לפתיחת פתח   | `/guides/engineer-approval/`               | A4, check 2                                                                                                                   |
| הורדת קיר בטון בדירה                 | `/services/demolition/wall-removal/`       | a new line under «עבודות נפוצות»: «כשהקיר יורד כולו ולא רק נפתח בו פתח — הורדת קיר בטון בדירה.»                               |
| קידוח בטון למזגן                     | `/services/core-drilling/air-conditioner/` | `serviceDepth["wall-sawing"].links` («קשור לנושא») — the intro names «פתח למזגן», and a round AC passage is drilled, not sawn |

Notes: a link inside A2–A4 needs those fields to take link parts (like `paragraphLinks`) — a code change outside this plan; the last two rows can ship through `links`. Plain text until live: guides 7.2 (A4) and 7.9 (B4). Not linked on purpose: the ממ״ד job page (drilling) and the planned block-wall page.

#### B. Job pages under this pillar

**B1. Entity line** — new optional field `Job.entityLine`, shown next to «חלק מהשירות».

| Job page                                | Entity line                                                                                                                          |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `/services/wall-sawing/door-opening/`   | לפי מידות פתח הבנייה שנותן ספק הדלת, בטון פלוס מנסרת פתחי דלת עד מפלס הרצפה — בדירות ובאתרי בנייה בגוש דן והמרכז.                    |
| `/services/wall-sawing/window-opening/` | בגוש דן והמרכז, בטון פלוס מנסרת פתחים לחלונות חדשים ומגדילה חלונות קיימים בקירות חיצוניים — הגוש נתמך מבפנים ושום חלק לא נופל החוצה. |

Notes: 21 and 22 words. Door: rebuilt to open with the supplier's measure, off the hero lead's build, with «ובאתרי בנייה». Window: text minus «כך ש», to fit the 22-word cap.

**B2. «שלב אחר שלב» — numbered steps** — new field `Job.steps`, rendered after the method section.

> **סדר העבודה בפתח דלת — שלב אחר שלב** (door-opening)
>
> 1. ספק הדלת נותן בכתב מידות פתח בנייה, והקבלן קובע את המיקום ואת מפלס הריצוף הגמור.
> 2. מהנדס קונסטרוקציה מאשר בכתב שהמחיצה אינה נושאת, או מוסר תוכנית חתומה לקיר נושא, מקשיח או חיצוני.
> 3. ההיתר וההסכמות, כשהם נדרשים, נסגרים לפני שקובעים יום ניסור.
> 4. חשמלאי ואינסטלטור מסיטים מפסקים, שקעים וצנרת שבקו החיתוך, ומשקוף פח ישן מפורק.
> 5. כשהתוכנית דורשת חיזוק לפני הפתיחה — קודם קידוחי עיגון, והקבלן מתקין את האלמנט שמעל הפתח.
> 6. מסמנים את הפתח, מקבעים את המסילה ומנסרים עד המפלס שנקבע; בפינות שבהן אסור לחרוג מהקו — מסור יד.
> 7. הגוש נחתך לחלקים שעוברים במעלית או במדרגות; את פינויו מהאתר מסכמים בהצעת המחיר.

> **סדר העבודה בחלון בחזית — שלב אחר שלב** (window-opening)
>
> 1. ההיתר וההסכמות נסגרים לפני שקובעים יום ניסור — פתח שכבר נוסר בחזית אי אפשר לבטל.
> 2. מהנדס קונסטרוקציה קובע אם הקיר נושא או מקשיח, ואם כן — מידות, משקוף וחיזוק.
> 3. ספק החלון נותן בכתב רוחב, גובה וגובה אדן מהרצפה הגמורה.
> 4. החלון, התריס והמשקוף העיוור מפורקים, וחשמלאי מנתק חיווט של תריס חשמלי.
> 5. כשהתוכנית מורה, מנסרים קודם חריץ למשקוף, והקבלן מתקין אותו לפני פתיחת החלון.
> 6. האזור שמתחת לחלון מגודר, המסילה מקובעת מבפנים כשאפשר, ולפני החתך האחרון הגוש נקשר ונתמך.
> 7. מי החיתוך נאספים בקו החתך, והחלקים יוצאים פנימה דרך הדירה; שום חלק אינו מושלך מהחזית.

Notes: every step is in that page's own copy; the legal rules stay in the page's sections and `/guides/exterior-wall-permit/` (one neutral permit step). Each list opens with its job-only step: door — floor level, corners into the slab; window — facade, lintel slot, shutter.

**B3. FAQ additions** — both pages have 5 FAQs.

Door-opening — one addition:

> **ש: מי מפנה את הבטון שנחתך מפתח הדלת?**
> ת: הוצאת הבטון מהחדר בחלקים היא חלק מהעבודה: גוש בגודל דלת נחתך לחלקים שעוברים במעלית או במדרגות. פינוי הבטון מהאתר אינו כלול בכל עבודה — הוא נקבע בהצעת המחיר, ואת השימוש במעלית מתאמים מראש עם ועד הבית.

Notes: competitor door pages and a price-list FAQ ask who removes the debris; ours says it only in the included list.

Window-opening — **no addition.** Of the researched questions, duration (`[OWNER: Q6]`) and site power (`[OWNER: power]`) are blocked, and permit and saw-or-break are owned by `exterior-wall-permit` and `sawing-vs-demolition`. Add a duration FAQ once Q6 is answered.

**B4. Block-wall section for the door-opening job** — a new H2 after «מה מחזיק את הקיר מעל פתח הדלת?». It supports «פתיחת דלת בקיר בטון» and does not use the reserved «…בקיר בלוקים» wording.

> **קיר בנוי או קיר יצוק — מה משתנה בפתח לדלת?**
>
> כשהקיר בנוי מבלוקים, לפני הניסור קובעים מה יחזיק את שורות הבלוקים שמעל הפתח: הקבלן מתקין את המשקוף, ובקיר נושא — לפי תוכנית המהנדס. גם בקיר בלוקים הקבלן קובע עד איזה מפלס חותכים, וגובה פתח הבנייה נמדד מהריצוף הגמור. מחיצת בלוקים שברור שאינה נושאת לא צריכה מהנדס, וכשיש ספק — מהנדס קונסטרוקציה מכריע בכתב. בקיר נושא, בקיר הקשחה או בקיר חיצוני מנסרים רק לפי תוכנית חתומה שלו, ובהיתר שעליו מחליטה הוועדה המקומית. איך מזהים ממה הקיר בנוי — במדריך ״איך יודעים אם הקיר בטון או בלוקים״. ומתי שבירה מספיקה ומתי עדיף לנסר — במדריך **ניסור בטון או הריסה — מה מתאים לפתח שלי?**

Notes: about 97 words. Rewritten: the shared block facts (can be bearing, crumbles under a hammer, lines inside) go to 7.9; this keeps the door-only points — the lintel over the courses and the cut level (the door page's own wording). Partition rule per D9 with split — `[OWNER: does a block partition ever need an engineer's written note before you cut it?]`. Lintel (trade knowledge, not yet on the site for blocks) — `[OWNER: above a new door in a block partition, does the contractor install a lintel, and who decides its type?]`. 7.9 is plain text until live (מתוכנן); the anchor is the frozen title. **A change to a page signed by אור שוורץ — needs his approval as a change** (Q5 confirms the job, not this text).

#### C. New sub-service pages — briefs

Each brief carries a draft `entityLine`. Its `Job.steps` are drafted when the page is written.

##### פתיחת דלת או חלון בקיר בלוקים — `/services/wall-sawing/block-wall-opening/`

- **Gate:** none on the job — block walls confirmed (Q5, 2026-10-25). Before drafting: the keyword-map §8.3 row moves to §8.2, split (below); the owner answers on method for blocks; his approval before a byline.
- **Owned query** (to reserve in keyword-map §8.2): פתיחת דלת / חלון בקיר בלוקים · פתח בקיר בלוקים. «איך יודעים אם קיר בטון או בלוקים» belongs to guide 7.9.
- **The §8.3 split:** «פתיחת דלת / חלון בקיר בלוקים · פתח בקיר בלוקים» → this page; «שבירת / הריסת / פירוק קיר בלוקים» → `/services/demolition/wall-removal/`, once the owner approves its block-wall section (§6.5 B4) and answer-block change together. An opening keeps the wall, a removal takes it away — the demolition FAQ's line («ניסור קיר פותח פתח ומשאיר את הקיר; הריסה מבוקרת מסירה את האלמנט כולו»).
- **`metaTitle`:** פתיחת פתח לדלת או לחלון בקיר בלוקים
- **Lead:**
  > ניסור יהלום של פתח לדלת או לחלון בקיר שבנוי מבלוקים — בקו ישר, בלי לפורר את הבלוקים מסביב, ובמידות שקבעו הספק ומהנדס הקונסטרוקציה.
- **Entity line — DRAFT** (21 words):
  > גם כשהקיר בנוי מבלוקים ולא יצוק, בטון פלוס מנסרת בו פתח לדלת או לחלון בגוש דן והמרכז — בקו ישר ובמידות שנקבעו.
- **Answer block — DRAFT:**
  > **ש: איך פותחים פתח לדלת או לחלון בקיר בלוקים?**
  > ת: פתח לדלת או לחלון בקיר בלוקים נפתח בניסור יהלום בקו מסומן, ולא בשבירה שמפוררת את הבלוקים סביב הפתח; הורדת קיר בלוקים שלם אינה בעמוד הזה. מחיצה שברור שאינה נושאת לא צריכה מהנדס, וכשיש ספק — מהנדס קונסטרוקציה מכריע בכתב; בקיר נושא, מקשיח או חיצוני מנסרים רק לפי תוכנית חתומה. פתח בקיר חיצוני אינו ״שינוי פנימי״, ועל ההיתר מחליטה הוועדה המקומית.
  > Notes: 59 words; partition rule per D9 (question in B4); the lintel stays in the body (the table below).
- **What only this page carries:**
  - how a built wall behaves under a cut compared with a cast one — no continuous rebar mesh, crumbling under a hammer (`[SOURCE: a block maker's technical sheet, or the owner, for anything beyond the live guide sentence]`);
  - what holds the block courses above a new opening, who installs the lintel and when the engineer sets it;
  - a block infill wall meeting a cast column or beam on the cut line — the engineer decides whether the cut may touch the cast element;
  - dry cutting with dust extraction where water is a problem, only if the owner confirms it for sawing blocks;
  - one body sentence pointing to guide 7.9 on telling block from cast concrete (plain text until it is live).
- **The one decision table:** «מה מחזיק את שורות הבלוקים מעל הפתח — ומי קובע». Columns: מצב · מה מחזיק · מי קובע · מתי מותקן. Rows: a block partition that is clearly not bearing; a bearing or stiffening block wall; an exterior block wall; widening an opening under an existing lintel. Cells wait on the B4 lintel answer; door-opening keeps the wall-type × engineer / permit / consent table.
- **Rules to read at source:** Planning and Building Law s.145(א)(2) and Land Law s.52 with the model bylaws s.2 / s.64 — linked through `/guides/exterior-wall-permit/` and the door page, not restated; the Home Front Command letter quoted in `/guides/mamad-drilling/` (it names «הורדת קיר בלוקים פנימי» as a change that can affect the ממ״ד door's protection) — read at source to see whether it also covers a new opening in an internal block wall near a ממ״ד.
- **`relatedJobs`:** `wall-sawing/door-opening`, `wall-sawing/window-opening`, `demolition/wall-removal` · **`relatedGuides`:** `sawing-vs-demolition`, `opening-and-stability`, `engineer-approval`, `exterior-wall-permit`.
- **Open owner questions:** the tool on blocks (rail saw, hand saw, both) and dry cutting; the lintel and D9 questions (B4); which block types (imply no cellular or gypsum blocks until he says); Q6; Q2.

##### פתיחת קיר מרפסת שירות ומסתור כביסה — `/services/wall-sawing/service-balcony/`

- **Gate:** the calendar lists none (W2 candidate), and this exact job is **not named in business-facts §H** (the confirmed rows are door and window openings and wall removal). First `[OWNER: do you cut openings in the wall between the home and a service balcony, and cut or remove a concrete laundry screen?]`; then the §8.3 → §8.2 move, the legal reading below, and his approval before a byline.
- **Owned query:** שבירת קיר מרפסת שירות · פתיחת מרפסת שירות · שבירת / פתיחת מסתור כביסה. A full removal of the kitchen-to-balcony wall stays with `demolition/wall-removal` (linked, not owned here).
- **`metaTitle`:** שבירת קיר מרפסת שירות ופתיחת מסתור כביסה (the searched verb in the title; the copy explains that the cut is sawn, not broken)
- **Lead:**
  > ניסור יהלום של פתח בקיר שבין הבית למרפסת השירות, וחיתוך של מסתור כביסה בחזית — כשהגוש נתמך ושום חלק לא נופל החוצה.
- **Entity line — DRAFT** (20 words; ships only if the gate clears):
  > בקיר שבין הבית למרפסת השירות ובמסתור הכביסה שבחזית, בטון פלוס מנסרת ביהלום בגוש דן והמרכז, והגוש נתמך לפני החתך האחרון.
- **Answer block — DRAFT:**
  > **ש: איך פותחים קיר של מרפסת שירות או מסתור כביסה?**
  > ת: פתיחת הקיר בין מרפסת השירות לבית, או חיתוך מסתור הכביסה, נעשית בניסור יהלום בקו מסומן, כשהגוש נתמך ושום חלק לא נופל החוצה; סגירת המרפסת אינה בעמוד הזה. מהנדס קונסטרוקציה קובע אם הקיר נושא. שתי העבודות עשויות לגעת בצד החיצוני של הבניין, ועל הצורך בהיתר מחליטה הוועדה המקומית; בבית משותף, כשהשינוי פוגע ברכוש המשותף, נדרשת גם הסכמת האסיפה הכללית.
  > Notes: 58 words (the assembly consents, it does not decide the permit). `[SOURCE: whether a laundry screen and the wall to an enclosed service balcony count as touching «הצד החיצוני של הבנין» under s.145(א)(2), and whether the exempt-works regulations cover any part of this work — the draft names the decider and asserts no permit requirement]`.
- **What only this page carries:**
  - one searched phrase, two jobs: an opening in the inner wall to the kitchen, and a cut in the screen on the facade;
  - what sits in a service balcony and must be diverted first — water heater pipes, a drain, an AC outdoor unit, sometimes a gas line (`[SOURCE: the gas-safety rule for who may move a gas line]`);
  - whether the screen is structural or a cladding element, and how it is fixed to the slab — the engineer decides;
  - the floor-level cut meeting the balcony's waterproofing and drain (who seals, before the cut);
  - for a facade cut at height, the window page's support-and-fence method applies — link to it rather than repeat it.
- **The one decision table:** «קיר מרפסת השירות או מסתור הכביסה — מה נחתך, מה בודקים ומי מחליט». Columns: העבודה · מה נחתך · מה בודקים לפני · מי מחליט. Rows: an opening in the inner wall; cutting the laundry screen; (pointer row) removing the whole wall → wall-removal.
- **Rules to read at source:** Planning and Building Law s.145(א)(2) (nevo.co.il, law01/044_001); Land Law s.52 and the model bylaws s.2 / s.64 (nevo.co.il, law00/72897); the exempt-works regulations (nevo.co.il, Law01/501_065) for any sign that covers a screen or a balcony enclosure; the local planning policy on laundry screens in the 14 cities only as rule text, never as a city claim.
- **`relatedJobs`:** `wall-sawing/window-opening`, `wall-sawing/door-opening`, `demolition/wall-removal` · **`relatedGuides`:** `exterior-wall-permit`, `engineer-approval`, `opening-and-stability`.
- **Open owner questions:** the job itself (gate); the tool for a screen (wall saw or wire); whether he works at height on the facade side and who provides access; Q6; Q2.

##### חיבור ממ״ד חדש לבית קיים — פתיחת הפתח בקיר — `/services/wall-sawing/connect-new-mamad/`

- **Gate:** scope confirmed (owner, 2026-10-22): the builder builds the ממ״ד to a Home Front Command-approved plan; we cut the opening. ⏳ The permit-exemption temporary order — **read on Nevo on 13/11/2026** (https://www.nevo.co.il/law_html/Law01/501_065.htm, through a fetch tool; a person should open the page and confirm before relying on it):
  - sign ו׳1 is still headed «מיום 26.10.2023 עד יום 26.10.2026»;
  - reg 30ו still says the regulations keep applying to requests for approval under reg 30ג that were filed with the competent authority during the period;
  - three amendments are listed — 4.9.2024 (ק״ת 11446), 14.10.2024 (תיקון מס׳ 2, ק״ת 11504), 19.10.2025 (תיקון מס׳ 3, ק״ת 12065) — and none moves the end date past 26.10.2026; the page shows no "updated to" date;
  - so, as read today, **the period ended on 26/10/2026 and Nevo lists no extension: lapsed unless extended.** Nevo can lag the official gazette — check Reshumot on gov.il before the status line ships. The Home Front Command article on the order returned HTTP 403 to the fetch on 13/11/2026 and was **not read**; open it in a browser.
  - Also: the page goes on the calm list in `live.config.mjs` (Q10 was answered for the two existing ממ״ד pages — confirm it extends to this one); his approval before a byline.
- **Owned query:** already reserved in keyword-map §8.2 — חיבור ממ״ד לבית קיים · הוספת ממ״ד לבית קיים / לדירה קיימת · תוספת ממ״ד לבית קיים · בניית ממ״ד בבניין קיים (the cutting side only). Probe question #7 («איך מחברים ממ״ד חדש לבית קיים?») has no answering page today.
- **`metaTitle`:** חיבור ממ״ד חדש לבית קיים — פתיחת הפתח בקיר
- **Lead:**
  > ניסור יהלום של הפתח בקיר הבית שמחבר אליו ממ״ד חדש — לפי תוכנית מהנדס הקונסטרוקציה, אחרי שהממ״ד תוכנן ואושר בפיקוד העורף.
- **Entity line — DRAFT** (21 words; calm page, no promotional wording):
  > ממ״ד חדש מתחבר לבית קיים דרך פתח בקיר הבית, ואת הפתח בטון פלוס מנסרת בגוש דן והמרכז — לפי תוכנית מהנדס הקונסטרוקציה.
- **Answer block — DRAFT:**
  > **ש: איך מחברים ממ״ד חדש לבית קיים?**
  > ת: בחיבור ממ״ד חדש לבית קיים אנחנו מנסרים ביהלום את הפתח שמחבר את הבית לממ״ד, בקיר הבית, לפי תוכנית חתומה של מהנדס קונסטרוקציה; בניית הממ״ד עצמו, הדלת והחלון שלו אינם בעמוד הזה. את הממ״ד בונה הקבלן לפי תוכנית שאישר פיקוד העורף, ועל ההיתר מחליטה הוועדה המקומית. הפטור הזמני מהיתר הסתיים ב-26/10/2026, אלא אם הוארך, ובקשות שהוגשו בתקופתו ממשיכות להיבחן לפיו.
  > Notes: 59 words. `[SOURCE: who the «רשות המוסמכת» of reg 30ג is — the draft names the local committee only as the permit decider outside the order]`. `[OWNER: at which stage he usually cuts — before or after the ממ״ד walls are cast — and who gives him the opening's dimension]`; until answered the page says the stage and the size come from the engineer's and the builder's plan.
- **Dated status block — DRAFT** (rendered beside the sources line, re-read on every deploy day):
  > נכון ל-13/11/2026: הוראת השעה שאפשרה לבנות ממ״ד אחד ליחידת דיור בבנייה נמוכה או צמודת קרקע בלי היתר בנייה, באישור פיקוד העורף, חלה מ-26/10/2023 עד 26/10/2026, ובנוסח התקנות בנבו לא מופיעה הארכה. בקשות שהוגשו לרשות המוסמכת בתקופה הזו ממשיכות להיבחן לפיה. ההחלטה בכל מקרה אינה שלנו: על אישור הממ״ד מחליט פיקוד העורף, ועל ההיתר, כשהוא נדרש — הוועדה המקומית לתכנון ולבנייה.
  > Notes: the conditions restate business-facts §I (regs 30א–30ו). `[SOURCE: Reshumot and the HFC article on the deploy day; update the date and the sentence]`.
- **What only this page carries:**
  - who does what: the planner, Home Front Command's approval, the builder, the structural engineer, and the one cut that is ours;
  - the house wall as the element being opened — usually an exterior wall, so the engineer sets the opening, the lintel and the order of work;
  - the order relative to the new structure (`[OWNER]` above) and protecting the occupied home from the wet cut's water and dust;
  - the dated status of the temporary order with the reg 30ו carry-over;
  - what we do not do: build the ממ״ד, supply or install its door, window or any passage — and no system or product is named;
  - the completion notice under reg 30ד(4) includes a registered structural engineer's confirmation that the frame and stability were not harmed (business-facts §I) — why the engineer's plan for the opening matters even under the order.
- **The one decision table:** «חיבור ממ״ד חדש — מי מחליט, ומה צריך להיות ביד לפני הניסור». Columns: השלב · מי מחליט או מבצע · מה צריך להיות ביד לפני שקובעים יום ניסור. Rows: planning the ממ״ד (planner; Home Front Command approval); the permit or the order that applies (local committee or the competent authority; the status block); the opening in the house wall (structural engineer — signed plan; we cut); building the ממ״ד, its door and window (the builder; approved products, none named).
- **Rules to read at source:** the exempt-works regulations, sign ו׳1, regs 30א–30ו and 30ד(4) (Nevo, read 13/11/2026 as above); Reshumot for any extension; the Home Front Command article on the order (403 on 13/11/2026 — unread) and its protected-space FAQ (https://www.oref.org.il/heb/questions-answers/protected-space-faq/); Planning and Building Law s.145 for the permit default; Land Law s.52 and the model bylaws when the addition is in a shared building.
- **`relatedJobs`:** `wall-sawing/door-opening`, `core-drilling/mamad` · **`relatedGuides`:** `mamad-drilling`, `engineer-approval`, `opening-and-stability`.
- **Open owner questions:** the stage of the cut and who supplies the dimension; whether he works for the builder, the homeowner or both; Q6; Q10 for this page. Follow-on outside this cluster: once the page exists, the ממ״ד job's answer block («…והפתח לחיבור ממ״ד חדש אינם בעמוד הזה») should link to it — a change to a signed page.

#### D. For the owner's re-read

The pillar and both job pages are signed by אור שוורץ; every line below adds or changes words on them.

- **Pillar — A1:** the hero shows a new lead sentence (brand + rail saw + area + the engineer rule) instead of the description.
- **Pillar — A2:** a new five-row «בקצרה» card under the answer block (scope, trade pricing wording, what makes it longer, when an engineer — with the concrete-partition rule — and the area).
- **Pillar — A3:** a new H3 «מה משפיע על המחיר» with four wall-specific drivers and a link to `/pricing/`.
- **Pillar — A4:** a new H2 «מה לברר לפני שמזמינים ניסור של פתח בקיר בטון» with five checks; its last line is added only when the planned contractor guide ships.
- **Pillar — A5:** three chips under the hero.
- **Pillar — A6:** two new FAQs (rebar in the opening; a wall thicker than the disc reaches), also added to `FAQPage`.
- **Pillar — A7:** a new line under «עבודות נפוצות» linking to «הורדת קיר בטון בדירה», and a new related link «קידוח בטון למזגן».
- **Door-opening — B1:** a new entity line next to «חלק מהשירות».
- **Door-opening — B2:** a new seven-step list «סדר העבודה בפתח דלת — שלב אחר שלב».
- **Door-opening — B3:** a new FAQ «מי מפנה את הבטון שנחתך מפתח הדלת?», also in `FAQPage`.
- **Door-opening — B4:** a new block-wall section «קיר בנוי או קיר יצוק — מה משתנה בפתח לדלת?» — approval as a change, including the lintel sentence and the block-partition rule.
- **Window-opening — B1:** a new entity line next to «חלק מהשירות».
- **Window-opening — B2:** a new seven-step list «סדר העבודה בחלון בחזית — שלב אחר שלב».
- **All three pages:** `dateModified` / «עודכן» moves to the ship date. The three C pages are new pages; each needs its own approval, not a re-read.
- **For his decision, not a text change here:** every new block follows D9, but the live pillar `structural` «קיר חלוקה (קיר שאינו נושא) אפשר לפתוח לפי המידות שתרצו» does not (concrete partition) — he decides whether to bring it in line (a change to signed text).

### 6.2 קידוח בטון ביהלום — `/services/core-drilling/`

**Today.** About 1,045 body words, signed 26/10/2026: a 46-word answer block («מהו קידוח יהלום ומתי צריך אותו?»), 3 intro paragraphs, 4 job cards, included (5) and not-included (4: removal per quote, scanning separate, sleeve and sealing by others, no PT slab without a plan) lists, method, site impact, engineer box, 4 steps, 5 guides, 3 related links, 4 FAQs. Gaps:

- no «בטון פלוס» or area in the body;
- no pricing model and no `/pricing/` link, though all four job pages say «מחיר לכל קידוח, ללא מינימום הזמנה»;
- no chips, no buyer's checks, first CTA at word 807.

Both benchmarks (yahalom-d.co.il/services/diamond-drilling-of-concrete/, powerdrilling.co.il/concrete-drillings/; both drilling runs) answer what we do not: inch sizes («צול» is nowhere on our site) and how diameter and thickness change one hole's cost (price matrices). A2 row 2 and A3 close the cost gap. The inch gap is split: 7.6 takes the conversion, C1 who sets the diameter.

#### A. Pillar page — new blocks

**A1. Hero lead (the entity sentence)** — new field `services[].heroLead`, used in the hero only (cards and schema keep `description`).

> בטון פלוס קודחת בגוש דן והמרכז מעברים עגולים בבטון — לצנרת, לחשמל, למיזוג ולאוורור, בקירות, ברצפות ובתקרות — בכוס יהלום על מעמד מעוגן, והליבה יוצאת שלמה.

Notes: 24 words. Stand and whole core are pillar-only, from `method`. Brand-first stays here; §6.3 and §6.5 rebuild.

**A2. «בקצרה» card** — new field `serviceDepth["core-drilling"].glance`, under the answer block.

| שאלה               | תשובה                                                                                                                                                                                            |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| מה כולל השירות?    | סימון הנקודה, עיגון מעמד הקידוח, קידוח דרך הבטון והזיון והוצאת הליבה, ואיסוף המים והבוצה; השחלת הצנרת והאיטום — בידי האינסטלטור, החשמלאי או קבלן המיזוג.                                         |
| איך מתמחרים?       | מחיר לכל קידוח, ללא מינימום הזמנה — גם לקידוח בודד. המחיר של כל חור תלוי בקוטר, בעובי הבטון ובזיון בנקודה ובגישה.                                                                                |
| כמה זמן זה לוקח?   | שיטת הקידוח, רטוב או יבש, ומספר החורים משפיעים על משך העבודה, וכך גם הקוטר, עובי הבטון והזיון בכל נקודה. הערכת זמן לכל הנקודות יחד מקבלים עם ההצעה.                                              |
| מתי צריך מהנדס?    | בקיר נושא, בקיר הקשחה, בקורה, בעמוד ובקיר ממ״ד, בחורים צפופים או גדולים וכשיש ספק — רק בהנחיית מהנדס קונסטרוקציה; במחיצת בטון — אחרי אישור בכתב שאינה נושאת. בקיר ממ״ד חלים גם כללי פיקוד העורף. |
| איפה אנחנו עובדים? | בגוש דן והמרכז — 14 ערים; הרשימה המלאה בעמוד **אזורי השירות**. בדירה מאוכלסת השכנים שומעים את הקידוח, ולכן את השעות מתאמים איתם מראש.                                                            |

Notes: rows 23 / 20 / 29 / 32 / 22 words.

- Row 2: the fixed sentence ends at the full stop, no multi-hole discount `[OWNER: Q2 follow-up]`.
- Row 3: leads with wet/dry and hole count, own closer, no number `[OWNER: Q6]`.
- Row 4: live `structural` with the concrete-partition rule; the PT clause moved to A4 #3.
- Row 5: «14» from `serviceAreas.length`; the occupied-flat clause is drilling-only.

**A3. «מה משפיע על המחיר» block** — a short H3 after «מה לא כלול — ומי אחראי לזה».

> **מה משפיע על המחיר**
>
> - קוטר הכוס — נגזר ממה שעובר בחור: צינור, כבל, תעלת מיזוג או שרוול.
> - קידוח בבטון מזוין עבה — בקיר ממ״ד, למשל, הקידוח איטי יותר מאשר במחיצה, כי העובי וצפיפות הזיון בנקודה גדולים יותר.
> - כיוון הקידוח והצד השני — אופקי בקיר, אנכי ברצפה או בתקרה, או בשיפוע לניקוז — וההגנה על החזית או על הקומה שמתחת.
> - רטוב או יבש — מקור מים ואיסוף הבוצה, או שאיבת אבק צמודה כשמים בחדר אסורים.
>
> מחיר לכל קידוח, ללא מינימום הזמנה — גם לקידוח בודד. מה עוד נכנס להצעה, למשל פינוי הבטון מהאתר — בעמוד **ממה מורכב המחיר של ניסור וקידוח בטון**.

Notes: the closer uses §8.5's anchor and is the pillar's first cost link. Driver 2 named by mechanism. All four are drilling-only.

**A4. «מה לברר לפני שמזמינים» block** — an H2 before the FAQ.

> **מה לברר לפני שמזמינים קידוח בטון ביהלום**
>
> 1. **מה יעבור בחור, ומי קובע את הקוטר?** — חור צר מדי עלול לחייב מתאם או קידוח שני. את הקוטר קובע מי שמשחיל את הצנרת, הכבל או התעלה; אנחנו בוחרים את כוס הקידוח לפי המידה שהוא מסר, וכשאין מידה — לפי מה שיעבור בחור, כולל מרווח לשרוול ולאיטום.
> 2. **מה עובר בתוך הבטון בנקודה?** — כוס היהלום חותכת כל מה שבדרכה: צינור מים, כבל חשמל, מוט זיון. אנחנו עוברים על התוכניות ומסמנים כל נקודה מראש, ובמקומות רגישים ממליצים על סריקה, שמוזמנת בנפרד.
> 3. **האם האלמנט נושא — ואם זו תקרה, האם היא דרוכה?** — בקיר נושא, בקיר הקשחה, בקורה, בעמוד ובקיר ממ״ד, בחורים צפופים ובקטרים גדולים, וכשיש ספק אם האלמנט נושא, מהנדס קונסטרוקציה קובע אם מותר, היכן, באיזה קוטר ובאיזה מרווח. בקיר ממ״ד חלים גם כללי פיקוד העורף, ובכל ספק פיקוד העורף מחליט. אנחנו קודחים באלמנט כזה רק לפי הנחיית המהנדס, ובתקרה דרוכה לא קודחים בלי תוכנית כבלים ובלי אישור מהנדס. מה הקונסטרוקטור מאשר, ובאילו מצבים האישור הוא חובה — במדריך **מתי צריך אישור קונסטרוקטור לפתיחת פתח?**
> 4. **רטוב או יבש, ולאן יגיעו המים והרעש?** — בקידוח רטוב המים מקררים את היהלום ומונעים אבק, אבל עלולים לזלוג לקומה שמתחת, וכל קידוח נשמע בדירות הסמוכות. ברוב העבודות אנחנו קודחים רטוב, מגינים על הרצפה ואוספים את הבוצה, מתאמים עם השכן מלמטה כשקודחים ברצפה, ובבניין מאוכלס קודחים בשעות שבהן מותרת עבודה רועשת. ההשוואה — במדריך **קידוח יבש או רטוב — מה ההבדל ומה צריך להכין?**
> 5. **מה כלול בהצעה, ומה נשאר לבעלי המקצוע?** — כשהחלוקה כתובה בהצעה, כל בעל מקצוע יודע מראש מה עליו: מי משחיל, מי אוטם ומי מפנה את הבטון. אצלנו השחלת הצינור, איטום המעבר ואיטום האש הם בידי האינסטלטור, החשמלאי או קבלן המיזוג; פינוי הבטון מהאתר אינו כלול בכל עבודה, והוא נקבע בהצעת המחיר.
>
> מה עוד שואלים לפני שבוחרים מי יקדח — במדריך איך בוחרים קבלן ניסור בטון.

Notes:

- "We" clauses restate live `intro`, `excluded`, `method`, `siteImpact`, `structural`. The H2 is service-scoped and avoids «קבלן קידוח בטון» (C5).
- #2 keeps the live scanning wording `[OWNER: Q5]`. #3: PT as a refusal; the link names the guide's own H2s.
- #4 and #5 are native here; #4's noise clause no longer repeats §6.5. Closing line: plain text until 7.2.

**A5. Trust line under the hero**

> באלמנט נושא — רק עם מהנדס · הבעלים בשטח · ללא מינימום — גם לקידוח בודד

Notes: in D13's order.

**A6. FAQ** — keep the four existing questions (two of their sentences are frozen). Add:

> **ש: מה צריך להכין לפני קידוח בקיר או בתקרה?**
> ת: לדעת מה יעבור בחור ובאיזה קוטר, לסמן את הנקודה משני צידי הקיר או התקרה, לפנות רהיטים מהסביבה ולוודא מקור מים קרוב; חשמל במקום — לפי מה שהעבודה דורשת, כפי שנסכם מראש. בבניין מאוכלס מתאמים שעות עם השכנים, ובאלמנט נושא — הנחיית מהנדס קונסטרוקציה ביד.

> **ש: יש מינימום הזמנה לקידוח?**
> ת: לא. אנחנו מתמחרים קידוח לפי חור: מחיר לכל קידוח, ללא מינימום הזמנה — גם לקידוח בודד. למשל: חור אחד למזגן, למייבש או לקולט אדים. המחיר של כל חור תלוי בקוטר, בעובי הבטון ובזיון בנקודה ובגישה, ונקבע בהצעת מחיר אחרי שרואים את הקיר ואת המידות.

Notes: 42 / 43 words, both into `FAQPage`.

- Q1 is scoped to drilling; 7.1 owns the family (link when it ships, §8); power is conditional `[OWNER: power]`.
- Evidence: the sweep's preparation question had no good contractor answer; Q1 restates the wet-vs-dry checklist. Benchmarks publish minimum-order lines; Q2 is the confirmed term.
- Left out: «כמה עולה…» (`/pricing/`) and inch questions (7.6, C1).

**A7. In-copy links to add** — all inside the new blocks.

| Anchor (Hebrew)                              | href                                | Where                       |
| -------------------------------------------- | ----------------------------------- | --------------------------- |
| אזורי השירות                                 | `/service-areas/`                   | A2 row 5                    |
| ממה מורכב המחיר של ניסור וקידוח בטון         | `/pricing/`                         | A3 closing                  |
| מתי צריך אישור קונסטרוקטור לפתיחת פתח?       | `/guides/engineer-approval/`        | A4 check 3 (unlinked today) |
| קידוח יבש או רטוב — מה ההבדל ומה צריך להכין? | `/guides/wet-vs-dry-drilling/`      | A4 check 4                  |
| איך בוחרים קבלן ניסור בטון                   | plain text until 7.2 ships (מתוכנן) | A4 closing                  |

Notes: guide titles used whole (engineer-approval's is frozen). New fields need link-capable parts (like `paragraphLinks`).

#### B. Job pages under this pillar

All four are signed: five FAQs, answer block, decision table, rules, included / excluded, «מה לשלוח לנו», price factors, sources. None has numbered steps or names the brand and the area.

**B1. Entity line** — new optional field `Job.entityLine`, next to «חלק מהשירות».

| Job page                                   | Entity line                                                                                                                                    |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `/services/core-drilling/air-conditioner/` | המעבר למזגן נקדח מבפנים החוצה ובשיפוע שהמתקין קבע — בטון פלוס קודחת אותו בגוש דן והמרכז, גם כשמדובר בחור אחד בלבד.                             |
| `/services/core-drilling/mamad/`           | בקיר ממ״ד קיים בגוש דן והמרכז, בטון פלוס קודחת את הקדח למעבר בעל אישור פיקוד העורף — לפי כללי הפיקוד, ורק לפי הנחיה בכתב של מהנדס קונסטרוקציה. |
| `/services/core-drilling/dryer-vent/`      | מייבש כביסה מפליט צריך יציאה החוצה: את החור הזה בטון פלוס קודחת בגוש דן והמרכז, בקוטר ובכיוון שבספר ההוראות של הדגם.                           |
| `/services/core-drilling/range-hood/`      | את קוטר החור לקולט אדים עם יציאה החוצה, או לוונטה בחדר שירות, קובע היצרן; בטון פלוס קודחת חורים כאלה בגוש דן והמרכז.                           |

Notes: 20 / 26 / 21 / 22 words; builds: passive object first · brand first · «כש…» · fronted object; C uses five more.

- Single-hole angle on AC only. Dryer rebuilt off the ממ״ד opening; hood no longer opens «בגוש דן והמרכז,».
- ממ״ד = HFC rules, written instruction (Q13), no product, no reading of «כולל ממ״דים».

**B2. «שלב אחר שלב» — numbered steps** — new field `Job.steps`, after the method section. Each step restates its page.

`/services/core-drilling/air-conditioner/`

> **מהסימון של המתקין ועד הרוזטה — שלב אחר שלב**
>
> 1. מתקין המיזוג קובע את מקום שתי היחידות, את הקוטר ואת השיפוע, ומסמן את הנקודה.
> 2. בעל הנכס בודק את המיקום מול תנאי תקנה 19 או מול ההיתר, ובבית משותף — את ההסכמות.
> 3. בקיר נושא או מקשיח, וכשיש ספק — מהנדס קונסטרוקציה קובע אם מותר, היכן ובאיזה קוטר.
> 4. אנחנו מאמתים את הנקודה מולכם, ובודקים מה מתחת לנקודת היציאה — מדרכה, חניה או מרפסת.
> 5. מפנים את הריהוט שמתחת, מגינים על הרצפה ומעגנים את המעמד מבפנים, בשיפוע קל כלפי חוץ.
> 6. קודחים בכוס יהלום, לרוב רטוב; לקראת הפריצה מצמצמים את המים, והליבה נשלפת פנימה.
> 7. מתקין המיזוג משחיל צנרת ושרוול, אוטם מבפנים ומבחוץ ומרכיב רוזטה, שמכסה בדרך כלל את השפה.

`/services/core-drilling/mamad/` (calm page)

> **הקדח למעבר המאושר — שלב אחר שלב, ומי מחליט בכל שלב**
>
> 1. בודקים קודם אם יש בקיר הממ״ד שרוול או מעבר קיים, ושואלים את המתקין המוסמך אם אפשר להשתמש בו.
> 2. פיקוד העורף קובע את הכללים, מאשר את מוצרי המעבר ומחליט בכל ספק; המוצר שנבחר קובע את הקוטר ואת הקיר שבו קודחים.
> 3. לפני כל קדח — הנחיה בכתב של מהנדס קונסטרוקציה: באיזה קיר, היכן ובאיזה קוטר קודחים.
> 4. מסמנים את הנקודה לפי ההנחיה, ובמעבר ניקוז מתאמים עם המתקין גם את מקום הברזים.
> 5. מפנים ארונות ומדפים, מכסים את מערכת הסינון ומגינים על הרצפה משני צידי הקיר.
> 6. קודחים קידוח ליבה רטוב בכוס יהלום, שולפים את הליבה ומנקים את הקדח לדופן חלקה.
> 7. מתקין בעל תעודת הסמכה מרכיב ואוטם את המעבר, ואחר כך נבדקת האטימות לפי ת״י 4577.

Notes: HFC decides (2); written instruction before the hole (3, Q13); step 7 is others' work (Q14), no product. «המתקין המוסמך» is the live phrase.

`/services/core-drilling/dryer-vent/`

> **מספר ההוראות ועד חור יציאה מוכן — שלב אחר שלב**
>
> 1. בודקים בספר ההוראות אם הדגם הוא מייבש מפליט, שצריך יציאה החוצה, או מייבש מעבה או משאבת חום.
> 2. קובעים את הקוטר לפי הצינור או ערכת היציאה שבספר ההוראות, או לפי הערכה שקניתם.
> 3. מסמנים קרוב ככל האפשר לפתח הפליטה, אחרי בירור תוואי המים, הניקוז והחשמל בפינת הכביסה.
> 4. בעל הנכס סוגר לפני יום הקידוח את ההיתר מול הוועדה המקומית כשנדרש, ואת ההסכמות בבית משותף.
> 5. בקיר נושא או מקשיח, וכשיש ספק — קודחים רק לפי הנחיית מהנדס קונסטרוקציה.
> 6. מפנים את שתי המכונות מהפינה, כפי שסוכם בהצעה; מעגנים את המעמד מבפנים וקודחים בכיוון שבספר ההוראות.
> 7. לקראת הפריצה מצמצמים את המים; את הצינור, ערכת היציאה והשסתום משלים מי שמתקין את המייבש.

Notes: step 1 defers to the manual, as the page does.

`/services/core-drilling/range-hood/`

> **מבחירת הקולט ועד הרפפה — שלב אחר שלב**
>
> 1. בוחרים את הקולט ואת מצב העבודה שלו — רצוי לפני הזמנת המטבח; במצב סינון אין צורך בחור.
> 2. המתקין קובע לפי הוראות ההתקנה קוטר, גובה ומסלול; לפני הסימון מבררים צנרת גז ונקודות חשמל.
> 3. ליד קורה או משקוף מורידים את הנקודה; בהם, בקיר נושא או מקשיח, וכשיש ספק — רק בהנחיית מהנדס קונסטרוקציה.
> 4. בעל הנכס בודק מול הוועדה המקומית אם הפתח טעון היתר, ובבית משותף — את ההסכמה שהתקנון דורש.
> 5. רצוי לקדוח לפני שהארונות העליונים מותקנים; במטבח מותקן, המזמין או מתקין המטבח מפרקים את הארון שחוסם.
> 6. מכסים משטח, כיריים וכיור, מעגנים את המעמד וקודחים; לקראת הפריצה מצמצמים את המים.
> 7. המתקין מרכיב את הקולט או הוונטה, הצינור, שסתום האל-חוזר והרפפה, ואוטם סביב הצינור.

Notes: «האל-חוזר» as live. No duration, figure, new fact or owned heading wording.

**B3. FAQ additions** (each page has 5 FAQs)

`/services/core-drilling/air-conditioner/` — one addition:

> **ש: כמה עולה קידוח בטון למזגן?**
> ת: אנחנו מתמחרים קידוח לפי חור: מחיר לכל קידוח, ללא מינימום הזמנה — גם לקידוח בודד. זה נכון גם לחור אחד למזגן. המחיר של החור תלוי בעובי הקיר ובזיון בנקודה, בעיקר סמוך לקורה או למשקוף, בקוטר שהצרור והשרוול דורשים, בגישה ובהגנה על החזית ועל מה שמתחת, ובאפשרות לעבוד רטוב. פינוי הבטון מהאתר נקבע בהצעת המחיר.

Notes: 53 words. A job query's price form is the job page's (§8 rule 4); backlog demand: strong. Dryer and hood already ask it. Drivers = the page's `priceFactors`.

`/services/core-drilling/mamad/` — one addition:

> **ש: מי אוטם את הקדח בקיר הממ״ד אחרי הקידוח?**
> ת: האטימה אינה חלק מהקידוח: לפי המפרט של פיקוד העורף, את מוצר המעבר מרכיב ואוטם רק מתקין בעל תעודת הסמכה מהיצרן או מהמשווק בישראל, ואחרי ההתקנה נדרשת בדיקת אטימות לפי ת״י 4577. תיקון טיח או חיפוי סביב הקדח הוא עבודת גמר — בממ״ד מחפים רק לפי ת״י 5075. בכל ספק פיקוד העורף מחליט.

Notes: 51 words. «איטום חור בממ״ד · תיקון חור בממ״ד»: medium demand, unowned. All facts are on the page; "not part of the drilling", not "we never seal" (Q14).

Dryer-vent and range-hood: no addition. Dryer questions are answered (duration waits for Q6); the hood phrases left are installer intent («התקנת קולט אדים עם ארובה», «התקנת ונטה»: "mention, never target").

**Note on existing copy, not changed here.** Five approved captions imply we scan as routine: dryer-vent main («סורקים את הזיון»), range-hood main («סורק זיון ופלס עוזרים לוודא את המיקום»), the `/guides/mamad-drilling/` lead («…וסורקים את הבטון המזוין»), the `/pricing/` survey image, the `/guides/opening-and-stability/` lead. The pillar says «מוזמנת בנפרד». Re-word them through the image pipeline (`content/images/plan.json`), never by hand `[OWNER: Q5]`.

#### C. New sub-service pages — briefs

Each brief carries a draft `entityLine`, built unlike the others and unlike B1. Steps are drafted when the page is written.

##### קידוח בטון 4 צול — וכל הקטרים מ-2 עד 10 צול — `/services/core-drilling/4-inch/`

- **Gate:** Q3 (bits, maximum depth) and `[SOURCE: צול = אינץ׳]`, shared with 7.6. Until Q3: how a diameter is chosen, nothing on which sizes or how deep. The planned H1's «…וכל הקטרים מ-2 עד 10 צול» is a capability claim, kept only if Q3 confirms it; else «קידוח בטון 4 צול — מי קובע את הקוטר ומה עובר בחור» `[OWNER: Q3]`.
- **Owned query** (split §8.2 as 7.6 proposes): קידוח בטון 4 צול · קידוח יהלום 4 צול · קידוח בטון 2 / 3 / 6 / 8 / 10 צול, and their price forms; the conversion questions go to 7.6.
- **`metaTitle`:**
  > קידוח בטון 4 צול — מי קובע את הקוטר ומה עובר בו
- **`entityLine`:**
  > חור שקוטרו נמסר בצולים — בטון פלוס מבררת קודם מי קבע את המידה ומה יעבור בו, ורק אז קודחת אותו, בכל גוש דן והמרכז.
- **Lead:**
  > 4 צול הם 101.6 מ״מ — אבל את קוטר הכוס קובע מה שעובר בחור, לא המספר לבדו.
- **Answer block — DRAFT** (47 words):

  > **ש: מה זה קידוח בטון 4 צול?**
  > ת: קידוח בטון 4 צול הוא קידוח ליבה בכוס יהלום בקוטר שמוגדר בצולים — 4 צול הם 101.6 מ״מ; העמוד הזה עוסק בחורים עגולים בקיר, ברצפה ובתקרה, לא בפתחים מלבניים. את קוטר הכוס קובע מה שעובר בחור — צינור, שרוול או תעלה — כפי שהמתקין או היצרן מגדירים, ולא המספר לבדו.

  Notes. The factor and «(אינץ׳)» move to 7.6; the 4″ figure stays under the gate; the added clause restates the AC and dryer-vent pages. The metaTitle drops «איזה קוטר», a 7.6 query («איזה קוטר זה 4 צול»).

- **Pointer sentence to 7.6** (plain text until live; `/guides/inch-to-mm/` (מתוכנן)):
  > את ההמרה המלאה מצולים למילימטרים ולסנטימטרים, לכל הקטרים, מפרט המדריך כמה זה 4 צול בס״מ.
- **What only this page carries:**
  - Who sets the diameter in each job (the table), linking the AC, dryer-vent, range-hood and ממ״ד pages.
  - A pipe's nominal inch size is not its outside diameter; the bit follows what passes plus the sleeve. Figures need `[SOURCE: a pipe maker's catalogue, outside diameter by nominal size]`.
  - Existing ממ״ד walls: up to 8 אינץ׳ by HFC spec §10.1.2, as the ממ״ד page states (the spec's word, quoted).
  - What deeper holes in thicker elements change, qualitatively; maximum depth and our bits wait for Q3.
  - Evidence: the sweep and competitor re-checks found a wrong inch factor on several sites; AI probe #8 has no page. 7.6 answers the conversion, this page the job.
- **The one decision table:** «מי קובע את הקוטר בכל עבודה». Columns: עבודה · מי קובע · איפה זה כתוב. Rows, each from its live page, no conversion column:
  - AC: the installer, by unit and bundle, plus a sleeve margin.
  - Vented dryer: the model's manual or exit kit.
  - Hood or vent: the installer, by the maker's instructions.
  - Existing ממ״ד wall: the HFC-approved product plus the engineer's written instruction (spec §10.1.2).
  - Other pipe or cable: the plumber or electrician — outside diameter plus sleeve and sealing margin (catalogue `[SOURCE]` before any figure).
- **Rules to read at source before writing:** NIST OWM "SI Units – Length", https://www.nist.gov/pml/owm/si-units-length (opened for 7.6, 13/11/2026), with 7.6's `[SOURCE: צול = אינץ׳]`; HFC's 2023 protective-products spec §10.1.2 (re-check the link); the makers' manuals on the dryer-vent and range-hood pages, if their sizes are repeated.
- **`relatedJobs` / `relatedGuides`:** core-drilling/air-conditioner, core-drilling/dryer-vent, core-drilling/range-hood / wet-vs-dry-drilling, mamad-drilling, and 7.6 when it ships (both ways).
- **Open owner questions:** Q3 (bits, depth, the H1); Q2 follow-up (no multi-hole discount); Q6.

##### קידוח ברצפה ובתקרה לצנרת ולחשמל — `/services/core-drilling/floor-and-ceiling/`

- **Gate:** S3; no owner question blocks the page.
  - The engineer sentence follows the live rule: engineer for a PT slab (with the tendon plan), close groups, large diameters and any doubt; in an ordinary slab, check above and below and protect from water. Never «כל חיתוך בפלטה» for a round passage. `[OWNER: a single small hole in an ordinary slab — engineer or not?]` (one question with §6.3).
  - Scanning stays «מומלצת במקומות רגישים ומוזמנת בנפרד»; the PT slab stays a refusal, never a service (Q5).
- **Owned query** (reserved in §8.2): קידוח ברצפה · קידוח בתקרה · קידוח חור בתקרה · קידוח תקרה; plus «הזזת נקודת ביוב», moved from §8.3 while the channel question is open.
- **`metaTitle`:**
  > קידוח ברצפה ובתקרה לצנרת ולחשמל
- **`entityLine`:**
  > מעבר אנכי לצנרת ולחשמל דרך רצפת בטון או תקרה, בין שתי קומות: זו העבודה שבטון פלוס מבצעת בגוש דן והמרכז.
- **Lead:**
  > קודחים בכוס יהלום מעבר עגול ואנכי ברצפת בטון או בתקרה — לצנרת מים וביוב, לחשמל ולתקשורת — ודואגים שהמים והליבה לא יגיעו לקומה שמתחת.
- **Answer block — DRAFT** (59 words):

  > **ש: איך קודחים חור ברצפת בטון או בתקרה?**
  > ת: קידוח ברצפה או בתקרה הוא קידוח ליבה אנכי בכוס יהלום, למעבר צנרת, חשמל או ניקוז; פתח מלבני נפתח בניסור ואינו בעמוד הזה. בפלטה רגילה מוודאים מה יש מעליה ומתחתיה. בחורים צפופים, בקוטר גדול ובכל ספק קודחים לפי הנחיית מהנדס, ובתקרה דרוכה לא קודחים בלי תוכנית כבלים ובלי אישורו. המים נאספים והליבה נתפסת, כך ששום דבר לא מגיע לקומה שמתחת.

  Notes: last sentence plus the full D10 rule; «על מעמד מעוגן» and «בין קומות» cut to stay within 60.

- **What only this page carries:**
  - Two units at once: what is above and below, water kept off the floor below, the core kept from falling (live wet-vs-dry wording).
  - From above or below (pillar FAQ: «אנכית מלמעלה או מלמטה») and what each changes for water and the core.
  - The slab type (cast, ribbed with blocks, precast, post-tensioned, as the floor-ceiling pillar names them) and what a hole may meet `[SOURCE / OWNER: specifics per slab type]`.
  - The floor build-up above the slab and pipes in it `[OWNER: what he checks before drilling down]`.
  - Groups of holes: the engineer sets spacing and diameter (pillar FAQ). Sleeves and fire-stopping between floors: the installer (`excluded`).
  - H2 «הזזת נקודת ביוב — מה נקדח בפלטה?»: a new toilet or drain point needs a round vertical passage, drilled at the plumber's point and diameter; the flat below and consent as in the rules below; piping, connection and finish are not ours. No sawn channel; a separate page only if he confirms channel cutting (§6.3) `[OWNER: channel cutting]`.
- **The one decision table:** «מה בודקים לפני קידוח בפלטה, לפי סוג התקרה». Columns: סוג הפלטה · מה עלול להיות בנקודה · מי מחליט · מה זה אומר לקידוח. Rows: cast, ribbed with blocks, precast, post-tensioned (the refusal). No existing page has it.
- **Rules to read at source before writing:** Land Law s.52 and model bylaws s.2 with s.64 — does a hole through a slab shared with the unit below need the neighbour's or the assembly's consent, and who decides `[SOURCE: nevo.co.il/law_html/law00/72897.htm]`; the noise-hours guide's sources; for PT slabs the calendar's "no Hebrew regulation found in two searches" (say so if mentioned).
- **`relatedJobs` / `relatedGuides`:** core-drilling/range-hood (island hood through the ceiling) / wet-vs-dry-drilling, engineer-approval, noise-hours. In copy: `/services/floor-ceiling-sawing/` for rectangular openings.
- **Interim holder:** the pillar's signed FAQ «האם אפשר לקדוח בתקרה?» answers this query today; §8 rule 3 would re-word it on ship — decide with the owner `[OWNER: re-read]`.
- **Open owner questions:** Q5 (scanning, PT); Q3 (depth, so slab thickness); Q6; D10; channel cutting.

##### קידוח עוגנים בבטון — חורים לעיגון ולהשרשת ברזל — `/services/core-drilling/anchor-holes/`

- **Gate:** anchor drilling is confirmed (2026-10-22); his method is not. With a hammer drill, not a diamond core bit, the page may not belong under core drilling. Some bonded-anchor data sheets restrict diamond-cored holes (backlog), so copy follows the maker's instructions, never a general rule `[OWNER: method; supplies or installs anchors; drills only to an engineer's or maker's specification]`.
- **Owned query** (move from §8.3 to §8.2 before drafting): קידוח עוגנים · עיגון ברזל · השרשת ברזל. «עיגון כימי» and brand names stay untargeted (product intent).
- **`metaTitle`:**
  > קידוח עוגנים בבטון — לעיגון ולהשרשת ברזל
- **`entityLine`:**
  > בעיגון ובהשרשת ברזל בבטון קיים, המהנדס ויצרן מערכת העיגון קובעים את הקוטר, את העומק ואת השיטה — ובטון פלוס קודחת את החורים בגוש דן והמרכז.
- **Lead:**
  > קודחים בבטון קיים את החורים לעוגנים ולהשרשת ברזל — בקוטר, בעומק ובמקום שבתוכנית, ובשיטה שיצרן מערכת העיגון מתיר.
- **Answer block — DRAFT** (48 words):
  > **ש: מה כולל קידוח עוגנים בבטון?**
  > ת: בקידוח עוגנים אנחנו קודחים בבטון קיים את החורים שבהם מעגנים או משרישים ברזל — בקוטר, בעומק ובמיקום שקבע מהנדס הקונסטרוקציה, ובשיטה שהוראות היצרן של מערכת העיגון מתירות; העוגן, הדבק וההתקנה אינם בעמוד הזה. חורי מעבר לצנרת — בעמוד קידוח בטון ביהלום. ואם חור פוגש זיון קיים, ההכרעה היא של המהנדס.
- **What only this page carries:**
  - Diameter and depth come from the anchor system's instructions and the engineer's plan, not the driller.
  - Hole cleaning before the anchor goes in, as the maker requires `[SOURCE: the maker's installation instructions]`.
  - Method and the maker's restrictions (diamond-cored or hammer-drilled), per the Gate.
  - Edge distance and spacing: the engineer. Hitting rebar: the engineer decides whether the hole moves.
  - Horizontal and overhead holes: what changes for water and slurry.
- **The one decision table:** «מי קובע מה בחור לעוגן». Columns: מה נקבע · מי קובע · איפה זה כתוב · מה זה אומר לקידוח. Rows: diameter and depth, method, cleaning, location / edge distance / spacing, meeting rebar.
- **Rules to read at source before writing:** the installation instructions (and any European Technical Assessment) of the system the engineer specifies, naming no product; whether an Israeli standard covers post-installed anchors `[SOURCE: check at SII before naming any ת״י]`.
- **`relatedJobs` / `relatedGuides`:** none; no sibling does anchor work, and a strengthening link would imply unnamed work `[OWNER: the typical anchor job]` / engineer-approval, opening-and-stability. The sibling grid (§8.2) still shows the other core-drilling jobs, so the page meets D8 without a hand-picked related job.
- **Open owner questions:** the Gate's three; Q3.

##### קידוח גלעין מבטון לבדיקת חוזק — `/services/core-drilling/core-samples/`

- **Gate:** core samples are confirmed (2026-10-22). Open: his scope next to accredited labs (who tests, who carries the sample, who fills the hole). The draft says only that we drill and a lab tests.
- **Owned query** (move from §8.3 to §8.2 before drafting): בדיקת חוזק בטון · קידוח גלעין · קידוח גלילי בטון · דגימת בטון. Never read as if we test; labs own the «בדיקת חוזק» results.
- **`metaTitle`:**
  > קידוח גלעין לבדיקת חוזק בטון — מי קודח ומי בודק
- **`entityLine`:**
  > בבדיקת חוזק של בטון קיים יש שני תפקידים: בטון פלוס קודחת את ליבת הבטון השלמה, בגוש דן והמרכז, ומעבדה בודקת אותה.
- **Lead:**
  > קודחים בכוס יהלום ליבת בטון שלמה מאלמנט קיים, במקום שנקבע לבדיקה — ואת הבדיקה עצמה עושה מעבדה.
- **Answer block — DRAFT** (42 words):
  > **ש: מה כולל קידוח גלעין מבטון לבדיקה?**
  > ת: בקידוח גלעין אנחנו קודחים בכוס יהלום ליבת בטון שלמה מאלמנט קיים, במקום ובקוטר שקבע מי שהזמין את הבדיקה; בדיקת החוזק עצמה אינה בעמוד הזה, והיא נעשית במעבדה. באלמנט נושא את מקום הדגימות ואת מספרן קובע מהנדס הקונסטרוקציה, ומילוי החור שנשאר נקבע מראש.
- **What only this page carries:**
  - The core is the product, not the hole, so it must come out whole (live: «הליבה יוצאת כחתיכה אחת»).
  - Core diameter and length come from the test standard or the lab `[SOURCE: ת״י 26 part 6 scope, at SII]`.
  - Locations away from rebar and stressed zones: the engineer.
  - Marking and handing over the core; filling the hole by the engineer's instruction (open, see Gate).
- **The one decision table:** «מי עושה מה בדגימת גלעין». Columns: שלב · מי קובע או מבצע · מה זה אומר לקידוח. Rows: deciding to test, number and locations, diameter and length, drilling and extraction (us), transport and testing (lab), filling the hole.
- **Rules to read at source before writing:** ת״י 26 part 6 (named in the content calendar), at SII, before citing; the national lab-accreditation authority's gov.il page, if the page says "an accredited lab" `[SOURCE]`.
- **`relatedJobs` / `relatedGuides`:** none hand-picked (the §8.2 sibling grid covers D8) / engineer-approval, wet-vs-dry-drilling, opening-and-stability.
- **Open owner questions:** who tests, carries and fills; a set lab or not; diameters (Q3) `[OWNER]`.

##### קידוח בטון למתקינים — אתם מתקינים, אנחנו קודחים — `/services/core-drilling/for-installers/`

- **Gate:** Q8 (rules card A4 holds until a real policy exists). Q2 is done; the multi-hole discount is open, so several points in one visit are coordination only, never a price benefit.
- **Owned query** (move from §8.3 to §8.2 before drafting): קבלן קידוח בטון. «קבלן» only as a neutral question, never a claim: the H1 avoids it, the `metaTitle` asks it. The pillar holds it today and links here on ship.
- **`metaTitle`:**
  > מחפשים קבלן קידוח בטון? קידוח למתקינים
- **`entityLine`:**
  > מתקינים שעובדים בגוש דן והמרכז שולחים לבטון פלוס את הנקודה, הקוטר והשיפוע, ומקבלים חור נקי ומוכן להשחלה.
- **Lead:**
  > אינסטלטורים, חשמלאים ומתקיני מיזוג מסמנים את המעבר, ואנחנו קודחים אותו בכוס יהלום — חור נקי ובעל דופן חלקה, מוכן להשחלה.
- **Answer block — DRAFT** (55 words):

  > **ש: מה כולל קידוח בטון למתקינים?**
  > ת: כשאתם המתקינים — אינסטלטורים, חשמלאים או מתקיני מיזוג — אנחנו קודחים בכוס יהלום את המעברים שסימנתם, בקוטר ובשיפוע שקבעתם, ומשאירים כל חור נקי ובעל דופן חלקה. השחלה, שרוול, איטום ואיטום אש נשארים אצלכם, ופתחים מלבניים אינם בעמוד הזה. באלמנט נושא, וכשיש ספק, קודחים רק לפי הנחיית מהנדס קונסטרוקציה. מחיר לכל קידוח, ללא מינימום הזמנה — גם לקידוח בודד.

- **What only this page carries:**
  - The hand-off: what the installer marks and sends (point on both sides, diameter with sleeve, slope).
  - Several points in one job: sequenced by facade and room, as on the AC page, with no price angle.
  - Site needs: water near the point; power only in D11's wording («חשמל במקום — לפי מה שהעבודה דורשת, כפי שנסכם מראש») `[OWNER: power]`.
  - Left behind: a clean, smooth hole and the stand's small anchor hole, filled at finish (AC page).
  - Who seals and fire-stops; removal off site is set in the quote.
- **The one decision table:** «מי עושה מה במעבר דרך הבטון». Columns: שלב · המתקין · אנחנו · המזמין. Rows: marking and diameter; permits, consents, engineer; drilling and core; water and slurry; sleeve, sealing, fire-stopping; removal. Not the AC page's table, which answers another question.
- **Rules to read at source before writing:** nothing new; the engineer rule and noise-hours guide as live.
- **`relatedJobs` / `relatedGuides`:** core-drilling/air-conditioner, core-drilling/dryer-vent, core-drilling/range-hood / wet-vs-dry-drilling, engineer-approval, noise-hours.
- **Open owner questions:** Q8; Q2 follow-up; Q6; does he drill on active building sites under site safety rules, as the floor-ceiling pillar says for slabs `[OWNER]`.

#### D. For the owner's re-read

Re-read, each with a new `dateModified`: the pillar's A1–A6 (A6 also enters `FAQPage`); B1 and B2 on each job page (ממ״ד: HFC decides, written instruction before the hole); B3 on the AC and ממ״ד pages. C pages need their own approval. For his decision: the five scanning captions; the pillar FAQ «האם אפשר לקדוח בתקרה?» when C2 ships; the D10 slab question.

### 6.3 ניסור רצפות ותקרות בטון — `/services/floor-ceiling-sawing/`

**Today.** The built page has 880 words, signed by אור שוורץ and updated 25/10/2026. It has:

- one 48-word answer block (the method; the cut piece is supported and lowered, not dropped; a קונסטרוקטור sets the size and the reinforcement first);
- «מה כולל השירות» (5 items) and «מה לא כלול» (5 items);
- a method paragraph: floor saw, wall saw on a rail, wire saw for very thick slabs, and how a rib slab is cut;
- a site-impact paragraph: two floors at once, the neighbour below, water, the weight of the pieces;
- an engineer section, 4 process steps of its own and 4 FAQs;
- links to 2 guides and 3 related pillars.

Measured against the framework, it is missing:

- «בטון פלוס» and the area: neither appears anywhere in the body;
- a pricing model, a link to `/pricing/` and any sentence on what makes the job longer or shorter;
- a buyer's checklist and trust chips;
- a job page, so there is no «עבודות נפוצות» block. Only 2 of the 7 guides link to this page.

No competitor page found in the search covers floor and ceiling together:

- **The ceiling benchmark** (concrete-pro.co.il/ניסור-תקרת-בטון/) gives each purpose its own section: a shaft, an opening to reach the roof, a stair opening.
- **The floor benchmark** (yahalom-d.co.il/services/sawing-concrete-floor/) answers whether approvals are needed before a floor is cut, and what decides the method and the time.

Our page answers neither the permit question nor the purpose-by-purpose question. The blocks in A and the briefs in C close both gaps. Both benchmark pages carry price tables, and nothing from them is reused here.

#### A. Pillar page — new blocks

**A1. Hero lead (the entity sentence)** — new field `services[].heroLead`. It replaces `description` in the page hero only; `description` stays for the cards and the schema.

> פלטת רצפה או תקרה היא תמיד אלמנט נושא, ולכן בטון פלוס פותחת בה פתחים בניסור יהלום, בגוש דן והמרכז, רק לפי תוכנית קונסטרוקטור, ומורידה את החלק המנוסר בשליטה לקומה שמתחת.

Notes: 30 words. Rebuilt to open with the slab, so its build differs from the other pillar leads. It restates the live intro («פלטת בטון היא תמיד אלמנט נושא») and `structural`; the engineer rule and the floor below fail the swap test on any other pillar.

**A2. «בקצרה» card** — new field `serviceDepth["floor-ceiling-sawing"].glance`, shown directly under the answer block.

| שאלה               | תשובה                                                                                                                                                            |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| מה כולל השירות?    | בדיקת סוג הפלטה מול התוכניות, סימון וגידור בשתי הקומות, ניסור יהלום דרך כל העובי, חיתוך לחלקים והורדתם בשליטה לקומה שמתחת; פינוי הבטון מהאתר — לפי הסיכום בהצעה. |
| איך מתמחרים?       | הגישה לשתי הקומות היא חלק מהמחיר: בענף נהוג לתמחר ניסור פלטה לפי מטר חיתוך ועובי הפלטה.                                                                          |
| כמה זמן זה לוקח?   | מספר החלקים שמורידים וחיזוק שהמהנדס דורש לפני החיתוך קובעים את משך העבודה, יחד עם עובי הפלטה, הזיון וגודל הפתח; את הערכת הזמן נותנים עם הצעת המחיר.              |
| מתי צריך מהנדס?    | תמיד: כל פתח ברצפה או בתקרה הוא שינוי באלמנט נושא, וקונסטרוקטור קובע מיקום, מידות, חיזוק וסדר עבודה; בתקרה דרוכה אין חיתוך בלי תוכנית כבלי הדריכה ואישור מהנדס.  |
| איפה אנחנו עובדים? | בגוש דן והמרכז, ב-14 ערים — ובעבודה על פלטה מה שמשנה בין אתר לאתר הוא הגישה לציוד ולשתי הקומות; הרשימה המלאה בעמוד **ניסור בטון במרכז**.                         |

Notes:

- Row 1 ends the lowering clause on the floor below, which only this pillar has. Row 2 leads with the two-floor access (`pricingBasis`), has no closer, and stays in trade wording until he names his sawing unit [OWNER: Q2]. Row 3 opens with the pieces and the strengthening and gives no number [OWNER: Q6].
- Row 4 is about a sawn opening and keeps the post-tensioned clause (§6.2's row 4 no longer carries it); it is a policy, not an offer [OWNER: Q5]. A round core hole in a slab follows the core-drilling rule [OWNER: a single small hole in an ordinary slab — engineer or not?].
- Row 5: the anchor → `/service-areas/`; this is the one pillar that uses «ניסור בטון במרכז». «14» is rendered from `serviceAreas.length`.

**A3. «מה משפיע על המחיר» block** — an H3 after «מה לא כלול».

> מה משפיע על המחיר
>
> - **עובי הפלטה וסוגה** — פלטה יצוקה, תקרת צלעות ותקרה טרומית נחתכות אחרת, ובפלטה עבה מאוד, או בחתך שהדיסק לא מגיע אליו, עוברים ל**ניסור בכבל יהלום**.
> - **החלקים שמורידים** — לכמה חלקים מחלקים את הפתח, אם התמיכה עומדת מלמטה או שהחלקים נתלים מלמעלה, והאם נדרשת הנפה.
> - **שתי קומות במקום אחת** — גידור, הגנה מפני מים וגישה לציוד גם בקומה שמתחת, ותיאום עם מי שנמצא בה.
> - **חיזוק לפני חיתוך הפלטה** — כשהמהנדס דורש להתקין חיזוק לפני החיתוך, או תמיכה זמנית, העבודה מתבצעת בשלבים, והניסור נעשה בשלב שהתוכנית קובעת.
>
> איך נהוג לתמחר ניסור פלטה בענף, ו**מה כלול במחיר ומה מתומחר בנפרד** — בעמוד העלויות.

Notes:

- Anchors: «ניסור בכבל יהלום» → `/services/wire-saw/`; «מה כלול במחיר ומה מתומחר בנפרד» → `/pricing/`, §8.5's anchor for this slot, and the pillar's first `/pricing/` link.
- Driver 4 is the engineer-staging driver, which stays on this pillar only. Every driver restates this page's own intro, method and structural paragraphs.

**A4. «מה לברר לפני שמזמינים» block** — an H2 before the FAQ.

> מה לברר לפני שמזמינים פתח ברצפה או בתקרה
>
> 1. **יש תוכנית חתומה של קונסטרוקטור, ומה היא קובעת לגבי החיזוק סביב הפתח?** — פלטת בטון היא תמיד אלמנט נושא, ולעיתים החיזוק מותקן לפני החיתוך ולא אחריו. אנחנו לא פותחים פתח בפלטה על סמך בקשה בלבד: מסמנים לפי התוכנית ומנסרים בשלב שהיא קובעת. למה פתח בתקרה או ברצפה מחייב תוכנית חיזוק, ומה התוכנית כוללת — במדריך **מתי צריך אישור קונסטרוקטור**.
> 2. **איך החלק המנוסר נתמך, ואיך הוא יוצא?** — החלק שנחתך מהפלטה אסור שייפול, והחלקים כבדים. שאלו אם התמיכה תעמוד מלמטה או שהחלקים ייתלו מלמעלה, לאיזה גודל יחולקו ובאיזו דרך יפונו מהבניין. אנחנו חותכים בשלבים, תומכים או תולים, מורידים בשליטה, ומתכננים את דרך הפינוי לפני שמתחילים.
> 3. **איזו פלטה זו?** — תקרה יצוקה, תקרת צלעות עם בלוקים ותקרה טרומית נחתכות אחרת, ובתקרת צלעות קו החיתוך מתוכנן לפי הצלעות; בתקרה דרוכה עוברים כבלי פלדה במתיחה גבוהה, ופגיעה בכבל דרוך מסוכנת. אנחנו בודקים את סוג הפלטה, העובי והזיון מול התוכניות לפני העבודה; בתקרה דרוכה אין חיתוך בלי תוכנית כבלי הדריכה ואישור מהנדס.
> 4. **מה ייעשה בקומה שמתחת?** — הניסור רטוב והעבודה מתבצעת בשתי קומות בו-זמנית, ולכן גם החלל שמתחת צריך להיות פנוי, מגודר ומוגן ממים. אנחנו מכסים ואוספים את המים בשתי הקומות ומתאמים עם הדייר מלמטה; בבניין מגורים מתאמים גם את שעות העבודה, לפי הכללים שבמדריך **עד איזו שעה מותר לקדוח ולנסר בטון**.
> 5. **מי מגדר את הפתח מהמסירה ועד שהמעקה מותקן?** — מהרגע שהפלטה נחתכת ועד שהמעקה מותקן, יש בקומה העליונה פתח שאפשר ליפול דרכו. קורות החיזוק, המדרגות והמעקה אינם חלק מהניסור, והקבלן מתקין אותם לפי התוכנית. אנחנו מגדרים את אזור העבודה בשתי הקומות בזמן הניסור; את השמירה על הפתח מהמסירה והלאה כדאי לסכם מראש עם הקבלן, ולכתוב בהצעה מי עושה זאת.
>
> ומעבר לשאלות שייחודיות לפלטה: מה לשאול כל קבלן ניסור ומה לבדוק בהצעת המחיר — במדריך איך בוחרים קבלן ניסור בטון.

Notes:

- Each check is native to this pillar: the strengthening, the piece that must not fall, the slab type, the floor below, the opening left open after handover. The removal answer left check 5 (it is §6.2's check); A2 row 1 still states it. #1's link sentence restates the `engineer-approval` table row «קורה, עמוד, תקרה, רצפה — כן — חובה — תוכנית חיזוק» and differs from the other pillars' sentences.
- #3 does not mention scanning [OWNER: Q5]. #5 names no barrier of ours after handover [OWNER: after cutting, does he leave a temporary barrier at the opening, or is that always the contractor's?]; the stair-opening brief uses the same question.
- Anchors: «מתי צריך אישור קונסטרוקטור» → `/guides/engineer-approval/`; «עד איזו שעה מותר לקדוח ולנסר בטון» → `/guides/noise-hours/`. The closing sentence stays plain text until guide 7.2 ships (מתוכנן), then links «איך בוחרים קבלן ניסור בטון».
- The H2 is service-scoped and uses no reserved wording: «פתח בתקרה» has no owner; «פתח למדרגות בתקרה» is avoided.

**A5. Trust line under the hero**

> באלמנט נושא — רק עם מהנדס · הבעלים בשטח · עמידה בלוחות זמנים

Notes: D13's one rule for the five pillars: chips 1–2 on every pillar, chip 3 here is «עמידה בלוחות זמנים». It rests on the live line «באתר בנייה פעיל משתלבים בלוח הזמנים של הקבלן».

**A6. FAQ** — keep the four existing pairs and add two.

> **האם פתח ברצפה או בתקרה טעון היתר בנייה?**
> ככלל כן. פלטת רצפה או תקרה היא חלק משלד הבניין, ולפי סעיף 145(א)(2) לחוק התכנון והבנייה, שינוי שפוגע בשלד אינו ״שינוי פנימי בדירה״ הפטור מהיתר. לכן פתח בפלטה טעון היתר בנייה, אלא אם חל עליו פטור, ועל ההיתר מחליטה הוועדה המקומית לתכנון ולבנייה. בבית משותף נדרשת גם ההסכמה שהתקנון דורש. אנחנו מנסרים לפי התוכנית החתומה והאישורים שהמזמין מביא.

Notes:

- 58 words; the statute and its consequence are now two sentences. The rule carries its condition («ככלל», «אלא אם חל עליו פטור»), as content-standards §6 rule 1 asks and as `exterior-wall-permit` words it. If the exempt-works check finds no exemption, «…ולא מצאנו לו פטור בתקנות» may replace it.
- Why: the floor benchmark asks about approvals, and sela-nisur asks «האם דרוש היתר לניסור רצפת בטון?» with an unsourced answer; our page is silent. It repeats signed wording: the demolition FAQ («…שינוי כזה בשלד טעון גם היתר בנייה»), `wall-removal`'s s.145(א)(2), and `engineer-approval` («ובבית משותף נדרשת גם ההסכמה שהתקנון דורש»).
- A legal sentence needs «מידע כללי ולא ייעוץ משפטי, נכון ל-…» and an official link (content-standards §6). Pillars have no `sources` slot: add `serviceDepth[slug].sources` (rendered by `SourcesList` after the FAQ, as on job pages), or hold this pair.
- [SOURCE: s.145(א)(2) — https://www.nevo.co.il/law_html/law01/044_001.htm ; confirm that the exempt-works regulations (תקנות התכנון והבנייה (עבודות ומבנים הפטורים מהיתר), התשע״ד–2014) exempt no slab opening ; model bylaws s.2 with s.64 — https://www.nevo.co.il/law_html/law00/72897.htm]

> **מה צריך להכין בקומה שמתחת לפני הניסור?**
> גישה לחלל שמתחת לפתח לאורך כל העבודה: לשם מורדים החלקים המנוסרים, שם נאספים המים, ולעיתים שם עומדות התמיכות. מפנים את החלל ומכסים את מה שנשאר בו, ובעלי המקצוע מטעמכם מסיטים מראש צנרת, חשמל ותעלות שצמודים לתקרה מלמטה. את המועד קובעים אחרי שהתוכנית החתומה של הקונסטרוקטור בידינו, ובבית משותף — בתיאום עם הדייר מלמטה.

Notes:

- 52 words. Why: in the sweep, «איך מתכוננים לניסור בטון בדירה» had no contractor answer worth the name, and sela-nisur asks «מה צריך להכין לפני ניסור תקרה או קיר?». Every clause is already on the page (the supports, the water, the lowering, the excluded item «הסטת צנרת, חשמל ותעלות … צמוד אליה מלמטה», the neighbour); scheduling after the plan comes from `engineer-approval`.
- It is scoped to the floor below, so the preparation family stays with guide 7.1; a body link to 7.1 is added when it ships (§8).

**A7. In-copy links to add** — all of them sit inside the new blocks. No existing sentence is edited.

| Anchor (Hebrew)                   | Href                                           | Where                                                    |
| --------------------------------- | ---------------------------------------------- | -------------------------------------------------------- |
| מה כלול במחיר ומה מתומחר בנפרד    | `/pricing/`                                    | A3, the closing sentence                                 |
| ניסור בכבל יהלום                  | `/services/wire-saw/`                          | A3, first driver                                         |
| ניסור בטון במרכז                  | `/service-areas/`                              | A2, row 5                                                |
| מתי צריך אישור קונסטרוקטור        | `/guides/engineer-approval/`                   | A4, check 1                                              |
| עד איזו שעה מותר לקדוח ולנסר בטון | `/guides/noise-hours/`                         | A4, check 4 — the pillar's first link to the noise guide |
| איך בוחרים קבלן ניסור בטון        | guide 7.2 (מתוכנן — plain text until it ships) | A4, the closing sentence                                 |

Notes: when the first brief in C ships, it reaches this page through the «עבודות נפוצות» card (`jobsForService()`), so no in-copy link to an unbuilt page is needed now. The existing FAQ «אפשר לפתוח גרם מדרגות פנימי בדירה קיימת?» is a FAQ question, not a heading, so it can stay next to the new stair page (keyword-map §8, rule 3).

#### B. Job pages under this pillar

None yet. The pillar shows no «עבודות נפוצות» block today; the first page from C gives it one.

#### C. New sub-service pages — briefs

Each brief carries a draft `entityLine`, each built differently; `Job.steps` are drafted when the page is written.

##### פתח למדרגות בתקרה ופתח יציאה לגג — `/services/floor-ceiling-sawing/stair-opening/`

- **Gate:** the S3 row is ⬜; fix the slug in keyword-map §8.2 (today «slug TBD») before drafting. Two owner questions shape sections, not the answer block (the roof-layers marker below and the A4 barrier marker); Q5 (apartment merging) stays out of scope. The rules listed below are read at source, and per the calendar its table must not repeat another page's table.
- **Owned query:** פתח למדרגות בתקרה · פתיחת פתח למדרגות · פתח יציאה לגג · פתח עליה לגג. «פתח בתקרה» alone has mixed intent (gypsum and AC hatches) and is not targeted. «פתח בתקרה לדופלקס» may appear in the body.
- **`metaTitle`:** פתח למדרגות בתקרה ופתח יציאה לגג
- **`entityLine` — DRAFT:**
  > הפתח בתקרה לגרם מדרגות פנימי או ליציאה לגג נפתח בגוש דן והמרכז בידי בטון פלוס, בניסור יהלום ולפי תוכנית חתומה של מהנדס קונסטרוקציה.
- **Lead:**
  > גרם מדרגות בין שתי קומות של אותה יחידת דיור, או יציאה מהקומה העליונה לגג, מתחיל בפתח מנוסר בפלטת הבטון — כאן מה קובע את מידותיו, מי מחליט, ומה קורה בשתי הקומות בזמן העבודה.
- **Answer block — DRAFT** (47 words):
  > ש: איך פותחים פתח למדרגות בתקרת בטון?
  >
  > ת: פתח למדרגות בתקרה או פתח יציאה לגג בתוך יחידת דיור אחת נפתח בניסור יהלום של פלטת הבטון, והחלק המנוסר נתמך ומורד בשליטה; פיר מעלית ובניית המדרגות אינם בעמוד הזה. מיקום הפתח, מידותיו והחיזוק סביבו נקבעים בתוכנית חתומה של מהנדס קונסטרוקציה, ועל ההיתר מחליטה הוועדה המקומית לתכנון ולבנייה.
- **What only this page carries:**
  - The stair sets the opening, not the other way round. The designer sizes the opening from the stair's run and headroom, and the engineer adds the edge beams and steel. We cut those lines; any dimension in the copy comes only from the building regulations, read at source.
  - In a rib slab the opening crosses ribs, so the cut line is planned along them and the reinforcement comes out where the engineer wants it (restated from the pillar's method).
  - A roof exit opens the roof slab: the layers on top are cut through, and restoring them is someone else's job. [OWNER: confirm waterproofing is excluded, and who usually restores the roof layers]
  - In a shared building the roof is often common property, so one apartment's exit needs the consent the bylaws require, plus the permit. Who decides: the assembly or the bylaws, and הוועדה המקומית.
  - From the moment it is cut until the stair and railing are in, the opening is a fall risk. Our part is fencing during the work; who guards it after handover is agreed with the contractor (the A4 barrier question).
  - Scope out: connecting two apartments (apartment merging, 🔶 Q5), elevator shafts (their own page), building the stair or the railing, the hatch product.
- **The one decision table:** «פתח למדרגות בין קומות או פתח יציאה לגג — מה משתנה?» Columns: מה משתנה · פתח למדרגות בין שתי קומות · פתח יציאה לגג. Rows:
  - what is above the opening;
  - who has to agree;
  - where the cut pieces go;
  - what is installed afterwards, and by whom.

  It does not repeat the `engineer-approval` table (by element) or the `/faq/` method table.

- **Rules to read at source:**
  - Planning and Building Law s.145(א)(2) (Nevo 044_001), and the exempt-works regulations 2014 (to confirm that no exemption covers the opening);
  - Land Law s.52 and s.55 (common property and attachment), with model bylaws s.2 + s.64 (Nevo 72897);
  - the stair provisions in the permit regulations (תקנות התכנון והבנייה (בקשה להיתר, תנאיו ואגרות), התש״ל–1970, second schedule) — only to point to them, with no numbers unless quoted;
  - תקנות הבטיחות בעבודה (עבודות בנייה), התשמ״ח–1988 — the provisions on openings in floors.
- **`relatedJobs`:** `demolition/wall-removal`, `wall-sawing/door-opening`, and `demolition/stairs-removal` once it is built (§6.5 C). **`relatedGuides`:** `engineer-approval`, `sawing-vs-demolition`, `noise-hours`.

##### ניסור פיר מעלית בבניין קיים — `/services/floor-ceiling-sawing/elevator-shaft/`

- **Gate:** Q4 adds methods — not blocking. Proposed keyword-map §8.2 gate text, in place of «Q4 (methods)»: «Q4 adds methods — not blocking». Elevator shafts in existing buildings are confirmed (owner, 2026-10-22, business-facts §H), so the page is drafted now with the three methods on record: wire saw, wall saw and core drilling. Q4 can only add a section later. The page ships together with guide 7.7 «הוספת מעלית לבניין קיים» (מתוכנן), and the two link each other. It may not use that guide's wording in a heading. It ships after the stair-opening page, so it has two sideways job links.
- **Owned query:** ניסור פיר מעלית · פתיחת פיר מעלית · פיר מעלית בבניין קיים — already reserved in §8.2.
- **`metaTitle`:** ניסור פיר מעלית בבניין קיים
- **`entityLine` — DRAFT:**
  > פיר מעלית בבניין קיים מתחיל בפתח בכל תקרה, ואותו בטון פלוס מנסרת בגוש דן והמרכז — לפי תוכנית חתומה של מהנדס קונסטרוקציה.
- **Lead:**
  > פיר למעלית שעובר בתוך בניין קיים חוצה את התקרות של כמה קומות — כאן איך מנסרים אותו קומה אחר קומה לפי תוכנית המהנדס, ומה קורה בבניין בזמן העבודה.
- **Answer block — DRAFT** (49 words):
  > ש: איך פותחים פיר מעלית בבניין קיים?
  >
  > ת: פיר מעלית בבניין קיים נפתח בניסור יהלום של פתח בפלטה בכל קומה שהוא חוצה, וכל חלק נתמך ומורד בשליטה; תכנון המעלית, ההיתר, בניית הפיר וההתקנה אינם בעמוד הזה. החיתוך נעשה לפי תוכנית חתומה של מהנדס קונסטרוקציה: מסור קיר על מסילה לפלטות, קידוח ליבה לפינות ולמעברים, וכבל יהלום לאלמנטים עבים.
- **What only this page carries:**
  - A stack of openings, one per slab, lined up floor to floor so the shaft runs plumb. The position and size at each level come from the engineer's plan and the elevator design.
  - The engineer sets the order of the floors and any temporary support; reinforcement around an opening may go in before the cut (the pillar's rule, applied once per floor).
  - The method follows what lies in the shaft's path: a slab with the wall saw on a rail; corners and threading holes with core drilling; a beam or thick element at the shaft edge with the wire saw. No other method is named until Q4.
  - The building stays in use: fencing on every floor being worked, residents passing through, water protection on each floor below, working hours by the noise rules.
  - The heaviest logistics on this pillar — pieces from several floors — so the route out (through the building or by lifting) is planned before the first cut.
  - Scope out: the elevator, the shaft walls, the pit, the permit, and the owners' decision to add an elevator (guide 7.7; Land Law s.59ו is its subject, not this page's).
- **The one decision table:** «מה נמצא בקו הפיר — ואיך חותכים אותו?» Columns: מה נמצא בקו הפיר · השיטה · מה צריך להיות מוכן לפני החיתוך. Rows:
  - a plain slab;
  - a slab with a beam at the edge;
  - a thick element.

  Under the table, the live excluded-list line, unchanged (its «תכנית» is live spelling):

  > ניסור תקרה דרוכה ללא תכנית כבלי דריכה — לא מבוצע

  Notes: a post-tensioned slab gets no row, because a row under «השיטה» would imply post-tensioned work [OWNER: Q5]. The table answers a per-element question in the shaft's path, not the `/faq/` method question.

- **Rules to read at source:**
  - Land Law s.59ו — at most one line here, linking to guide 7.7;
  - Planning and Building Law s.145 and the exempt-works regulations 2014 (check whether any elevator work is exempt);
  - תקנות הבטיחות בעבודה (עבודות בנייה), התשמ״ח–1988 (openings, work at height);
  - the elevator standard is the elevator contractor's domain: name it at most, after checking it at source.
- **`relatedJobs`:** `demolition/wall-removal`, plus the stair-opening page above. **`relatedGuides`:** `engineer-approval`, `noise-hours`, and guide 7.7.
- **Open owner questions:** [OWNER: Q4 — stitch drilling or a hydraulic tool?] [OWNER: which setups he does — a shaft through the slabs inside the building, an outside shaft with openings at each landing, or both] [OWNER: is the pit or any of the shaft structure ever his work?]

##### הזזת נקודת ביוב — a page only if he confirms channel cutting

- **D5.** Until the owner confirms sawn floor channels, «הזזת נקודת ביוב · הזזת אסלה · הזזת מיקום שירותים» is one H2 inside the floor-and-ceiling drilling brief (§6.2 C). A passage through the slab is that page's job, with the same consent of the flat below and the same water protection. The `/services/floor-ceiling-sawing/sewer-point/` brief that stood here is withdrawn.
- **A separate page under this pillar only if he confirms channel cutting**, with the channel as its unique substance; floor-joint sawing is not offered, so the channel needs his yes and a §H row first. [OWNER: when a sewer or toilet point moves, is the cut a sawn channel in the floor, a passage through the slab, or both — with which tool, and who lifts the tiles and screed first?]
- **Evidence for whichever page carries it:** recorded demand is medium (the highest of the three), though much of it may not involve concrete; s.145(א)(2) «צנרת או ציוד אחר המשרתים גם דירות אחרות» (Nevo 044_001); model bylaws s.2 + s.64 for the flat below (Nevo 72897); the plumbing code is the plumber's domain, named only, with no slope figure.

#### D. For the owner's re-read

`/services/floor-ceiling-sawing/` is signed by אור שוורץ (reviewed 2026-10-25), so each item below needs his re-read and a dated row in business-facts §J before it ships:

- **A1** — a new hero sentence that opens with the slab and names «בטון פלוס», the area and the engineer's plan (it replaces the hero line, not `description`).
- **A2** — the five-row «בקצרה» card. The price row is in trade wording («בענף»), the duration row gives no number, and the post-tensioned-slab rule is stated as a policy.
- **A3** — a new H3 «מה משפיע על המחיר» with four drivers and a closing sentence; it adds the first `/pricing/` link and an in-copy `/services/wire-saw/` link.
- **A4** — a new H2 «מה לברר לפני שמזמינים פתח ברצפה או בתקרה» with five checks and a closing sentence, adding links to `engineer-approval` and `noise-hours` (and to guide 7.2 once it ships).
- **A5** — three chips under the hero.
- **A6** — two new FAQ pairs. The permit pair is a legal sentence and waits for a `sources` slot on pillar pages; the floor-below pair can ship alone.
- **A7** — five new links, all inside A2–A4, plus the 7.2 link later. No existing sentence changes.

For his attention only — no change is proposed, and existing copy stays as he signed it:

- The existing FAQ «אפשר לפתוח גרם מדרגות פנימי בדירה קיימת?» says «זו עבודה נפוצה בחיבור שתי דירות», but apartment merging is still open (Q5).
- The intro and the FAQ «מה ההבדל בין תקרה רגילה לתקרה דרוכה?» say «חותכים רק לפי תכנית הכבלים», which reads like an offer of post-tensioned work, also open (Q5). The excluded-list line «ניסור תקרה דרוכה ללא תכנית כבלי דריכה — לא מבוצע» is the policy form of the same idea.
- The signed lines spell «תכנית»; the new blocks use «תוכנית». A one-time spelling pass is his call.

He decides whether any of these lines changes.

**Which brief ships first: the stair-opening / roof-exit page.**

- Its open owner questions shape two sections, not its answer block or its scope.
- Every fact it needs is already on this signed pillar or in a law to be read at source.
- Stairs are the pillar's first-named use: its teaser, first bullet, intro and first FAQ all lead with them. The trade answers it on dedicated pages (the ceiling benchmark has a stair section and a roof-access section).
- It gives the pillar its first «עבודות נפוצות» card.

Next is the elevator-shaft page, shipped together with guide 7.7 «הוספת מעלית לבניין קיים» and linked both ways (search demand for the shaft-cutting phrase itself is recorded as none; the guide carries the demand). The sewer point gets no page here unless he confirms channel cutting (C, above).

Both new pages ship unsigned, with dates only, until he has read each one; then each gets its own `ownerApproved` date and §J row.

### 6.4 ניסור בכבל יהלום (Wire Saw) — `/services/wire-saw/`

**Today.** The page has 771 words and is signed 25/10/2026. It has the 44-word answer block, a three-paragraph intro, an included list (5 items) and a not-included list (4), method, site impact, the engineer box, a 4-step process, 2 images and 3 FAQs. That is the fewest FAQs of the five pillars. Against the framework, it lacks the brand and the area anywhere in `<main>`, any pricing model, a link to `/pricing/`, chips, and a hero CTA (the first CTA is at word 590 of 771). It also has no buyer's checklist and no job page. It is the least-linked pillar: 10 source pages link to it, and none of them is a job or a guide.

None of the three benchmarks has a wire-saw service page. sela-nisur has none. aloni-drilling and concrete-pro each have only an old article. None of the three surfaced for «ניסור בכבל יהלום». The page that did surface, yahalom-d.co.il/services/diamond-wire-sawing/, answers two things ours does not:

- when to choose wire over a disc or over breaking, laid out side by side;
- how the element is kept from falling through the last cut, the lift and the removal.

A2–A4 and A6 close both gaps in our own terms. No comparison table is added here, because `/faq/` already carries the site's method table.

#### A. Pillar page — new blocks

**A1. Hero lead (the entity sentence)** — new field `services[].heroLead`. It replaces `description` in the page hero only; `description` stays for cards and schema.

> בלי מגבלת עומק: בטון פלוס חותכת בכבל יהלום קורות, עמודים, יסודות וגושי בטון שעבים מכדי שדיסק יעבור אותם, בגוש דן והמרכז — הכבל מושחל דרך קידוחי מעבר וחותך בקו אחד מצד לצד.

Notes: 31 words. It opens with the property only this method has, so it no longer shares §6.1's «בטון פלוס מנסרת ב… יהלום» start. Each part restates live copy: the answer «אין לו מגבלת עומק חיתוך», the FAQ «כשהאלמנט עבה מכדי שדיסק יעבור אותו», the intro «הכבל עובר דרך חורים שקודחים מראש… בקו אחד נקי מצד לצד». The adjective claim «הפתרון המקצועי…» leaves the hero and stays in the untouched `description`.

**A2. «בקצרה» card** — new field `serviceDepth["wire-saw"].glance`, rendered directly under the answer block.

| שאלה               | תשובה                                                                                                                                                                                  |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| מה כולל השירות?    | קידוחי מעבר לכבל, התקנת הגלגלות ויחידת ההנעה, ניסור בקירור מים לאורך מסלול מגודר, וחלוקת האלמנט לחלקים להנפה; הנפה במנוף מתואמת מראש, ופינוי הבטון מהאתר — לפי ההצעה.                  |
| איך מתמחרים?       | קידוחי המעבר, הגלגלות וגידור המסלול באים לפני החתך הראשון, ולכן בענף נהוג לתמחר ניסור בכבל לפי פרויקט — שטח החתך, עובי האלמנט וההכנות.                                                 |
| כמה זמן זה לוקח?   | ככל שהאלמנט עבה ומזוין יותר, החיתוך איטי יותר; גם קידוחי המעבר, הקמת הגלגלות ושלבי התמיכה שהמהנדס קבע משפיעים; כמה זמן ייקח החיתוך אפשר לומר רק אחרי שבוחנים את האלמנט ואת מסלול הכבל. |
| מתי צריך מהנדס?    | בעמוד, בקורה, ביסוד, בתקרה או בקיר נושא חותכים רק לפי תוכנית חתומה של מהנדס קונסטרוקציה, שקובע את סדר העבודה ואת התמיכות הזמניות לפני החיתוך.                                          |
| איפה אנחנו עובדים? | בגוש דן והמרכז, ובכל אתר בוחנים מראש איפה תעמוד יחידת ההנעה ואיפה יעבור מסלול הכבל המגודר; הערים מפורטות ב**אזורי השירות**.                                                            |

Notes:

- **Pricing row.** Trade wording only, led by the wire-saw-only driver and with no closer. It mirrors `pricingBasis["wire-saw"]` and `pricingFactors` («מחייב קידוחי מעבר להשחלה וגידור אזור, ולכן מתומחר אחרת»). [OWNER: Q2 — the unit he quotes for sawing; until then no "we" pricing sentence.]
- **Duration row.** The first clause is the live method sentence; the closing clause is worded unlike the other pillars.
- **Area row.** The service-only clause restates the included list («בחינת האלמנט, הגישה ודרך הפינוי») and intro ¶3 («יחידת ההנעה יכולה לעמוד במרחק מהאלמנט»). Anchor «אזורי השירות» → `/service-areas/`; no city count is hard-coded.

**A3. «מה משפיע על המחיר» block** — an H3 after «מה לא כלול — ומי אחראי לזה».

> מה משפיע על המחיר
>
> - זיון צפוף שוחק את חרוזי הכבל: בשטח חתך גדול ובאלמנט עבה ומזוין הכבל מתקדם לאט יותר, וחרוזי היהלום נשחקים יותר.
> - ההכנות לפני החתך הראשון: קידוחי המעבר להשחלת הכבל, הצבת הגלגלות ויחידת ההנעה, וגידור האזור לאורך מסלול הכבל.
> - משקל החלקים: החלקים שנחתכים בכבל כבדים מאוד, וכל חלק נוסף הוא עוד חתך; את גודל החלק קובע המשקל שההנפה מאפשרת.
>
> למה ניסור בכבל מתומחר בענף אחרת מניסור קיר רגיל — ראו את **ששת הגורמים שקובעים את העלות**, ובהם שיטת החיתוך הנדרשת.

Notes:

- The anchor is the one §8.5 gives this pillar (Appendix B, anchors) → `/pricing/`, the page's first link there. The closing sentence is in wire-saw terms and shares no build with §6.1 or §6.3; it restates `pricingFactors` «…ולכן מתומחר אחרת מניסור קיר רגיל», which `/pricing/` shows.
- The drivers restate live copy: `pricingFactors` «זיון צפוף מאט את החיתוך ושוחק את היהלום» and «מחייב קידוחי מעבר להשחלה וגידור אזור»; the included list «חלוקת האלמנט לחלקים במשקל ובגודל…»; site impact «החלקים שנחתכים כבדים מאוד».
- Crane and removal left the list (they are on the live not-included list; removal is in A2 row 1), and route-sized pieces are §6.5's driver.

**A4. «מה לברר לפני שמזמינים» block** — an H2 placed after «איך אנחנו עובדים», before the FAQ.

> מה לברר לפני שמזמינים ניסור בכבל יהלום
>
> 1. **מי קבע את סדר החיתוך ואת התמיכות הזמניות?** — הכבל חותך את האלמנט נקי, אבל מה שמחזיק את המבנה בזמן החיתוך הוא תוכנית המהנדס. אנחנו מנסרים לפי השלבים שבתוכנית, ולא מנתקים אלמנט נושא לפני שהתמיכה במקום.
> 2. **איפה יעברו קידוחי המעבר ומסלול הכבל?** — הכבל מושחל דרך חורים שקודחים לפני החיתוך, ויחידת ההנעה והגלגלות צריכות מקום משלהן: היחידה יכולה לעמוד במרחק מהאלמנט, והכבל מנותב בגלגלות סביב פינות ומכשולים. את המסלול אנחנו מתכננים מראש עם המהנדס והקבלן.
> 3. **מי מניף את החלקים, ובאיזה משקל?** — גוש שנחתך בכבל כבד מאוד, ומשקלו קובע לכמה חלקים מחלקים אותו. את המשקל ואת גודל החלקים אנחנו מתאמים מראש עם קבלן ההנפה.
> 4. **מי יהיה ליד מסלול הכבל בזמן החיתוך?** — הכבל נע לכל אורך המסלול, לא רק בנקודת החיתוך. אנחנו מגדרים את אזור המסלול ומשאירים אותו ללא אנשים במהלך העבודה, ולכן כדאי לתאם מראש את שאר הצוותים באתר.
> 5. **מאיפה יגיעו המים והחשמל?** — המים מקררים את חרוזי היהלום ושוטפים את החתך, ובניסור בכבל הם נדרשים בכמות גדולה; את אספקתם מתאמים מראש, ואת המים אנחנו אוספים במהלך העבודה. חשמל במקום — לפי מה שהעבודה דורשת, כפי שנסכם מראש.
>
> בהצעה לניסור בכבל כדאי לראות את מסלול הכבל, את התמיכה ואת ההנפה כתובים; שאר הבדיקות — במדריך איך בוחרים קבלן ניסור בטון (מתוכנן).

Notes: each "what we do" sentence restates a practice already on this page or the site:

1. The engineer box: «ולא מנתקים אלמנט נושא לפני שהתמיכה במקום». Order and support stay native to this pillar.
2. The included list «תכנון מסלול החיתוך יחד עם המהנדס והקבלן»; intro ¶3 «יחידת ההנעה יכולה לעמוד במרחק מהאלמנט, והכבל מנותב דרך גלגלות סביב פינות ומכשולים». The lines-in-the-cut sentence left: that check is §6.1's.
3. The FAQ «מה קורה עם גוש הבטון שנחתך?» — weight and the lift only; the route out is §6.5's check, which also removes «מתאמים … עם דרך הפינוי».
4. Site impact and the included list: «מגודר וללא אנשים». Worded without the live sentence's speed word.
5. The method, site impact («מים נדרשים בכמות, ונאספים») and the not-included list («אספקת מים וחשמל לאתר — … מתואמים מראש»). Power is conditional [OWNER: power — asked once, §10].

- The closing sentence is D4's: it lands when guide 7.2 ships (מתוכנן) and is plain text, not a link, until then.

**A5. Trust line under the hero**

> באלמנט נושא — רק עם מהנדס · הבעלים בשטח · עמידה בלוחות זמנים

Notes:

- The chip set is D13's (wire-saw chip 3: «עמידה בלוחות זמנים», which is live in `trustStats` and the differentiators).
- «הבעלים בשטח» rests on his bio, quoted exactly: «ומפעיל מסור כבל יהלום כשמדובר באלמנטים עבים ומורכבים במיוחד — פירי מעליות או חומות הדף.»

**A6. FAQ** — keep the three existing pairs. One addition:

> **מה מונע מהאלמנט ליפול כשהכבל מסיים את החתך?**
> התמיכה, לא הכבל. החלקים שנחתכים בכבל כבדים מאוד, ולכן כל חלק נתמך לפני הניתוק המלא והנפתו מתואמת מראש; באלמנט נושא, התמיכות הזמניות של המבנה מותקנות לפי תוכנית המהנדס לפני החיתוך הראשון, ואנחנו לא מנתקים את האלמנט לפני שהן במקום.

Notes: 39 words, 3 → 4 FAQs in the existing `FAQPage`; the benchmark's lift question, about structural supports (floor-ceiling's FAQ is about a slab piece). No second pair: disc versus wire is the live FAQ «מתי עוברים מניסור דיסק לניסור כבל?» (guide 7.4 holds the full comparison), and site preparation is A4.

**A7. In-copy links to add**

On the pillar itself. New sentences sit beside the old copy; no existing sentence is edited.

| Anchor (Hebrew)                               | href                                  | Where                                                                                                                                  |
| --------------------------------------------- | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| ששת הגורמים שקובעים את העלות                  | `/pricing/`                           | closing sentence of A3                                                                                                                 |
| אזורי השירות                                  | `/service-areas/`                     | A2, row 5                                                                                                                              |
| ניסור בטון או הריסה                           | `/guides/sawing-vs-demolition/`       | a new sentence directly after site impact: «למה ניסור יהלום לא מזעזע את מה שנשאר, ומתי שבירה מספיקה — במדריך **ניסור בטון או הריסה**.» |
| איך בוחרים קבלן ניסור בטון                    | guide 7.2 (מתוכנן)                    | the A4 closing sentence; plain text until 7.2 is live                                                                                  |
| הסרת עמודים וקורות (existing words, intro ¶2) | the column-and-beam page (מתוכנן, C1) | plain text until that page is built; then the words become the link                                                                    |

Inbound:

| Anchor (Hebrew)                           | From                                                                               | Where                                                                                                                                                                                                                                                      |
| ----------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| — (data)                                  | `/guides/engineer-approval/` and `/guides/sawing-vs-demolition/`                   | add `"wire-saw"` to both `relatedServices`. The pillar then gets its first «מדריכים בנושא» block (0 today).                                                                                                                                                |
| ניסור כבל לאלמנטים העבים (existing words) | `/services/demolition/`                                                            | intro ¶3 — existing words become the link, no word change (also in §8.6)                                                                                                                                                                                   |
| ניסור בכבל יהלום                          | the elevator-shaft page (מתוכנן, `/services/floor-ceiling-sawing/elevator-shaft/`) | its method section, when built: the wire saw is one of the three methods on record. The basis is the bio sentence quoted in A5, never extended; «חומות הדף» is never interpreted. The pillar links back with «ניסור פיר מעלית» only once that page exists. |

Notes:

- D7: the new guide sentences into this pillar are §8's (SVD-5, EA-4), and so is the pillar's engineer-approval sentence (§8.6 intro 2). This section drafts none of them. The sawing-vs-demolition sentence above stays here in wording (the site's term «ניסור יהלום»), and §8 lists it in §8.6.
- The floor-ceiling `method` row is dropped: §6.3 A3 adds that link in a new block.
- Nothing is linked from `/about/`: the bio stays exactly as published.

#### B. Job pages under this pillar

None yet.

#### C. New sub-service pages — briefs

##### הורדת עמוד תומך וניסור קורת בטון — `/services/wire-saw/column-and-beam/`

**Pillar decision: under wire-saw, not demolition.** Reasons:

1. The rules card (E) lists «temporary supports before a member is released» and «heavy pieces and lifting» as wire-saw substance.
2. This pillar's live copy names the job first («הסרת עמודים וקורות בשיפוץ מבנה או בשינוי מערך הקומה») and already carries the column FAQ («האם אפשר לחתוך עמוד בבניין קיים?»). The `/services/` chooser also sends «חיתוך קורה, עמוד, יסוד…» here.
3. Under demolition, the page would sit next to `wall-removal`. That page's bearing-wall section («…קורה מתחת לתקרה, ולעיתים עמודים בקצותיה») makes the two near-siblings and puts the swap test at risk.
4. It gives the weakest-linked pillar its first job card.

The case for demolition: keyword-universe files these phrases under Demolition, and «הורדת» mirrors «הורדת קיר». If the owner says he cuts most columns with a track-mounted wall saw, the page moves to `/services/demolition/column-beam-removal/`. The content below holds either way.

- **Gate:**
  1. Move the keyword-map §8.3 row to §8.2 with this URL before drafting.
  2. Add a business-facts §H row. The job sits inside the confirmed wire-saw service (his 2026-10-25 review covered the copy above), as the vent holes sat inside core drilling; he confirms it when he reads the page.
  3. The page is engineer-led: every line about what may be removed is the engineer's.
  4. The legal rules below are read at source first.
  5. It ships with dates only until he approves it (§J).
  6. The saw question (open owner questions, first item) is answered before drafting.
- **Owned query** (to reserve): הורדת / הסרת / הזזת עמוד תומך · ניסור עמוד בטון · ניסור קורת בטון. This is distinct from `wall-removal`'s «הורדת קיר תומך».
- **`metaTitle` (bare):** הורדת עמוד תומך וניסור קורת בטון
- **Lead:**

  > חותכים עמוד או קורת בטון בכבל יהלום, בקו אחד דרך כל עובי האלמנט, רק אחרי שהתמיכה שתכנן מהנדס הקונסטרוקציה כבר נושאת את העומס.

  Notes: «עובי האלמנט» replaces «החתך», which elsewhere in this brief means "a cut". If the saw answer includes a wall saw, the lead becomes «חותכים עמוד או קורת בטון בניסור יהלום — בכבל, ובחתך שמאפשר זאת גם במסור קיר — רק אחרי שהתמיכה שתכנן מהנדס הקונסטרוקציה כבר נושאת את העומס.», and the answer's first sentence takes «בניסור יהלום — בכבל, ובחתך שמאפשר זאת גם במסור קיר».

- **`entityLine` — DRAFT** (22 words):

  > כשמהנדס קונסטרוקציה קבע שאפשר להסיר עמוד תומך או קורת בטון, בטון פלוס חותכת את האלמנט בכבל יהלום — בבניינים קיימים בגוש דן והמרכז.

  Notes: built as a condition clause, unlike every other entity line and the pillar lead. Steps are drafted when the page is written.

- **Answer block — DRAFT** (51 words):

  > ש: אפשר להוריד עמוד תומך או קורת בטון בבניין קיים?
  > ת: בהורדת עמוד תומך או קורת בטון אנחנו חותכים את האלמנט בכבל יהלום ומוציאים אותו בחלקים, רק אחרי שהתמיכה שתכנן מהנדס קונסטרוקציה כבר נושאת את העומס; קיר שלם ופתח בתקרה אינם בעמוד הזה. המהנדס קובע אם מותר להסיר, מה יחליף את האלמנט ובאיזה סדר עובדים, ועל ההיתר מחליטה הוועדה המקומית לתכנון ולבנייה.

  Notes: the engineer and committee wording matches the live demolition FAQ «…טעון גם היתר בנייה, שעליו מחליטה הוועדה המקומית לתכנון ולבנייה». [SOURCE: s.145, below]

- **What only this page carries:**
  - **The load at one point.** A column carries what is above it at a single point. The page explains the order for a column: the support goes in first, then the cut, then the replacement the plan specifies, and only then does the support come out. This is not `wall-removal`'s wall-to-beam swap restated.
  - **The two cuts.** A column is cut under the beam or slab and at floor level; a beam at both ends while it is propped. What stays at the cut faces (rebar ends, any stub) is the engineer's call.
  - **How the wire reaches the section.** It goes around a free-standing column, or through pilot holes where the member is embedded in a wall or slab (the pillar's method).
  - **Piece size and the way out.** The way out of an apartment is the stairs or the lift (as on door-opening), or a crane arranged by the contractor (the pillar's not-included list). That route, not the cut, often sets the number of cuts.
  - **Who the column serves.** In a shared building the flats above rest on it. That brings in the affected owner's consent and the permit, worded as `engineer-approval` already words them.
  - **«הזזת עמוד».** What people call moving a column is removing it, with a new support designed elsewhere. That is always the engineer's design; the page covers only the cutter's part.
- **The one decision table:** «עמוד או קורה — מה משתנה בהסרה?». Columns: «מה נבדק» · «עמוד» · «קורה». Rows: what it carries · where the cuts are · what holds it during the cut · how the pieces come out · what the engineer's plan must state. The engineering cells read «לפי התוכנית». The table differs from `engineer-approval`'s table, which asks only whether an engineer is needed for each element.
- **Rules to read at source before writing:**
  - חוק התכנון והבנייה, התשכ״ה–1965, s.145: a change to the structure is not a «שינוי פנימי». (Nevo)
  - תקנות התכנון והבנייה (עבודות ומבנים הפטורים מהיתר), התשע״ד–2014: confirm that no exemption covers removing a column or beam. (Nevo)
  - חוק המקרקעין, התשכ״ט–1969, and התקנון המצוי s.2: the consent rules, as on `engineer-approval`.
  - תקנות הבטיחות בעבודה (עבודות בנייה), התשמ״ח–1988: the demolition provisions. [SOURCE: open on Nevo before any line about site safety]
- **`relatedJobs` / `relatedGuides`:**
  - `relatedJobs`: `demolition/wall-removal`, the only eligible job (no sibling exists under wire-saw). One sideways link meets D8's rule.
  - `relatedGuides`: `engineer-approval`, `opening-and-stability`, `sawing-vs-demolition`.
- **Open owner questions:**
  - [OWNER: which saw for a column or beam — wire, wall saw, or by thickness]
  - [OWNER: occupied residential buildings, or mainly sites and infrastructure? The pillar's audience line names «קבלני תשתיות, חברות בנייה ופרויקטים הנדסיים».]
  - [OWNER: how he sequences the top and bottom cuts]
  - [OWNER: confirm the wire reaches an embedded member through pilot holes, as on the pillar]
  - [OWNER: do pieces ever leave through a window opening?]

##### ניסור וחיתוך יסודות בטון — `/services/wire-saw/foundations/`

- **Gate: parked, build after C1.** It is allowed because the live copy names the work: «חיתוך יסודות וראשי כלונסאות» (intro), «יסודות» (answer block, description, FAQ, the `/services/` chooser). What blocks it:
  1. **No measured demand.** keyword-universe has no foundation phrase, so a query probe and a §8.3 row come first.
  2. **No §H row.** The owner names which foundation work he does.
  3. **Piling is on the Avoid list** («קידוח כלונסאות» — not offered). Pile heads therefore stay out of the H1 and the owned query until he confirms pile-head trimming.
  4. **The elevator pit** belongs to the planned elevator-shaft page (מתוכנן).
- **Owned query** (provisional, pending the probe): ניסור יסוד בטון · חיתוך יסודות בטון
- **`metaTitle` (bare):** ניסור וחיתוך יסודות בטון
- **Lead:**
  > חותכים יסוד בטון מזוין בכבל יהלום, גם במרתף או בחלל צר, בקו שמהנדס הקונסטרוקציה קבע.
- **`entityLine` — DRAFT** (19 words):

  > את יסודות הבטון של מבנה קיים, גם במרתף או בחלל צר, בטון פלוס חותכת בכבל יהלום בגוש דן והמרכז.

  Notes: a fronted object with no pronoun after the verb — a build no other entity line uses. «מרתף, חלל צר» restates intro ¶3. Steps are drafted when the page is written.

- **Answer block — DRAFT** (55 words):

  > ש: איך חותכים יסוד בטון בלי לזעזע את המבנה?
  > ת: בחיתוך יסוד בטון מזוין של מבנה קיים אנחנו מנסרים בכבל יהלום, שמושחל סביב היסוד דרך קידוחי מעבר וחותך בטון וזיון בקו אחד בלי הלימות; פיר מעלית ופתח ברצפה אינם בעמוד הזה. יסוד נושא את מה שמעליו, ולכן חותכים בו רק לפי תוכנית חתומה של מהנדס קונסטרוקציה, שקובע את קו החיתוך, את התמיכות ואת סדר העבודה.

  Notes: «בלי הלימות» restates `/about/` («…בלי הלימות ובלי רעידות»).

- **What only this page carries:**
  - **Access below grade.** The drive unit stands at a distance and the wire runs around pulleys (live: «מרתפים, חללים צרים»).
  - **The cut direction.** Horizontal or at a set level (live: «חתכים אופקיים, אנכיים ואלכסוניים»).
  - **Water and slurry gather at the lowest point**, and someone pumps them out (owner question below).
  - **Lifting blocks out of a basement or pit.** The crane is the contractor's (live, not-included list).
  - **What stays connected.** The rebar left for a new connection is the engineer's call.
- **The one decision table:** «היסוד נשאר או יוצא?». Columns: «מה נקבע» · «חיתוך חלקי — היסוד נשאר ונושא» · «הסרה מלאה». Rows: who decides · what holds the building meanwhile · what the cut must keep · how the pieces come out. Every engineering cell reads «לפי התוכנית».
- **Rules to read at source before writing:**
  - s.145 (permit), as in C1.
  - תקנות הבטיחות בעבודה (עבודות בנייה), התשמ״ח–1988, the excavation provisions. [SOURCE: open on Nevo]
- **`relatedJobs` / `relatedGuides`:**
  - `relatedJobs`: `wire-saw/column-and-beam`, which exists on this page's ship day because the page is built after C1. One sideways link meets D8's rule.
  - `relatedGuides`: `engineer-approval`, `sawing-vs-demolition`.
- **Open owner questions:**
  - [OWNER: the scope — part of a strip or raft foundation for an extension, pile-head trimming (yes or no), or old foundations on a cleared site]
  - [OWNER: water in a pit or basement — pumped by us or by the contractor]

#### D. For the owner's re-read

The pillar is signed by אור שוורץ.

New or changed words on the signed pillar `/services/wire-saw/`:

- A1 hero lead: a new sentence that replaces `description` in the hero only.
- A2 «בקצרה» card: five new one-sentence answers. The pricing row is in trade wording; the duration row has no number.
- A3 «מה משפיע על המחיר»: a new H3, three drivers, and a closing sentence linking `/pricing/`.
- A4 «מה לברר לפני שמזמינים ניסור בכבל יהלום»: a new H2 and five checks, plus one closing sentence once guide 7.2 ships.
- A5 chips: three fixed strings.
- A6 one new FAQ pair: «מה מונע מהאלמנט ליפול כשהכבל מסיים את החתך?».
- A7 one new sentence: the sawing-vs-demolition link after site impact.

The new sentences on `/guides/engineer-approval/` and `/guides/sawing-vs-demolition/`, and the pillar's engineer-approval sentence, are on §8's re-read list.

Links only, no new words (listed for completeness):

- `wire-saw` added to `relatedServices` on both guides.
- The existing words turned into a link on `/services/demolition/`.

His call:

- The included list on this page reads «…במשקל ובגודל שהונפו או הפינוי מסוגלים להתמודד איתם». It probably means «שההנפה או הפינוי». Fixing it is a word change on a signed page, so it needs his OK. It is not rewritten in this proposal.

New pages:

- C1 and C2 ship with dates only until he reads each one: a §J row, then `ownerApproved`.

### 6.5 פירוק והריסת אלמנטי בטון — `/services/demolition/`

**Today.** The pillar (929 words in the body, signed 25/10/2026) has its 44-word answer block, which defines controlled demolition but gives no pricing model and nothing on duration. It also has 5 included and 5 not-included items, with removal first («נקבע בהצעת המחיר»), plus the method, site impact, the engineer box, its own 4 steps, 4 FAQs, one job card (wall-removal), 3 guides and 3 related links. Against the framework it lacks: the brand and the area anywhere in the body; any CTA before word 671; a pricing-model sentence (there is only a link to `/pricing/`); a «what to send us» list (all 7 job pages have one, no pillar does); and any buyer's check. The job page `wall-removal` (1,899 words, signed) is already deep: a decision table, sourced rules, included / not included, a what-to-send list, price factors, 5 FAQs and sources. It has no numbered steps, no brand, and the area only once, in a sentence about municipal noise by-laws. Its answer block still leaves block walls out. **What the two benchmarks answer that we do not:** the concrete4u page has a section on what to send to get a demolition quote and one on working inside an occupied home. The concrete-pro page explains how to compare demolition quotes on the same scope, and removal of the debris is the line where quotes differ. Both answer with price tables and with a «removal included» promise. We copy neither. We answer the same two needs with drivers, a scope check and a send-us list (A3, A4, A6).

#### A. Pillar page — new blocks

**A1. Hero lead (the entity sentence)** — new field `services[].heroLead`. It replaces `description` in the page hero only (`description` stays for cards and schema).

> קודם מפרידים את האלמנט מהמבנה בחתכי יהלום, ורק אז מחלקים אותו לחלקים ומוציאים אותם — כך בטון פלוס מפרקת מדרגות, קירות, מרפסות וקורות בטון בגוש דן והמרכז.

Notes: 26 words. Rebuilt to open with the method, so it no longer shares the «בטון פלוס + verb … בגוש דן והמרכז —» build of the other leads; object fix is kept. Elements and order are the live answer block, intro and method. Quiet hydraulic demolition stays out of every block in this section `[OWNER: Q4]`.

**A2. «בקצרה» card** — new field `serviceDepth["demolition"].glance`, rendered directly under the answer block.

| שאלה               | תשובה                                                                                                                                                     |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| מה כולל השירות?    | הערכת האלמנט וסדר הפירוק עם המהנדס, הגנה על מה שנשאר, הפרדה בחתכי יהלום לחלקים בגודל שאפשר לפנות, ופירוק האלמנט; פינוי הבטון מהאתר נקבע בהצעת המחיר.      |
| איך מתמחרים?       | בהריסה מבוקרת יוצא האלמנט כולו, לא רק פתח בתוכו: בענף נהוג לתמחר אותה לפי היקף הפירוק, הפינוי וההנפה.                                                     |
| כמה זמן זה לוקח?   | מספר קווי ההפרדה, העובי והזיון, סדר הפירוק סביב התמיכה הזמנית ודרך הפינוי קובעים את משך העבודה; ההערכה שלו היא חלק מהצעת המחיר לפירוק.                    |
| מתי צריך מהנדס?    | באלמנט נושא — קיר תומך, קורה, עמוד, תקרה, ולעיתים מרפסת או גרם מדרגות — רק לפי תוכנית חתומה של מהנדס; בכל ספק, ובמחיצת בטון, מהנדס מאשר בכתב לפני הפירוק. |
| איפה אנחנו עובדים? | בגוש דן והמרכז — בדירות ובבתים בשיפוץ, במבני מסחר ובאתרי תשתית. הערים עצמן מפורטות בעמוד **אזורי השירות**.                                                |

Notes:

- Row 1 uses the «נקבע בהצעת המחיר» removal form and the live «לחלקים בגודל שניתן לפנות».
- Row 2 leads with the removal volume, in trade wording only (`pricingBasis.demolition`), and has no closer, so it shares none with §6.1.
- Row 3 opens with the separation lines and words the allowed time clause its own way `[OWNER: confirm the estimate-with-the-quote line matches his practice]`.
- Row 4 restates the live `structural` box and the permit FAQ.
- Row 5 → `/service-areas/`, anchor «אזורי השירות»: the anchor table (Appendix B) gives «ניסור בטון במרכז» to one pillar (§6.3). The area now appears once in the row. Row types come from the live intro.

**A3. «מה משפיע על המחיר» block** — a short H3 after «מה לא כלול — ומי אחראי לזה».

> מה משפיע על המחיר
>
> - כמה קווי הפרדה צריך לנסר לפני שהאלמנט משתחרר — מהקיר, מהפודסט, מהתקרה או מהרצפה — ובאיזה עובי וזיון.
> - סדר הפירוק סביב התמיכה: באלמנט נושא המהנדס קובע איפה עומדת התמיכה הזמנית ואיזה חלק יוצא קודם, והחיתוך מתקדם לפי הסדר הזה.
> - גודל החלקים: הדרך החוצה — מדרגות, מעלית או הנפה — קובעת כמה גדול כל חלק, ודרך צרה פירושה יותר חתכים.
> - היקף הפינוי וההנפה: בפירוק יוצא האלמנט כולו, ולא רק הבטון שבשטח פתח, ופינוי הבטון מהאתר והנפה במנוף, כשנדרשים, נקבעים בהצעת המחיר ומתומחרים בנפרד.
>
> מה לשלוח כדי שההצעה לפירוק תהיה מדויקת — בעמוד העלויות, תחת **איך מקבלים הצעה מדויקת בשיחה אחת**.

Notes: bold anchor → `/pricing/`; §8.5 sets no anchor for demolition (it already links `/pricing/`), so this second link keeps its own. Driver 2 is relabelled without «בשלבים», leaving the engineer-staging driver to §6.3. Route-sized pieces (3) and removal and lifting (4) stay here; §6.4 drops its copies. The closing sentence avoids repeating A2's quote line. Removal and lifting priced separately matches `/pricing/` («מתומחר בנפרד»).

**A4. «מה לברר לפני שמזמינים» block** — an H2 near the end of the body, before the FAQ.

> מה לברר לפני שמזמינים פירוק של אלמנט בטון
>
> 1. **מה נשען על האלמנט, ומה יחליף אותו?** — מדרגות ומרפסות נושאות לפעמים יותר ממה שנראה, ואלמנט נושא שיוצא בלי תוכנית מסכן את מה שנשאר עומד. אנחנו מפרקים אלמנט נושא רק לפי תוכנית חתומה של מהנדס קונסטרוקציה, שקובעת את התמיכה הזמנית, את סדר הפירוק ואת החיזוק, ובספק — האלמנט נחשב נושא. באילו אלמנטים הפירוק מחכה לחתימת מהנדס — במדריך **מתי צריך אישור קונסטרוקטור**.
> 2. **איך האלמנט יופרד ממה שנשאר עומד?** — שבירה של אלמנט שעדיין מחובר מעבירה רעידות וסדקים לקיר, לפודסט או לתקרה שנשארים. אנחנו מפרידים קודם את האלמנט מכל מה שנשאר בחתכי ניסור, עם **קידוח בטון ביהלום** בפינות ובנקודות ההפרדה, ופטישון, אם בכלל, נוגע רק בחלקים שכבר הופרדו.
> 3. **באיזה גודל החלקים יצאו, ובאיזו דרך?** — גושי בטון כבדים, והדרך החוצה — מדרגות, מעלית או הנפה מחלון — קובעת את גודל החלקים ואת מספר החתכים. אנחנו מתכננים את החלוקה לפי הדרך הזאת לפני החתך הראשון, ואת שעות הפינוי ואת ההגנה על חדר המדרגות והמעלית מתאמים עם ועד הבית; דוגמה מלאה בעמוד **הורדת קיר בטון בדירה**.
> 4. **מה כתוב בהצעה על פינוי הבטון ועל הנפה?** — בפירוק יוצא האלמנט כולו, ולא רק הבטון שבשטח פתח, כך שכמות הבטון לפינוי גדולה — ופינוי הבטון מהאתר אינו כלול בכל עבודה, ולכן כדאי לראות בכתב אם הוא בהצעה. כשצריך פינוי של הבטון מהאתר, אנחנו מסכמים אותו מראש והוא מופיע בהצעת המחיר; הנפה במנוף מתומחרת בנפרד ומתואמת מראש.
> 5. **מתי יהיה השלב הרועש, ומי מיידע את השכנים?** — בהריסה מבוקרת הרעש והאבק העיקריים מגיעים בשלב הפינוי של חלקים שכבר הופרדו, וחתכים בקו התקרה והרצפה נשמעים גם בדירות שמעל ומתחת. את שלב הפינוי מתכננים כך שיהיה קצר ומגודר, ומיידעים מראש את ועד הבית; השעות עצמן — במדריך **עד איזו שעה מותר לקדוח ולנסר בטון**.
>
> הצעה שלא מפרטת את סדר הפירוק, את התמיכה ואת דרך הפינוי אינה הצעה מלאה; עוד על כך במדריך איך בוחרים קבלן ניסור בטון.

Notes: anchors → 1 `/guides/engineer-approval/` · 2 `/services/core-drilling/` («קידוח בטון ביהלום») · 3 `/services/demolition/wall-removal/` · 4 none · 5 `/guides/noise-hours/`.

- The H2 is service-scoped. The closing sentence names 7.2 in plain text (מתוכנן) and becomes a link with that anchor when 7.2 ships.
- check 1 is the new «מה נשען על האלמנט, ומה יחליף אותו?», with its own engineer-approval link sentence; check 2 replaces the order-and-support check (now §6.4's) with the cut that frees the element from what stays; check 3 (route-sized pieces) stays here; check 5's "we" clause no longer shares §6.2's «עובדים בשעות המותרות».
- Sources: the `structural` box and the permit FAQ (1); the intro «מעבירה אנרגיה לכל המבנה» and the method «עם קידוח ליבות בפינות ובנקודות ההפרדה», «הפטישון, אם בכלל…» (2); the sawing-vs-demolition FAQ «החלוקה היא חלק מהתכנון» and the wall-removal debris route (3); the `/faq/` removal answer and the `/pricing/` extras (4); the pillar noise FAQ and the wall-removal noise paragraph (5).
- Check 3 leaves out «רכוש משותף»: the pillar renders no sources list (content-standards §6); the legal version stays on the job page.
- Check 4 does not say where the debris goes; if it ever should, `[SOURCE: the gov.il construction-waste page and חוק שמירת הניקיון on Nevo, opened before writing]`.
- Check 5 is not a paraphrase of the frozen noise sentence; it rests on the pillar's own «שלב הפינוי» fact.

**A5. Trust line under the hero** — three chips.

> באלמנט נושא — רק עם מהנדס · הבעלים בשטח · חיתוך נקי ושקט

Notes: the D13 rule (chips 1–2 on every pillar; chip 3 «חיתוך נקי ושקט» on wall-sawing and demolition). The chip is about the cut, and check 5 puts the noise in the removal stage, so the two agree.

**A6. FAQ** — keep the four existing questions. One new pair:

> **ש:** מה לשלוח כדי לקבל הצעה לפירוק אלמנט בטון?
> **ת:** תמונות של האלמנט מכמה צדדים ושל מה שהוא מחובר אליו — קיר, פודסט או תקרה; מידות ועובי משוערים; מה עובר בו — חשמל, מים או גז; תוכנית או הנחיית מהנדס, אם כבר יש; וקומה, מעלית ודרך הפינוי עד הרחוב. עם אלה נגיד מה צריך לברר לפני שקובעים יום עבודה.

Notes: 47 words. It joins the page's existing `FAQPage`. Evidence: the concrete4u benchmark has this as a section; the sweep found no good contractor answer to its preparation question (the sweep's preparation question); every job page has this list while no pillar does. It stays scoped to a demolition quote; the preparation family belongs to 7.1. **Second pair: no addition** — the method is answered under «ציוד ושיטת העבודה», the occupied home by «כמה רעש ואבק…».

**A7. In-copy links to add**

| Anchor (Hebrew)                   | href                                 | Where on the page                                                                                                                         |
| --------------------------------- | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| אזורי השירות                      | `/service-areas/`                    | A2, row 5 — the pillar links no area page today                                                                                           |
| איך מקבלים הצעה מדויקת בשיחה אחת  | `/pricing/`                          | A3 closing sentence — today `/pricing/` is only in the «קשור לנושא» list                                                                  |
| מתי צריך אישור קונסטרוקטור        | `/guides/engineer-approval/`         | A4, check 1 — today only in «מדריכים בנושא»                                                                                               |
| קידוח בטון ביהלום                 | `/services/core-drilling/`           | A4, check 2 — the method uses coring, but the pillar links no core-drilling page today                                                    |
| הורדת קיר בטון בדירה              | `/services/demolition/wall-removal/` | A4, check 3 — today only the job card                                                                                                     |
| עד איזו שעה מותר לקדוח ולנסר בטון | `/guides/noise-hours/`               | A4, check 5                                                                                                                               |
| פירוק קירות בטון בשיפוץ דירה      | `/services/demolition/wall-removal/` | existing intro, paragraph 2 — the same link as §8.6 «intro 2», with its anchor; no word changes, needs the §8.6 «parts» model for `intro` |

Notes: plain text until the target exists — «איך בוחרים קבלן ניסור בטון» (A4 closing, 7.2); «פירוק גרם מדרגות פנימי או חיצוני» (the stairs page, C); «הסרת קורות ועמודים בשינוי תכנוני» (the column / beam page under wire-saw). §8.6's intro-1 and intro-3 links on this pillar are not repeated here.

#### B. Job pages under this pillar

**B1. Entity line** — new optional field `Job.entityLine`.

| Job page                             | Entity line                                                                                                            |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| `/services/demolition/wall-removal/` | בטון פלוס מורידה קירות בטון בדירות בגוש דן והמרכז — מחיצה אחרי אישור מהנדס בכתב, וקיר תומך רק לפי תוכנית חתומה ובהיתר. |

Notes: 21 words, built as subject and condition, unlike the method-first pillar lead. It matches the answer block: a concrete partition only after an engineer's written approval, a bearing wall only by a signed plan and a permit from the local committee.

**B2. «שלב אחר שלב»** — new field `Job.steps`, rendered after the method section (after «שבירת קיר בטון או ניסור — מה השכנים ירגישו?»), so the decision table is above it.

> סדר העבודה בהורדת קיר: מהמהנדס ועד השלמת הרצפה
>
> 1. מחליטים כמה מהקיר יורד — כולו, או חלק שמשאיר בסיס למשטח בר או קטע קיר בקצה — ומהנדס קונסטרוקציה קובע בכתב אם הקיר נושא; בקיר תומך — גם תוכנית חתומה לקורה, ולתמיכה זמנית אם נדרשת.
> 2. היתר והסכמות לפי הטבלה: בקיר תומך ובקיר הקשחה — היתר מהוועדה המקומית; בפגיעה ברכוש המשותף — גם הסכמת האסיפה הכללית.
> 3. ארונות שצמודים לקיר מפורקים, וחשמל, מים, ניקוז וגז שבו מנותקים ומוסטים בידי בעלי המקצוע.
> 4. כשהמהנדס קבע תמיכה זמנית, היא מותקנת לפני החיתוך הראשון, ויום הניסור נקבע אחריה.
> 5. מסמנים את קווי החיתוך — בקיר תומך לפי התוכנית — מגנים על הריצוף, ומיידעים את ועד הבית והשכנים.
> 6. מנסרים את הקיר מהתקרה, מהרצפה ומהקירות, ומחלקים אותו לחלקים בגודל שמתאים לדרך הפינוי, שמורדים לרצפה מוגנת, ומשם יוצאים בדרך הפינוי שסוכמה בהצעה.
> 7. בקיר תומך מתקינים את הקורה או את העמודים, ורק אז מסירים את התמיכה; קבלן השיפוץ משלים רצפה, טיח וגמר.

Notes:

- Step 1 leads with this job's own decision, how much of the wall comes down (the live partial-removal paragraph and FAQ), and step 6 ends with a different removal wording, so the list no longer shares the door list's skeleton.
- Every step is from the page itself: the engineer and support paragraphs, the table, the kitchen list, the support order, the noise paragraph, the included list and «מה נשאר ברצפה ובתקרה». No new fact, no duration.
- Step 2 is a legal line. Its conditions are in the table caption directly above, and the page has its sources and the «מידע כללי ולא ייעוץ משפטי» line, so the steps render below the table. «הסכמת» makes the assembly a consent, not part of the permit decision (as on §6.1).

**B3. FAQ addition** — the page has 5 FAQs, so one pair is allowed.

> **ש:** אפשר להישאר בדירה כשמורידים קיר בטון?
> **ת:** כן, אבל החדרים משני צידי הקיר מתפנים: ריהוט יוצא או מכוסה, החשמל באזור החיתוך מנותק, ובקיר שהמטבח נשען עליו גם הארונות והמשטח יורדים מראש. הניסור נשמע בדירה ובקומות הסמוכות, ואת השכן מלמטה מיידעים מראש בגלל המים לאורך קו הרצפה.

Notes: 39 words; joins the page's `FAQPage`. Evidence: the sweep's preparation question («איך מתכוננים לניסור בטון בדירה») has no good contractor answer. Every fact is live: the wall-sawing site-impact line, the `/faq/` answer «צריך לפנות את הדירה…», and this page's kitchen and water FAQs. No «back to normal the same day» line (a duration). 7.1 owns the preparation family: this pair stays scoped to staying home during a wall removal and gains a body link to 7.1 when it ships.

**B4. Draft block-wall section for `wall-removal`** (block walls confirmed, Q5) — an H2 placed after «שבירת קיר בין המטבח לסלון — מה צריך לבדוק?».

> הורדת קיר בדירה כשהקיר בנוי מבלוקים — מה משתנה?
>
> לא כל קיר בדירה יצוק. בקיר בלוקים הכלל הוא זה: מחיצה שברור שאינה נושאת אפשר לפרק בלי מהנדס; כשיש ספק אם היא נושאת, מהנדס קונסטרוקציה מכריע בכתב לפני החיתוך; וקיר בלוקים נושא או מקשיח יורד רק לפי תוכנית חתומה, כמו קיר בטון. כשצריך קו ישר בתקרה, ברצפה ובקירות שנשארים, מנסרים קודם את קווי המפגש איתם, ורק אז מפרקים את הקיר. בקיר בלוקים דק, כשאין דרישת גימור, פטישון קטן יכול להספיק לפירוק עצמו, אבל ההלימות שלו נשמעות בכל הבניין. פינוי הפסולת מהאתר — לפי הסיכום בהצעת המחיר. איך מזהים שהקיר בנוי מבלוקים — במדריך איך יודעים אם הקיר בטון או בלוקים; ולמה בלוקים מתנהגים אחרת בשבירה — במדריך **ניסור בטון או הריסה**.

Notes:

- **Scope.** 108 words. Only this page's own points remain: the junction cuts with the ceiling, the floor and the walls that stay, and when a small hammer is enough. The shared material facts (a block wall can also bear, blocks crumble under a hammer, lines run in blocks too) live in 7.9. The 7.9 pointer is plain text (מתוכנן) until it is live. The second pointer links `/guides/sawing-vs-demolition/` with its title's query «ניסור בטון או הריסה».
- **Wording.** The heading supports this page's own query («הורדת קיר»). The keyword-map §8.3 row splits in two. «פתיחת דלת / חלון בקיר בלוקים · פתח בקיר בלוקים» stays reserved for `/services/wall-sawing/block-wall-opening/` (מתוכנן). «שבירת / הריסת / פירוק קיר בלוקים» moves to this page once the owner approves B4 and B5 together. B4 links the opening page only once it exists.
- **Engineer rule.** This is the live split. A concrete partition is cut only after an engineer's written confirmation. A block partition that is clearly not bearing needs no engineer. In doubt, an engineer decides in writing. A bearing or stiffening wall is cut only by a signed plan. `[OWNER: does a block partition ever need an engineer's written note before you cut it?]` This is the one merged question, shared with §6.1. If he picks the stricter rule, the engineer-approval table row changes with it.
- **Sources.** The engineer rule comes from engineer-approval's row «מחיצת בלוקים או גבס שאינה נושאת — לא» and the wall-sawing FAQ «כשיש ספק, מהנדס מכריע». The frozen sentence stays untouched on its own page. The hammer and the noise come from the sawing-vs-demolition FAQ «בקיר בלוקים דק לפעמים מסתפקים בפטישון קטן אם אין דרישת גימור» and that guide's «הלימות … נשמעות בכל הבניין». The junction cuts come from this page's «מנתקים אותו מהתקרה, מהרצפה ומהקירות הצמודים».
- **Junction lines.** `[OWNER: on a block wall, when a straight line is needed, do you saw the junction lines with ceiling, floor and the walls that stay before dismantling, as drafted?]`
- **Left out on purpose.** Home Front Command's 2019 letter (quoted on `/guides/mamad-drilling/`) names removing an internal block wall as something that can affect the ממ״ד door's protection. This S1 page already has its one neutral ממ״ד sentence, so the point stays off `[OWNER: lift the S1 rule for this point?]`.
- **Captions.** Both demolition pages have captions that begin «בחיתוך בלוקים», which read as block walls beside an answer block that excludes them. B4 and B5 together end the conflict; any earlier caption change goes through the page-images pipeline and the owner.

**B5. Separate proposal — outside this plan's rule that every existing answer block stays untouched (Appendix A §G).** This is not part of B4's wording. keyword-map §8.3 expects the change once a block-wall section exists: «Until a section is written, the wall-removal answer block keeps saying block walls are not on that page.»

- **The change.** In the wall-removal answer block, the clause «קיר בלוקים ופתח מעבר בלבד אינם בעמוד הזה» loses only its first two words and becomes «פתח מעבר בלבד אינו בעמוד הזה». The block drops from 59 to 57 words, still inside 40–60. It is a deletion, not new copy. The file's doc comment, content-calendar §S1 and the keyword-map §8.3 note change with it, and so does the §8.3 row split.
- **Who says yes.** It needs the operator's yes and the owner's yes before B4 ships. Until both are given, B4 does not ship, and the answer block stays exactly as it is.

#### C. New sub-service pages — briefs

##### פירוק מדרגות בטון — `/services/demolition/stairs-removal/`

- **Gate:** no owner question (keyword-map §8.3, batch W2); move the row to §8.2 before drafting. It ships unsigned until אור שוורץ reads it (§J), with its two image slots approved (CLAUDE.md §15). The answer block is safe as written; the open points are body-only (questions a–e).
- **Owned query:** פירוק מדרגות · ניסור מדרגות בטון. Close variants to list in the same row: הורדת / הסרת / הריסת מדרגות בטון, פירוק גרם מדרגות. «פתח למדרגות בתקרה» stays with the planned floor-ceiling page.
- **`metaTitle`:** פירוק מדרגות בטון — גרם מדרגות פנימי או חיצוני
- **`entityLine` — DRAFT:**

  > בפירוק מדרגות בטון בגוש דן והמרכז, הקווים הראשונים שבטון פלוס מנסרת הם המפגשים של הגרם עם הקיר, עם הפודסט או עם התקרה.

  Notes: 22 words. It is built as a nominal sentence that opens with the job. It does not follow the pillar's method-first lead or the wall-removal subject-and-condition line. «Separate first» is the live method («מדרגות … מפרידים תחילה מהקיר ומהפודסט»). The order inside the flight stays question c. The steps (`Job.steps`) are drafted when the page is written, not now.

- **Lead:**
  > גרם מדרגות בטון מחובר לקיר, לפודסט או לתקרה — ולכן הוא יוצא רק אחרי שמנתקים אותו מכל מה שהוא מחובר אליו, ובסדר שלא משאיר שום חלק תלוי באוויר.
- **Answer block — DRAFT:**

  > **ש:** איך מפרקים מדרגות בטון בלי לפגוע במבנה?
  > **ת:** אנחנו מפרקים גרם מדרגות בטון יצוק — פנימי בבית או בדירה, או חיצוני — בניסור ובקידוח יהלום: מפרידים אותו מהקיר, מהפודסט או מהתקרה, מחלקים לחלקים ומורידים בשליטה. פינוי הבטון נקבע בהצעת המחיר, ופתיחת פתח חדש למדרגות בתקרה אינה בעמוד הזה. גרם שמשהו נשען עליו מפרקים רק לפי תוכנית חתומה של מהנדס קונסטרוקציה, ובהיתר כשהוועדה המקומית דורשת אותו.

  Notes: 55 words (the preposition is repeated, and the first sentence is split). The first two sentences give the scope and what the page does not cover. «פנימי או חיצוני» comes from the live pillar intro, and the separation from wall and landing from the live method. The text says «או» because a self-supporting yard or entrance flight is not attached to all three. The permit clause follows the pillar FAQ «האם צריך היתר להריסה מבוקרת?» `[SOURCE: confirm the permit clause against Planning and Building Law s.145 on Nevo before drafting]`. The excluded opening is a planned S3 page (מתוכנן), so it is plain text.

- **What only this page carries:**
  - **The joints a flight is cut free at:** the wall it is cast into or bears on, the landing (פודסט), and the slab at the top and the bottom. The pillar method already names the first two.
  - **Self-supporting or not:** «מדרגות שנתמכות בעצמן» may be taken out on request. A flight that carries a landing, or that a wall or slab rests on, needs a signed plan. The live engineer box names stairs as the case where people find the element «נושא יותר ממה שחשבו».
  - **Cutting on a slope:** each piece is held until its last cut, so nothing slides or drops down the flight. Which end the flight is cut from is the owner's to describe (question c).
  - **What is left behind:** cut lines on the wall and the landing. For a stair between two floors there is also the opening in the slab where it arrived. Whether and how it is closed is in the engineer's plan, built by whoever the customer appoints, in the pattern of the wall-removal beam (question d).
  - **Where the stair is:** inside one home, outside or in a yard, or in a shared building. Under Land Law s.52 the stairwell is common property, and under the model bylaws s.2 with s.64 changing it needs the general assembly's consent when no registered bylaw covers it. Whether he takes stairs in a shared building at all is question b.
  - **Railings and finishes:** a railing is a non-bearing element (live engineer box) and comes off first. Stone or tile on the treads is question e.
- **The one decision table:** «מה מחזיק את הגרם, ומה נדרש לפני שמפרקים אותו».
  - Columns: «הגרם» · «מה נשען עליו» · «מה נדרש לפני החיתוך ומי מחליט» · «מה נשאר אחרי».
  - Rows: a short cast flight that supports itself (yard or entrance steps); a flight between two floors inside one home; a flight that a landing, wall or slab rests on; a flight in a shared building.
  - It does not repeat wall-removal's table: that one asks who decides for a wall, and this one ends in what is left of the structure.
- **Rules to read at source before writing:**
  - Planning and Building Law s.145(א)(2) and its definition of «שינוי פנימי» (skeleton, the unit's area, the number of units) — [Nevo](https://www.nevo.co.il/law_html/law01/044_001.htm). The page must not suggest that removing a stair changes the number of units as a service, because apartment merging is still Q5.
  - Land Law s.52 and the model bylaws s.2 with s.64 — [Nevo](https://www.nevo.co.il/law_html/law00/72897.htm).
  - The noise regulations of 1992 and the municipal bylaws, through `/guides/noise-hours/` — [Nevo](https://www.nevo.co.il/law_html/law00/72529.htm).
  - `[SOURCE: if the page will say anything about a stair as a shared building's escape route, find that rule in the planning and building regulations on Nevo first; otherwise leave it out.]`
- **`relatedJobs` / `relatedGuides`:** `demolition/wall-removal`. That is one sideways job link. It passes the D8 check, which asks for at least 2 only when the registry offers 2 or more eligible jobs, and otherwise at least 1. The planned floor-ceiling stair-opening page becomes the second once it is built; until then it is text only. Guides: `sawing-vs-demolition`, `engineer-approval`, `noise-hours`.
- **Open owner questions:**
  - (a) Partial jobs — removing a few steps, or narrowing or shortening a flight: do you do them? Until he answers, the page is about full removal only.
  - (b) Stairs in a shared building's stairwell, or a building's entrance steps: do you take those jobs?
  - (c) The order you cut a flight in, and how each piece is held.
  - (d) The slab opening left above an internal stair: confirm you do not close it, and that the builder does, per the plan.
  - (e) Stone or tile cladding on the treads: stripped before you cut, or cut with the concrete?

**Column / beam removal — belongs under wire-saw, not here** (§6.4 drafts it). The live wire-saw FAQ already calls beams, columns, foundations and thick bearing walls «כמעט תמיד עבודת כבל». Temporary supports before a member is released, and a heavy piece and its lifting, are the wire-saw pillar's own substance (rules card E). Wire-saw today has no spoke at all. The demolition pillar keeps stairs, balconies and walls. It links the column / beam page once it exists, from the intro words «הסרת קורות ועמודים בשינוי תכנוני» (A7), and never uses «הורדת עמוד תומך · ניסור קורת בטון» in a heading.

#### D. For the owner's re-read

Both pages are signed by אור שוורץ. One §J row per page, then bump `routeUpdated["/services/demolition/"]` and the job's `dateModified`.

- `/services/demolition/` — **A1** the new hero sentence (the hero shows it in place of `description`).
- `/services/demolition/` — **A2** the «בקצרה» card, five new one-sentence answers under the answer block.
- `/services/demolition/` — **A3** the new H3 «מה משפיע על המחיר»: four drivers and a closing sentence.
- `/services/demolition/` — **A4** the new H2 «מה לברר לפני שמזמינים פירוק של אלמנט בטון»: five checks and a closing sentence that names the planned 7.2 guide.
- `/services/demolition/` — **A5** three chips under the hero.
- `/services/demolition/` — **A6** one new FAQ pair («מה לשלוח כדי לקבל הצעה לפירוק אלמנט בטון?»), which joins the page's `FAQPage`.
- `/services/demolition/` — **A7** a new link on the existing words «פירוק קירות בטון בשיפוץ דירה». No word changes, but it is a signed sentence, so show it. The other six links sit inside the new blocks above.
- `/services/demolition/wall-removal/` — **B1** the entity line under the byline.
- `/services/demolition/wall-removal/` — **B2** the new H2 «סדר העבודה בהורדת קיר: מהמהנדס ועד השלמת הרצפה», seven steps.
- `/services/demolition/wall-removal/` — **B3** one new FAQ pair («אפשר להישאר בדירה כשמורידים קיר בטון?»), which joins the page's `FAQPage`.
- `/services/demolition/wall-removal/` — **B4** the new H2 on block walls, with its link to sawing-vs-demolition.
- `/services/demolition/wall-removal/` — **B5** (a separate proposal, outside this plan's untouched rule) the two-word deletion in the answer block. It is the one existing sentence this section proposes to change. It needs the operator's yes first, and B4 does not ship without it.

Not on this list: the stairs page (a new page that gets its own approval), the column / beam page (§6.4), and the image captions (a page-images pipeline item). No title, meta description, existing FAQ answer, bio line or frozen sentence is changed in this section.

## 7. The guides engine (Phase 3.1)

The seven live guides answer the trade's rule questions (engineer, permit, ממ״ד, noise hours, method). What they lack is the buyer's side: how to prepare, how to choose and what to do when something looks wrong. Part A maps every pre-purchase question to one owner (7.0), then briefs five new guides (7.1–7.5) in the `/new-article` shape.

### 7.0 The question map

Sources: the question backlog in keyword-universe.md and keyword-map, the 20-question AI probe set (competitors.md §8), keyword-map §2 Tier 3 and §8, and the 2026-11-13 search sweep (who answers each question today). "Part B" = 7.6–7.11. "Deferred" = no section of this plan briefs it.

| #   | Group           | Question people ask                                                                                                     | Owner today                                                             | Action                                                                                                                                                                  |
| --- | --------------- | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Price           | כמה עולה ניסור בטון? · ניסור בטון מחיר למטר                                                                             | `/pricing/`                                                             | Keep. Expected loss (keyword-map §8.4): no figure, and sawing stays in trade wording                                                                                    |
| 2   | Price           | כמה עולה קידוח בטון? · קידוח יהלום מחיר                                                                                 | `/pricing/`                                                             | Keep. It carries the one "we" price fact: מחיר לכל קידוח, ללא מינימום הזמנה — גם לקידוח בודד                                                                            |
| 3   | Price           | כמה עולה לפתוח דלת בקיר בטון? · כמה עולה להוריד קיר בטון?                                                               | the door-opening, window-opening and wall-removal jobs                  | Keep. A job's price variants belong to that job (keyword-map §8 rule 4)                                                                                                 |
| 4   | Price           | למה מחפשים מחיר למ״ר, והענף מתמחר למטר או לפתח?                                                                         | no heading anywhere                                                     | Deferred — not briefed in this plan (an H2 on `/pricing/` in trade wording; sawing "we" wording waits for Q2)                                                           |
| 5   | Price           | כמה עולה פינוי פסולת בניין?                                                                                             | no page                                                                 | Not targeted. It is a price question with no figure, removal is set in the quote, and the city forms are Wave 3 material                                                |
| 6   | Method          | מה זה קידוח יהלום?                                                                                                      | `/services/core-drilling/`                                              | Keep                                                                                                                                                                    |
| 7   | Method          | ניסור בטון או הריסה? · מה ההבדל בין ניסור לשבירה בפטישון?                                                               | `/guides/sawing-vs-demolition/` (plus the `/faq/` table)                | Keep                                                                                                                                                                    |
| 8   | Method          | קונגו או ניסור — למה לא פשוט לשבור?                                                                                     | covered inside sawing-vs-demolition, but the word קונגו appears nowhere | Deferred — not briefed in this plan (an H2 on sawing-vs-demolition beside the frozen sentences; the hydraulic method out until Q4; owner re-read)                       |
| 9   | Method          | קידוח יבש או רטוב?                                                                                                      | `/guides/wet-vs-dry-drilling/`                                          | Keep                                                                                                                                                                    |
| 10  | Method          | מה ההבדל בין ניסור דיסק לניסור בכבל יהלום?                                                                              | short answers only (wire-saw FAQ, `/faq/` method table)                 | New guide 7.4                                                                                                                                                           |
| 11  | Method          | איך מורידים קיר בטון בדירה בלי לפגוע במבנה?                                                                             | `/services/demolition/wall-removal/`                                    | Keep                                                                                                                                                                    |
| 12  | Method          | כמה זמן לוקח לפתוח פתח בקיר בטון? · …קידוח למזגן · …לשבור קיר                                                           | no per-job answer, only the shared `/faq/` line                         | Deferred — not briefed in this plan (waits for Q6)                                                                                                                      |
| 13  | Permits         | מתי צריך אישור קונסטרוקטור לפתיחת פתח?                                                                                  | `/guides/engineer-approval/`                                            | Keep                                                                                                                                                                    |
| 14  | Permits         | איך יודעים אם קיר תומך?                                                                                                 | `/guides/opening-and-stability/`                                        | Keep                                                                                                                                                                    |
| 15  | Permits         | האם צריך היתר לפתיחת חלון בקיר חיצוני?                                                                                  | `/guides/exterior-wall-permit/`                                         | Keep                                                                                                                                                                    |
| 16  | Permits         | איך יודעים אם הקיר בטון או בלוקים?                                                                                      | no page                                                                 | Guide 7.9 owns it. It avoids the block-wall page's opening wording (פתח בקיר בלוקים) and wall-removal's removal wording                                                 |
| 17  | Permits         | מה זה תיק בניין, ואיך משיגים תוכניות דירה?                                                                              | one sentence in opening-and-stability, plus a wall-removal FAQ          | Guide 7.10. Per-city archive steps stay with the Wave 3 city pages                                                                                                      |
| 18  | Permits         | איך מוסיפים מעלית לבניין קיים?                                                                                          | no page (probe #18)                                                     | Guide 7.7 (reserved in §8.2, S3; Land Law s.59ו read at source). It ships with the elevator-shaft job page (§6.3), linked both ways; Q4 does not block                  |
| 19  | Permits         | עבודות פטורות מהיתר                                                                                                     | partial H2s in exterior-wall-permit and wall-removal                    | Not targeted: the intent is broad and two live headings answer its parts, so a page would put two URLs on one query                                                     |
| 20  | Permits         | הסכמת שכנים · טופס הסכמת שכנים                                                                                          | an exterior-wall-permit FAQ and an engineer-approval H2                 | Deferred — not briefed in this plan (an H2 on exterior-wall-permit once the rule is read at source; owner re-read)                                                      |
| 21  | ממ״ד            | האם מותר לקדוח בקיר ממ״ד?                                                                                               | `/guides/mamad-drilling/`                                               | Keep                                                                                                                                                                    |
| 22  | ממ״ד            | קידוח בממ״ד למזגן · מעבר צנרת ממ״ד                                                                                      | `/services/core-drilling/mamad/`                                        | Keep. Proposed §8.1 row: מעבר צנרת ממ״ד → this URL. No product is named                                                                                                 |
| 23  | ממ״ד            | איך מחברים ממ״ד חדש לבית קיים?                                                                                          | no page (probe #7)                                                      | New job page in §6 (the planned connect-new-mamad page, S3, with a dated status block on the temporary order)                                                           |
| 24  | ממ״ד            | קיר הדף · מה עובי קיר ממ״ד?                                                                                             | the checklist in the ממ״ד guide (reg 208)                               | Deferred — not briefed in this plan (an H2 on mamad-drilling; HFC texts read at source, calm page, owner re-read)                                                       |
| 25  | ממ״ד            | סדק בקיר ממ״ד                                                                                                           | no page                                                                 | New guide 7.5, as one H2 that names HFC                                                                                                                                 |
| 26  | Noise and dust  | עד איזו שעה מותר לקדוח? · מותר לקדוח בין 14 ל-16?                                                                       | `/guides/noise-hours/`                                                  | Keep                                                                                                                                                                    |
| 27  | Noise and dust  | ניסור בטון ללא אבק · קידוח ללא אבק                                                                                      | short answers on `/faq/`                                                | New guide 7.1 (merged into it; the reason is in the 7.1 notes)                                                                                                          |
| 28  | Noise and dust  | כמה רעש יש בניסור בטון בדירה שגרים בה?                                                                                  | `/faq/` and a sawing-vs-demolition FAQ                                  | 7.1 (one H2)                                                                                                                                                            |
| 29  | Noise and dust  | המים מהניסור יזלגו לשכן מלמטה?                                                                                          | FAQs on floor-ceiling, wet-vs-dry and wall-removal                      | 7.1 (one H2 that links to them)                                                                                                                                         |
| 30  | Preparation     | איך מתכוננים לניסור בטון בדירה?                                                                                         | no page                                                                 | New guide 7.1                                                                                                                                                           |
| 31  | Preparation     | מה כדאי להכין לפני שמתקשרים להצעת מחיר?                                                                                 | `/faq/` plus each job's «מה לשלוח לנו» list                             | Keep. 7.1 and 7.2 link to them                                                                                                                                          |
| 32  | Contractor      | איך בוחרים קבלן ניסור בטון? · מה צריך להיות כתוב בהצעת מחיר?                                                            | no page                                                                 | New guide 7.2                                                                                                                                                           |
| 33  | Contractor      | חברת ניסור בטון מומלצת במרכז (probe #2)                                                                                 | `/` and `/service-areas/`                                               | Keep. No rating or review may be claimed. 7.2 gives checks the reader can verify instead                                                                                |
| 34  | Sizes           | כמה זה 4 צול בס״מ?                                                                                                      | no page (probe #8)                                                      | Guide 7.6 owns the conversion once the §8.2 row is split; the 4-inch job page (§6.2 C, gate Q3) owns קידוח בטון 4 צול only and points to 7.6                            |
| 35  | Sizes           | איזה קוטר קידוח צריך למזגן?                                                                                             | `/services/core-drilling/air-conditioner/`                              | Keep. The installer sets the size, so the page gives no number                                                                                                          |
| 36  | Sizes           | כמה שוקל קוב בטון?                                                                                                      | no page                                                                 | Guide 7.8 (gate: a cited density)                                                                                                                                       |
| 37  | Troubleshooting | מה קורה כשהקידוח פוגש ברזל זיון או צינור?                                                                               | the AC FAQ, the ממ״ד job FAQ, and a wet-vs-dry H2 and callout           | New guide 7.3. The liability answer waits for the owner                                                                                                                 |
| 38  | Troubleshooting | סדק בקיר בטון אחרי שיפוץ                                                                                                | no page                                                                 | New guide 7.5                                                                                                                                                           |
| 39  | Troubleshooting | אפשר לקדוח בתקרה דרוכה?                                                                                                 | FAQ depth only (probe #19)                                              | Deferred — not briefed in this plan (waits for Q5)                                                                                                                      |
| 40  | Long tail       | איחוד דירות · סריקת בטון · הריסה שקטה · קידוח עוגנים · בדיקת חוזק בטון · איך לקדוח בקיר בטון · סדקים בקירות אחריות קבלן | —                                                                       | Anchors and core samples: job-page briefs in §6.2 C. The rest deferred — not briefed in this plan (Q5, Q4). The DIY and contractor-liability phrasings are not targeted |

**Every brief below also follows these rules.**

- The owned query goes into keyword-map §8.2 before anyone drafts.
- At least 900 words: one answer block, question-form H2s, one table, 3–5 FAQs and a `cta` block. A stated rule adds `sources` (the «מידע כללי ולא ייעוץ משפטי, נכון ל-…» line).
- Two image slots (`lead` + a `mid` reuse) in `content/images/plan.json`.
- A line in `public/llms.txt`, added by hand in the live format `- [<title>](https://betonplus.co.il/guides/<slug>/)`.
- The byline only after אור שוורץ has read the page, dated in business-facts §J (not repeated per guide below).
- No link to a planned page; a planned guide is named in plain text.
- Adding a guide to a job's `relatedGuides` changes a signed page: owner re-read.
- Partition rule, one version: a concrete partition is cut only after a structural engineer confirms in writing that it is not bearing; a block or gypsum partition that is clearly not bearing needs no engineer, and when in doubt an engineer decides in writing; a bearing or stiffening wall only by a signed plan. `[OWNER: does a block partition ever need an engineer's written note before you cut it?]` (asked once).
- Power is conditional — «חשמל במקום — לפי מה שהעבודה דורשת, כפי שנסכם מראש» — with `[OWNER: power]` (asked once in §10).

---

### 7.1 איך מתכוננים לניסור בטון בדירה? רשימת הכנה לדירה ולבניין — `/guides/preparing-for-concrete-cutting/`

- **Type:** checklist.
- **Gate:** none. No decibel figure and no dust percentage unless measured or sourced (the calendar's W2 gate).
- **Owned query** (reserve in §8.2): איך מתכוננים לניסור בטון בדירה · הכנת דירה לניסור בטון · ניסור בטון בדירה מאוכלסת · כמה רעש ואבק יש בניסור בטון בדירה · ניסור בטון ללא אבק · קידוח ללא אבק · ניסור בטון ללא מים. Re-point the §8.3 row "guide: noise, dust and water at home" here and close its Wave 2 calendar row; add the preparation phrases to keyword-universe (no demand note yet). Pillar preparation FAQs stay scoped to their own work, and each pillar gets a body link here when 7.1 ships (§8).
- **Why it can earn a citation:** the sweep's preparation question is one of the two questions with no good contractor answer. Six of the nine results are advertorials or guest articles, the contractor content is one three-line list, and no page has a resident checklist at the top. On dust (the sweep's dust question), every page that answers promises "almost no dust" with percentages that cite no source. A guide that says what is _not_ dust-free and who does what has no rival.
- **Answer block — DRAFT** (56 words):

> **ש:** איך מתכוננים לניסור בטון בדירה?
>
> **ת:** לפני ניסור בטון בדירה מבררים אם הקיר נושא או מקשיח ומה עובר בתוכו, מפנים את החדרים משני צידיו ומתאמים עם ועד הבית שעות, מעלית ודרך להוצאת הבטון. חשמלאי או אינסטלטור מסיטים מראש קווים שבקו החיתוך. את המים והחשמל במקום מתאמים מראש, לפי מה שהעבודה דורשת. באלמנט נושא — תוכנית מהנדס חתומה ביד לפני יום העבודה.

Notes: split, adapted so the first sentence still answers alone; power per D11 `[OWNER: power]`.

- **Outline:**

> 1. **מה בודקים בקיר עוד לפני שקובעים תאריך?** — Whether the wall is bearing, stiffening or a ממ״ד wall (link the two guides with their own wording); what passes through it; photos of both faces. If the renovation also removes an inner wall near the ממ״ד, restate HFC's letter of 10/02/2019 (live in the ממ״ד guide) and link that guide. No new rule.
> 2. **מה מפנים ומה מכסים בדירה לפני שמתחילים?** — The rooms on both sides of the wall; rugs along a wall that is cut down to the floor; floors and parquet covered; power off in the cut area. For a floor or ceiling cut, the room below as well. State the live line «אנחנו מגנים על מה שנשאר».
> 3. **מה מתאמים עם ועד הבית ועם השכנים?** — Notice to the neighbours above, below and beside. The building's quiet hours. The lift and stairwell are common property. When the change touches common property or another flat, consent is needed: restate the engineer-approval line on model bylaws s.2 and link it, without extending it.
> 4. **כמה רעש יהיה, ומי ישמע אותו?** — A steady motor-and-blade sound without blows. Cuts along the ceiling and floor lines are heard above and below, and drilling is heard next door. No decibel figure. The hours come from a link to noise-hours. Frozen sentence 4 may be quoted word for word, never reworded.
> 5. **האם יש ניסור בטון ללא אבק?** — The honest answer. Wet cutting binds the dust into slurry, so almost none rises. Where water is impossible, the cut is dry with extraction at the tool. Neither method is zero, so the area next to the cut is still covered. Link wet-vs-dry.
> 6. **לאן הולכים המים מהניסור, ומה עם הדירה שמתחת?** — A thin flow, collected as it runs, with floor protection. Through a slab the space below is protected and the neighbour is told in advance. When water is truly impossible: a dry cut with dust extraction at the tool, where the material allows it.
> 7. **מה קורה ביום העבודה, ומה נשאר לעשות אחריו?** — The order is marking, protection, the cut, taking the piece out in parts, then cleaning. Removal off site is set in the quote. Others do the lintel, the strengthening, the plaster and the paint. No duration.

- **The one table:**

> **רשימת הכנה לניסור בטון בדירה: מה, מתי ומי**
>
> | מה מכינים                                                         | מתי                | מי עושה                                                               | למה                                                                                                         |
> | ----------------------------------------------------------------- | ------------------ | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
> | לברר אם הקיר נושא, מקשיח או קיר ממ״ד                              | לפני שקובעים תאריך | בעל הנכס; במחיצת בטון ובכל ספק — מהנדס קונסטרוקציה, בכתב              | זה קובע אם צריך תוכנית לפני החיתוך; בקיר ממ״ד חלים גם כללי פיקוד העורף, ופיקוד העורף מחליט אם פתח מותר בכלל |
> | תוכנית מהנדס חתומה, באלמנט נושא                                   | לפני יום העבודה    | בעל הנכס או הקבלן הראשי מזמינים את המהנדס                             | לפיה מסמנים את הפתח על הקיר                                                                                 |
> | להסיט צנרת, חשמל או תעלות שבקו החיתוך                             | לפני שאנחנו מגיעים | חשמלאי או אינסטלטור                                                   | לא חותכים דרך קווים פעילים                                                                                  |
> | לתאם שעות, מעלית וחדר מדרגות                                      | לפני יום העבודה    | בעל הדירה מול ועד הבית                                                | הם רכוש משותף, ודרכם יוצא הבטון                                                                             |
> | להודיע לשכנים מעל, מתחת ומהצד                                     | לפני יום העבודה    | בעל הדירה או ועד הבית                                                 | הניסור נשמע בדירות הסמוכות                                                                                  |
> | לפנות את החדרים משני צידי הקיר ולהזיז רהיטים                      | לפני שמתחילים      | בעל הדירה                                                             | אנחנו מגנים על מה שנשאר                                                                                     |
> | בפתח ברצפה או בתקרה — לפנות גם את החדר שמתחת                      | לפני יום העבודה    | בעל הדירה בתיאום עם השכן                                              | העבודה נעשית בשתי קומות                                                                                     |
> | מקור מים סמוך, וחשמל במקום — לפי מה שהעבודה דורשת, כפי שנסכם מראש | ביום העבודה        | מים — המזמין, מהאתר; חשמל — כפי שנסכם מראש; אנחנו אומרים מראש מה נדרש | חיתוך רטוב צריך מים, והמכונה — חשמל מתאים                                                                   |
> | דרך הוצאת הבטון ופינויו מהאתר                                     | בהצעת המחיר        | המזמין ואנחנו, מראש                                                   | פינוי הבטון מהאתר אינו כלול בכל עבודה ונקבע בהצעה                                                           |

Notes: the "who" column is what no competitor list has. Cells restate live copy: wall-sawing (rooms, protection, water), wet-vs-dry («נגיד לכם מראש מה נדרש»), the wire-saw line «אספקת מים וחשמל לאתר — נדרשים לעבודה ומתואמים מראש», engineer-approval (who orders the engineer), wall-removal and noise-hours (lift, stairwell, notice), `/pricing/` (removal). Row 1: D9; power row: D11. `[OWNER: does the site always supply the water, and does the crew do the floor protection and water collection on every job?]` (also used by 7.2).

- **Facts that need a primary source:**
  - Consent in a shared building: restated from engineer-approval, not extended (model bylaws s.2 with s.64, Land Law on Nevo, https://www.nevo.co.il/law_html/law00/72897.htm).
  - Noise hours: linked to noise-hours (which cites the 1992 and 1979 regulations), not restated.
  - HFC's letter of 10/02/2019 on inner changes that affect the blast-door protection: the oref.org.il PDF in the ממ״ד guide's sources. `[SOURCE: re-open the PDF before quoting it]`.
  - Fine dust from dry cutting: `[SOURCE: the gov.il occupational-safety page on crystalline silica in construction]`; without it, «אבק דק» and no health claim.
  - The lift's load: no number, only «העומס שרשום במעלית» (live wall-removal).
- **FAQ:**

> - **יש בחדר פרקט או ריצוף חדש — אפשר בכל זאת לנסר רטוב?** — Yes: the floor is covered with a sheet and the water is collected as it runs. When water is truly impossible: a dry cut with dust extraction at the tool, where the material allows it (wall-sawing method: «חיתוך יבש אפשרי במקרים רגישים, עם שאיבת אבק צמודה»).
> - **מי מזמין את החשמלאי שמזיז שקע מקו החיתוך?** — The customer or the main contractor, before we arrive. The power in the cut area is off while we work. We do not cut through live lines.
> - **יש בבית תינוק או מישהו שעובד מהבית — מה כדאי לתכנן?** — Plan the noisy stages around the household. Send the city, the floor and a photo of the wall, and we say which stages are noisy and how to fit them into the permitted hours (live in noise-hours).
> - **המעלית קטנה — איך יוצא הבטון מהדירה?** — The pieces are sized to the route out: carried on the stairs, on a cart, or in the lift within its rated load. A window or balcony is used only with lifting arranged with a lifting contractor. Removal off site is set in the quote.
> - **צריך להודיע לשכנים גם על קידוח בודד?** — Yes. Drilling is heard in the flats next door, so in an occupied building the hours are agreed in advance.

- **In-copy links to commercial pages:**
  - איך יודעים אם קיר תומך → `/guides/opening-and-stability/`
  - מתי צריך אישור קונסטרוקטור → `/guides/engineer-approval/`
  - עד איזו שעה מותר לקדוח ולנסר בטון → `/guides/noise-hours/`
  - קידוח יבש או רטוב → `/guides/wet-vs-dry-drilling/`
  - כללי פיקוד העורף לקידוח בקיר ממ״ד → `/guides/mamad-drilling/`
  - ניסור קירות בטון ופתיחת פתחים → `/services/wall-sawing/`
  - פתיחת דלת בקיר בטון → `/services/wall-sawing/door-opening/`
  - הורדת קיר בטון בדירה → `/services/demolition/wall-removal/`
  - ניסור רצפות ותקרות בטון → `/services/floor-ceiling-sawing/`
  - ממה מורכב המחיר של ניסור וקידוח בטון → `/pricing/`
- **`relatedServices`:** `wall-sawing`, `core-drilling`, `floor-ceiling-sawing`, `demolition`. Proposed `relatedGuides` additions on the door-opening, window-opening and wall-removal jobs (signed pages: owner re-read).
- **Owner input needed:** the two markers above (water and protection; power).

Notes on the merge. **The W2 candidate "noise, dust and water at home" is merged into 7.1; 7.3 goes to the rebar-and-pipe guide.** (1) The sweep found the dust query already answered by contractor pages (all nine results, three dedicated), while preparation has no good answer; one strong page beats two thin ones. (2) Without a measured decibel figure or a sourced dust percentage, a dust guide would restate wall-sawing, core-drilling, wet-vs-dry and `/faq/`, fail the swap test against wet-vs-dry and risk two URLs on one query (keyword-map §8 rule 5). (3) A resident asks about noise, dust and water as one decision. After 7.1 ships, `/faq/` (an interim host that owns nothing reserved) keeps its answers and gains a body link to 7.1. Its lines «ברוב עבודות הניסור הביתיות אפשר לחזור לשגרה באותו יום» and «רוב העבודות מסתיימות תוך מספר שעות» read as duration claims: not repeated here, and on the owner's re-read list (Q6).

---

### 7.2 איך בוחרים קבלן ניסור בטון? מה לשאול, ומה צריך להיות כתוב בהצעת המחיר — `/guides/choosing-a-contractor/`

- **Type:** checklist (a buyer's guide).
- **Gate:** none open. The `[OWNER]` items under "Owner input" do not block the draft (safe wording until answered).
- **Owned query** (move from §8.3 to §8.2): איך בוחרים קבלן ניסור בטון · מה צריך להיות כתוב בהצעת מחיר לניסור בטון. Not «מה לבדוק לפני שמזמינים ניסור בטון»: the five pillar H2s «מה לברר לפני שמזמינים <service>» are service-scoped. `/` keeps קבלן ניסור בטון and חברת ניסור בטון; `/pricing/` keeps every מחיר and כמה עולה form, incl. the bare «הצעת מחיר לניסור בטון». Only the full quote question is owned (it asks what a quote states, not what it costs), and its H2 is always that full question — record the exception in §8.2 before drafting. Add the phrases to keyword-universe.
- **Why it can earn a citation:** the sweep's contractor-choice question is answered only in part. Two advertorials lead, and the rest repeat the same generic criteria (experience, licence, insurance, equipment, waste removal) with no list a reader can check. No result lists what a written quote must state.
- **Answer block — DRAFT** (55 words):

> **ש:** איך בוחרים קבלן ניסור בטון?
>
> **ת:** בוחרים קבלן ניסור בטון לפי תשובות שאפשר לבדוק: מי מנסר בפועל, האם יעצור בקיר נושא עד שתהיה תוכנית מהנדס חתומה, ובאיזו שיטה יחתוך ולמה. בהצעה עצמה בודקים מה כלול ומה לא, האם פינוי הבטון מהאתר חלק ממנה, מי מספק מים וחשמל ומי מסיט קווים שבקו החיתוך. הצעה בכתב עם היקף ברור מונעת אי-הבנות ביום העבודה.

- **Outline:**

> 1. **מי יחתוך בפועל, ומי יהיה בשטח?** — Ask any contractor who will run the saw on the day. Our answer restates the `/about/` line: «אור שוורץ, הבעלים, עובד בעצמו עם מסורי הדיסק, מקדחי הליבה ומסור הכבל». No other name.
> 2. **מה הקבלן יעשה כשהקיר נושא ואין תוכנית?** — The right answer is to stop until a signed plan exists. The warning sign is «על סמך ניסיון»: restate the engineer-approval callout and link it. Frozen sentence 3 is not reworded.
> 3. **איזו שיטת חיתוך מוצעת, ולמה דווקא היא?** — Disc on a track, hand saw, core drill or wire; wet or dry; sawing or breaking. A good contractor also says when sawing is not needed, as in the `/about/` rule «אומרים כשהשיטה אינה מתאימה». Link sawing-vs-demolition. The disc-or-wire guide (7.4) is named in plain text until it exists.
> 4. **מה צריך להיות כתוב בהצעת מחיר לניסור בטון?** — The table below.
> 5. **מה בדרך כלל לא כלול, ועל מה כדאי לסכם מראש?** — Removal off site, the engineer's plan, strengthening, moving lines, plaster and paint, crane lifting, scanning, the permit and the consents. Every item comes from `/pricing/` and the pillars' "not included" lists. Link `/pricing/`.
> 6. **איך משווים בין שתי הצעות לאותה עבודה?** — Compare row by row against the table: the same opening, the same method, the same exclusions. A lower price that leaves out removal or water collection is a smaller job, not a cheaper one. Never names or compares contractors.
> 7. **מה לשאול על מים, חשמל, שעות ושכנים?** — Who supplies the water and power (power written conditionally), who collects the water, which hours apply (the noise regulations and the local by-law), and who tells the house committee. Link noise-hours.

- **The one table:**

> **מה צריך להיות כתוב בהצעת מחיר לניסור או לקידוח בטון**
>
> | סעיף             | מה לוודא שכתוב                                                  | למה זה חשוב                                 | אצלנו                                                                                                                                                                     |
> | ---------------- | --------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | היקף העבודה      | מיקום הפתח או החור, מידות או קוטר, מספר הקידוחים, האלמנט ועוביו | אפשר להשוות בין שתי הצעות רק כשההיקף זהה    | נקבע אחרי שרואים את הקיר ואת המידות                                                                                                                                       |
> | שיטת החיתוך      | מסור דיסק על מסילה, מסור יד, קידוח ליבה או כבל; רטוב או יבש     | השיטה קובעת את הקצה, את הרעש ואת ההכנות     | השיטה נבחרת לפי החומר, העובי והמקום                                                                                                                                       |
> | מהנדס ותוכנית    | באלמנט נושא: עבודה לפי תוכנית חתומה, ומי מזמין את המהנדס        | בלי תוכנית אין לפי מה לסמן                  | באלמנט נושא — רק עם מהנדס; את המהנדס מזמין בעל הנכס או הקבלן                                                                                                              |
> | הגוש שנחתך       | הוצאת הגוש מהקיר בחלקים, ובנפרד ממנה — פינוי הבטון מהאתר        | פינוי אינו מובן מאליו                       | פינוי הבטון מהאתר נקבע בהצעת המחיר                                                                                                                                        |
> | מים, חשמל והגנה  | מי מספק מים וחשמל, מי מגן על הרצפה ואוסף את המים                | מים שלא נאספים מגיעים לרצפה ולשכן מלמטה     | אנחנו מגנים על הרצפה ואוספים את המים; נקודת מים — מהאתר, בתיאום מראש; חשמל במקום — לפי מה שהעבודה דורשת, כפי שנסכם מראש; ובאתר בלי חיבורים זמינים בודקים מראש פתרון חלופי |
> | קווים בקו החיתוך | מי מנתק ומסיט צנרת, חשמל או תעלות, ומתי                         | חיתוך דרך קו פעיל גורם נזק                  | לפני הגעתנו, בידי בעל המקצוע המתאים; לא חותכים דרך קווים פעילים                                                                                                           |
> | חיזוק וגמר       | קורת פלדה, משקוף מתכת או יציקה משלימה; טיח וצבע                 | אלה עבודות נפרדות                           | הקבלן, לפי הנחיית הקונסטרוקטור — לא חלק מהניסור                                                                                                                           |
> | עבודות נלוות     | הנפה במנוף, סריקת בטון                                          | הן מתומחרות בנפרד                           | מתומחרות בנפרד, לפי הצורך                                                                                                                                                 |
> | אופן התמחור      | לכל קידוח, למטר חיתוך, לפתח או לפרויקט                          | כך מבינים מה ישתנה אם ההיקף ישתנה           | קידוח: מחיר לכל קידוח, ללא מינימום הזמנה — גם לקידוח בודד; ניסור: נקבע בהצעה, אחרי שרואים את העבודה                                                                       |
> | שעות ותאריך      | ימי העבודה ושעותיה בבניין                                       | השעות המותרות לעבודה רועשת קובעות את התכנון | בשטח — בשעות המותרות לפי התקנות וחוק העזר; שעות הפעילות: א׳–ה׳ 07:00–18:00 · ו׳ 07:00–13:00                                                                               |

Notes: the sawing cell gives no "we" unit (Q2 open for sawing). The «אצלנו» column restates `/pricing/` (incl. «לפי הנחיית הקונסטרוקטור»), `/about/`, wall-sawing, noise-hours and the area-logistics line on sites without connections. Markers: water and protection — 7.1's `[OWNER]`; power — `[OWNER: power]`; hours — `[OWNER: hours still 🔶 in business-facts §A]`. Licences, years, reviews and insurance cover are left out of the checks on purpose: the site can answer none of them, and listing them would make them the yardstick (Q7).

- **Facts that need a primary source:** none new — hours and consents restate noise-hours and engineer-approval (regulations, Land Law on Nevo). A contractor-registration check would need a new owner decision and its own source; none is drafted.
- **FAQ:**

> - **מה צריך לשלוח כדי לקבל הצעה בלי ביקור מקדים?** — The four details already live on `/pricing/`: what is being cut, the wall or slab thickness and type, the floor and access, and whether there is a plan or an engineer's approval. Add a photo by WhatsApp.
> - **למה הצעה אחת נמוכה בהרבה מאחרת?** — Usually because the scope is different: removal, water collection, the method (breaking or sawing) or the exclusions. Compare both quotes against the table rows.
> - **הקבלן אומר שהקיר לא נושא. זה מספיק?** — No. A concrete partition is cut only after a structural engineer confirms in writing that it is not bearing; for a block or gypsum partition, when in doubt an engineer decides, in writing — never the contractor (restates the wall-sawing and engineer-approval FAQs).
> - **מה קורה אם בשטח מתגלה משהו שלא היה בהצעה?** — For example a pipe in the cut line or a thicker wall: that part stops, is checked, and the scope is updated before the work goes on (held for the scope-update `[OWNER]`).

- **In-copy links to commercial pages:**
  - כל שירותי הניסור והקידוח → `/services/`
  - ממה מורכב המחיר של ניסור וקידוח בטון → `/pricing/`
  - ניסור בטון או הריסה → `/guides/sawing-vs-demolition/`
  - מתי צריך אישור קונסטרוקטור → `/guides/engineer-approval/`
  - עד איזו שעה מותר לקדוח ולנסר בטון → `/guides/noise-hours/`
  - מי עובד בשטח בבטון פלוס → `/about/`
  - טופס הצעת מחיר → `/contact/`
- **`relatedServices`:** all five pillars (`wall-sawing`, `core-drilling`, `floor-ceiling-sawing`, `wire-saw`, `demolition`). §8 links it from the job pages when it ships; each pillar's «מה לברר לפני שמזמינים…» block then ends with a link here, anchor «איך בוחרים קבלן ניסור בטון» (plain text until then).
- **Owner input needed:**
  - `[OWNER: are quotes always sent in writing (WhatsApp or a document)?]` — until then the page tells the reader to ask for one, not that we send one.
  - `[OWNER: how is the scope updated when something not in the quote turns up on site?]` (FAQ 4).
  - Whether he is on site on every job: the page says only what `/about/` says.

---

### 7.3 מה קורה כשהקידוח או הניסור פוגש ברזל זיון, צינור או כבל? — `/guides/rebar-and-pipes-in-the-wall/`

- **Type:** troubleshooting, built from the live prevention content only.
- **Gate:** the core can ship now. The seventh H2 (on-the-spot steps, who pays when a pipe or cable is hit) waits for the owner (below); the S3 rule stands: no insurance line, ever.
- **Owned query** (new §8.2 row): קידוח בבטון מזוין · מה קורה כשהקידוח פוגש ברזל זיון · פגיעה בצינור בקידוח. Not «מה בודקים לפני הקידוח»: wet-vs-dry's H2 «איך יודעים מה יש בתוך הקיר לפני שקודחים?» answers it — add it as a §8.1 row. The S3 block «מה בודקים לפני הקידוח — ומי אחראי אם פוגעים בצינור» is served here: prevention now, liability later. The AC and ממ״ד jobs keep their rebar FAQs. «איך לקדוח בבטון מזוין» borders the DIY avoid row: the guide says what happens, not how to do it.
- **Why it can earn a citation:** keyword-universe lists "who is liable if a pipe is hit" among the questions where the web contradicts itself. Today the prevention answer is spread over four pages (the AC FAQ, the ממ״ד job FAQ, the wet-vs-dry H2 and warning callout, the wall-sawing FAQ) and none of them owns it. The sweep did not run this question. Add it to the next probe run.
- **Answer block — DRAFT** (45 words):

> **ש:** מה קורה כשהקידוח פוגש ברזל זיון או צינור בקיר?
>
> **ת:** כוס יהלום וגם להב יהלום חותכים כל מה שבדרכם — בטון, מוט זיון, צינור מים או כבל חשמל — ואינם עוקפים אותם. לכן הבירור נעשה לפני החיתוך: תוכניות, נקודות קיימות, וסריקה במקומות רגישים; קווים שבקו החיתוך מנותקים ומוסטים מראש, ובאלמנט נושא את מיקום החור קובע מהנדס קונסטרוקציה.

- **Outline:**

> 1. **האם כוס יהלום חותכת ברזל זיון?** — Yes: it cuts the bar together with the concrete, in the same line (restates the AC FAQ). Dense reinforcement slows the cut but does not spoil the line (wall-sawing). What matters is where the bar is. The theory is linked, not repeated: opening-and-stability, «מה הזיון עושה, ומה קורה כשחותכים אותו».
> 2. **הנקודה נופלת על קורה, עמוד או משקוף — מה עושים?** — Next to the ceiling and above a window, the point is moved down or sideways together with the installer. If the hole must go through the beam, it is drilled only on the engineer's instruction (restates the AC page in general terms).
> 3. **מי מזמין איזו בדיקה — אינסטלטור, חשמלאי או מהנדס?** — Plumbing and electrical plans where they exist, existing points (sockets, switches, taps) and the other side of the wall, and who orders each check (as in 7.1's table). Link wet-vs-dry with its own wording. Avoid the word אחריות in the sense of liability. Built around who orders, so it stays off wet-vs-dry's wording.
> 4. **מתי מזמינים סריקה של הקיר או התקרה?** — In bearing elements, under a slab with post-tensioning tendons, and wherever the route is unknown. A scan is ordered and priced separately (live). Nothing says who carries out the scan (Q5).
> 5. **צינור או כבל עוברים בדיוק בקו החיתוך — מה עושים?** — The right tradesperson disconnects and moves the line before we arrive. We do not cut through live lines (the `/about/` rule). Sometimes the point moves instead, agreed with the installer or the engineer.
> 6. **איפה אסור לחתוך מוט או כבל בלי הנחיה, ומי מחליט שם?** — The body names the ממ״ד and the tendons. ממ״ד: the HFC specification line «ויש להימנע מחיתוך רשתות זיון», quoted verbatim, plus a structural engineer's written instruction before every passage hole (Q13 ✅); link the ממ״ד guide and job with their own wording («כללי פיקוד העורף לקידוח בקיר ממ״ד», «קידוח בקיר ממ״ד — למזגן ולמעבר צנרת»). Tendons: «בלי תוכנית — לא קודחים ולא מנסרים» (the live `/faq/` line, spelled «תכנית» there). No new fact. The heading avoids תקרה דרוכה (reserved), the job's «קידוח בממ״ד» and the ממ״ד guide's H2 «מה להכין לפני קידוח מעבר בקיר ממ״ד?».

- **The one table:**

> **מה נמצא בקו הקידוח, מה קורה לו ומי מחליט**
>
> | מה בקו                                          | מה הכוס או הלהב עושה                  | מה עושים מראש                                                                                                                                  | מי מחליט                                 |
> | ----------------------------------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
> | מוט זיון במחיצה שאינה נושאת                     | נחתך יחד עם הבטון, באותו קו           | במחיצת בטון — אישור בכתב שהיא אינה נושאת                                                                                                       | מהנדס — בכתב במחיצת בטון                 |
> | זיון בקורה, בעמוד, במשקוף או בקיר נושא או מקשיח | כל מוט שבדרך נחתך — ולכן המיקום קריטי | ליד קורה או משקוף — מזיזים את הנקודה מהם בתיאום עם המתקין; בקורה, בעמוד, במשקוף ובקיר נושא או מקשיח — קודחים רק לפי הנחיה של מהנדס קונסטרוקציה | מהנדס קונסטרוקציה — לא אנחנו ולא המתקין  |
> | זיון בקיר ממ״ד                                  | הכוס אינה עוקפת מוט                   | קדח למעבר בעל אישור פיקוד העורף — רק לפי הנחיה בכתב של מהנדס קונסטרוקציה                                                                       | פיקוד העורף ומהנדס הקונסטרוקציה          |
> | כבלי דריכה בתקרה                                | חיתוך כבל מסוכן ופוגע בתקרה כולה      | תוכנית כבלי הדריכה, אישור מהנדס, ולעיתים סריקה                                                                                                 | מהנדס; בלי תוכנית — לא קודחים ולא מנסרים |
> | צינור מים או ביוב                               | הכוס עוברת דרכו                       | תוכניות, נקודות קיימות, סריקה במקומות רגישים; הסטה בידי אינסטלטור                                                                              | האינסטלטור, והנקודה נקבעת מחדש           |
> | כבל חשמל                                        | הכוס עוברת דרכו                       | ניתוק והסטה בידי חשמלאי; החשמל באזור החיתוך מנותק בזמן העבודה                                                                                  | החשמלאי                                  |

Notes: every cell restates live copy — the core-drilling pillar (incl. «ובמחיצת בטון קודחים אחרי אישור בכתב שהיא אינה נושאת»), the AC and ממ״ד job FAQs, wet-vs-dry, the `/faq/` post-tensioned answer, the door-opening "day" list, the `/about/` red lines, the opening-and-stability wall table. Row 1: D9; row 3 names the approver as the live job does.

- **Facts that need a primary source:**
  - The ממ״ד line on avoiding cutting the mesh: the HFC passage-product specification PDF in the ממ״ד job and guide sources. `[SOURCE: re-open it and quote it verbatim]`.
  - The engineer's written instruction before a ממ״ד passage hole is ✅ (Q13, 2026-10-27).
  - Post-tensioned slabs: the live policy only; no regulation was found, so none is added.
  - Who may disconnect a circuit, if ever stated: `[SOURCE: an official electrical-safety text (regulations under the Electricity Law on Nevo)]`; without it, only «חשמלאי».
- **FAQ:**

> - **אפשר לקדוח בבטון מזוין בלי לחתוך אף מוט?** — There is no guarantee. A location fixed in advance and a scan reduce the surprises. In a ממ״ד, a pre-set location alone does not ensure the bit misses a bar (restates the ממ״ד FAQ). In bearing elements the engineer sets the point.
> - **סריקה כלולה בקידוח?** — No. It is recommended in sensitive places, ordered separately and priced separately.
> - **מי מנתק את החשמל לפני הקידוח?** — An electrician moves the lines in the cut line before we arrive, and the power in the cut area stays off while we work.
> - **חיתוך מוט זיון מחליש את הקיר?** — In a concrete partition the effect stays local and has no structural consequence, once a structural engineer has confirmed in writing that the partition is not bearing (the opening-and-stability table). In a bearing element, only on the engineer's instruction.

- **In-copy links to commercial pages:**
  - קידוח בטון ביהלום → `/services/core-drilling/`
  - קידוח בטון למזגן → `/services/core-drilling/air-conditioner/`
  - קידוח בקיר ממ״ד — למזגן ולמעבר צנרת → `/services/core-drilling/mamad/`
  - כללי פיקוד העורף לקידוח בקיר ממ״ד → `/guides/mamad-drilling/`
  - ניסור קירות בטון ופתיחת פתחים → `/services/wall-sawing/`
  - איך יודעים מה יש בתוך הקיר לפני שקודחים → `/guides/wet-vs-dry-drilling/`
  - פתיחת פתח ויציבות המבנה → `/guides/opening-and-stability/`
  - ממה מורכב המחיר של ניסור וקידוח בטון → `/pricing/`
- **`relatedServices`:** `core-drilling`, `wall-sawing`, `floor-ceiling-sawing`.
- **Owner input needed:**
  - The held-back H2 «מה עושים אם בכל זאת נפגע צינור או כבל?»: what the crew does on the spot, who calls whom, and who pays. `[OWNER: his real practice; no insurance line, ever (Q7)]`.
  - Q5: scanning in-house or by a partner; until then the copy says only «מוזמנת בנפרד».

---

### 7.4 ניסור בדיסק או בכבל יהלום — מה ההבדל, ומתי עוברים לכבל? — `/guides/disc-vs-wire-saw/`

- **Type:** comparison.
- **Gate:** no owner question. Two conditions: the exception below is recorded in keyword-map §8 before drafting; a depth figure only from an opened, cited maker's sheet or the owner's own machine — otherwise in words.
- **Owned query** (new row; keyword-map §2 lists it as a candidate, §8.3 has no row): מה ההבדל בין ניסור דיסק לניסור בכבל יהלום · ניסור בטון בדיסק · חיתוך בטון עם דיסק (partly DIY; answered for a job someone is hiring for). `/services/wire-saw/` keeps ניסור בכבל יהלום, כבל יהלום and מסור כבל יהלום. The owned term appears only inside the comparison phrase (the title and the answer-block H2) — the «ניסור בטון או הריסה» exception; no other H2 uses כבל יהלום, and every anchor to the pillar is ניסור בכבל יהלום. H2 3 answers "when to switch" at guide depth; the wire-saw FAQ stays, and the new wall-sawing FAQ stays scoped to a wall thicker than the disc reaches.
- **Why it can earn a citation:** the sweep's disc-or-wire question is covered by contractor tables, but the depth limit given for the disc differs from page to page and cites no source. An answer that explains what sets the depth, refuses a guessed number and decides by the situation on site is different from all of them. It also fixes the link graph: `/services/wire-saw/` is linked from no guide today (measured, 2026-11-13).
- **Answer block — DRAFT** (46 words):

> **ש:** מה ההבדל בין ניסור בדיסק לניסור בכבל יהלום?
>
> **ת:** מסור דיסק על מסילה חותך בעומק שקוטר הדיסק מגביל, ולכן מתאים לפתחים בקירות, ברצפות ובתקרות שהדיסק מגיע לעוביים. כבל יהלום מושחל סביב האלמנט דרך קידוחי מעבר ואין לו מגבלת עומק, ולכן עוברים אליו בקורות, בעמודים, ביסודות ובאלמנטים שאין סביבם מקום למסור. עבודות רבות משלבות בין השיטות.

- **Outline:**

> 1. **איך עובד מסור דיסק על מסילה, ומה מגביל את העומק שלו?** — The track is fixed to the wall and the disc runs along it in a straight line at a controlled depth. The reach is set by the disc's diameter, in words only, with no number. A hand saw serves small openings and corners. At a corner the full-depth disc overcuts slightly; where the engineer does not allow the overcut, the cut stops short and the corners are finished with the hand saw (the door-opening job).
> 2. **איך עובד הכבל, ולמה צריך קודם קידוחי מעבר?** — Pilot holes, a closed loop, the drive unit and pulleys, water cooling. The drive unit can stand away from the element and the wire can be routed around corners (wire-saw pillar).
> 3. **מתי עוברים מדיסק לכבל?** — The element is thicker than the disc reaches; there is no room for a track; a whole member has to be separated (column, beam, foundation, retaining wall); or one very long cut is needed. Restates the wire-saw FAQ at guide depth; that FAQ stays as it is.
> 4. **מתי דיסק עדיף, גם כשאפשר לעבוד בכבל?** — A rectangular opening in a wall the disc can reach, or a cut down to floor level: the wire's set-up (pilot holes, pulleys, the fenced path) is extra preparation the job does not need. That set-up is why the trade prices wire work differently (`/pricing/`). No speed or cost ratio.
> 5. **מה משתנה באתר כשעובדים בכבל?** — The wire's path is fenced and kept clear of people. Water is needed in quantity and is collected. Heavy pieces need support before they are fully released, and the lifting is arranged in advance. The engineer sets the sequence and the temporary supports.
> 6. **איך משלבים קידוח, דיסק וכבל באותה עבודה?** — Core holes at the corners, then the disc along the lines (`/faq/`). Pilot holes before the wire. A job sometimes moves from disc to wire as the thickness grows (`/pricing/`).

- **The one table:**

> **דיסק או כבל: איך מחליטים לפי מה שיש בשטח**
>
> | המצב בשטח                                        | מסור דיסק על מסילה                            | כבל                                                      | מה מכריע                               |
> | ------------------------------------------------ | --------------------------------------------- | -------------------------------------------------------- | -------------------------------------- |
> | פתח לדלת או לחלון בקיר שהדיסק מגיע לעוביו        | מתאים — קו ישר ועומק נשלט                     | אפשרי, אבל מחייב קידוחי מעבר והקמה שאין בהם צורך         | עובי הקיר מול טווח הדיסק               |
> | קורה, עמוד או יסוד שצריך להפריד כולו             | העומק מוגבל, ולעיתים הדיסק אינו מגיע לצד השני | מתאים — אין מגבלת עומק                                   | עובי האלמנט ותוכנית המהנדס             |
> | אין מקום להצמיד מסילה — מרתף, חלל צר, אלמנט חסום | מסור יד, לפתחים קטנים ולעומק קטן בלבד         | יחידת ההנעה עומדת במרחק, והכבל מנותב בגלגלות             | הגישה לאלמנט                           |
> | חלק כבד שיוצא מהמבנה                             | נחתך לחלקים לפי דרך הפינוי                    | חותך גושים גדולים; נדרשות תמיכה לפני הניתוק והנפה מתואמת | המשקל, דרך הפינוי וההנפה               |
> | בניין מאוכלס, צמוד לשכנים                        | שקט יחסית ובלי רעידות                         | שקט יחסית ונטול רעידות; מסלול הכבל מגודר                 | שתי השיטות בלי הלימות — ההבדל בהיערכות |
> | מים                                              | חיתוך רטוב ברוב המקרים, עם איסוף              | מים בכמות גדולה, שנאספים                                 | כמות המים והאיסוף במקום                |

Notes: rows are situations, not methods, so neither the `/faq/` method table (method · best for · limitation) nor the competitors' side-by-side layout is repeated. Cells restate the wire-saw and wall-sawing pillars, `/faq/` and `/pricing/`. «בכמות גדולה» is new wording; the live pillar keeps «בכמות».

- **Facts that need a primary source:**
  - The maximum cutting depth per disc diameter, and how far cutting from both faces extends it. `[SOURCE: the technical sheet of the wall saw and blades the owner uses]` or `[OWNER: the largest blade he runs and its cutting depth]`.
  - The fencing of the wire's path, if ever stated as a rule rather than our practice: `[SOURCE: the wire-saw maker's operating manual]`.
- **FAQ:**

> - **באיזה עובי כבר צריך כבל?** — There is no single number. It depends on the disc's diameter and on access to both faces. Send the thickness and a photo and we say which method fits. A number appears only with the source above.
> - **למה עבודה בכבל מתומחרת אחרת?** — The trade prices wire work per project, by the cut area, the thickness and the preparation: pilot holes, pulleys and fencing (live `/pricing/`). No figure.
> - **מתי מספיק מסור יד יהלום?** — For small openings, corners and places with no room for a track. It is less precise than a track saw and cuts less deep (`/faq/`).
> - **צריך מהנדס כדי לחתוך עמוד או קורה בכבל?** — Yes. The engineer sets the sequence, the temporary supports and the strengthening, and a bearing element is not released before its support is in place (wire-saw pillar).

- **In-copy links to commercial pages:**
  - ניסור בכבל יהלום → `/services/wire-saw/`
  - ניסור קירות בטון ופתיחת פתחים → `/services/wall-sawing/`
  - ניסור רצפות ותקרות בטון → `/services/floor-ceiling-sawing/`
  - הריסה מבוקרת ופירוק אלמנטי בטון → `/services/demolition/`
  - קידוח בטון ביהלום → `/services/core-drilling/`
  - ממה מורכב המחיר של ניסור וקידוח בטון → `/pricing/`
- **`relatedServices`:** `wire-saw`, `wall-sawing`, `floor-ceiling-sawing`, `demolition`. Also proposed: one body-copy link from `/services/wire-saw/` to this guide; its FAQ «מתי עוברים מניסור דיסק לניסור כבל?» stays unchanged (FAQ answers carry no links). A signed page: owner re-read.
- **Owner input needed:** the blade-and-depth `[OWNER]` under "Facts"; the re-read above.

---

### 7.5 סדק בקיר בטון אחרי שיפוץ או ליד פתח — מתי זה מסוכן, ומי בודק? — `/guides/concrete-wall-cracks/`

- **Type:** troubleshooting.
- **Gate:** no owner question, but three conditions apply:
  - The engineer decides; a crack in a ממ״ד is Home Front Command's matter; the guide never promises that a wall "will not crack".
  - The HFC FAQ answered our fetch with HTTP 403 on 2026-11-13, so the two HFC lines below come from the live ממ״ד guide. Re-open them at source before drafting.
  - The sweep did not run this query: run «סדק בקיר בטון» in the next probe before writing.
- **Owned query** (move from §8.3 to §8.2): סדק בקיר בטון · סדק בקיר ממ״ד · סדק בקיר אחרי שיפוץ. «סדקים בקירות אחריות קבלן» goes to §8.5 (not targeted): it is legal content (a developer's obligations, a neighbour's renovation) and here could read as a warranty of ours.
- **Why it can earn a citation:** keyword-universe records medium demand and no owner page. On the site, cracks appear only as a risk of breaking (sawing-vs-demolition, `/faq/`, `/about/`) and as one stop sign (opening-and-stability). A page that says who decides, what to record and what to stop doing has no counterpart on the site. Whether one exists elsewhere is unmeasured; the probe above checks it.
- **Answer block — DRAFT** (45 words):

> **ש:** סדק בקיר בטון — מתי זה מסוכן, ומי בודק?
>
> **ת:** מהנדס קונסטרוקציה קובע אם סדק בקיר בטון מסוכן — לא הקבלן ולא בעל הנכס, ובמיוחד כשהסדק בקיר נושא, בקורה, בעמוד או בתקרה, או כשהופיע אחרי שיפוץ או פתיחת פתח. עד הבדיקה מתעדים את הסדק, ולא קודחים או מנסרים לידו. בקיר ממ״ד חלים גם כללי פיקוד העורף.

- **Outline:**

> 1. **מי קובע אם סדק בקיר בטון מסוכן?** — The structural engineer, never the contractor or the reader alone. The property owner or the main contractor on his behalf orders the check, as for any engineer's plan (engineer-approval). In a shared building, tell the house committee.
> 2. **מה לתעד לפני שהמהנדס מגיע?** — Photos of both faces; where the crack sits relative to openings and the ceiling; when it appeared and what work came before it; whether it has changed. No monitoring method and no width threshold, unless the source below is opened.
> 3. **סדק אחרי שיפוץ — יכול להיות שהפטישון גרם לו?** — Restates the live copy: blows travel through the wall, the ceiling and the floor, and in reinforced concrete they can leave hairline cracks far from the opening, sometimes seen only once the plaster comes off in the next room. Only the engineer can say what caused a specific crack.
> 4. **יש סדק בקיר שבו מתכננים פתח — מה עושים?** — An existing crack in the wall or in the ceiling above it is a stop sign: the engineer decides before anything is marked. Link opening-and-stability and engineer-approval. «תוכנית קודם, ניסור לפיה, ואז המבנה בטוח.» may be quoted word for word, never reworded.
> 5. **סדק בקיר ממ״ד — למי פונים?** — HFC writes that «ניתן לפנות למהנדס מוסמך על מנת לגבש חוות דעת בהתאם לתקנות פיקוד העורף». Per HFC, the ממ״ד belongs to the property owner, who is charged with maintaining it. Any work in the wall follows HFC's rules; link the ממ״ד guide. Nothing is interpreted beyond the quoted lines.
> 6. **האם ניסור יהלום מונע סדקים?** — Diamond sawing has no blows, so the risk of cracks around the cut is «נמוך מאוד» (live sawing-vs-demolition table). It does not make a wall crack-proof and does not replace the plan; restate «ניסור מדויק אינו תחליף לתוכנית» and the stability FAQ on an unplanned opening.

- **The one table:**

> **סדק בקיר בטון: איפה הוא, מה עושים עכשיו ומי מחליט**
>
> | איפה הסדק                                    | מה עושים עכשיו                                                                                                     | מי מחליט                                                                                        |
> | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
> | בקיר נושא, בקיר הקשחה, בקורה, בעמוד או בתקרה | מתעדים, לא קודחים ולא מנסרים לידו, ומזמינים בדיקה                                                                  | מהנדס קונסטרוקציה                                                                               |
> | בקיר או בתקרה שמעל פתח מתוכנן                | מראים את הסדק למהנדס לפני הסימון                                                                                   | מהנדס קונסטרוקציה                                                                               |
> | בקיר ממ״ד                                    | מתעדים; כל עבודה בקיר — לפי כללי פיקוד העורף                                                                       | פיקוד העורף; לחוות דעת על תקינות המבנה — מהנדס מוסמך, כפי שפיקוד העורף כותב; התחזוקה — בעל הנכס |
> | בקיר סמוך לעבודת שבירה בפטישון               | מתעדים ומראים למהנדס                                                                                               | מהנדס קונסטרוקציה                                                                               |
> | במחיצה שאינה נושאת                           | מתעדים; במחיצת בטון — מהנדס מאשר בכתב שאינה נושאת, ובמחיצת בלוקים או גבס, כשיש ספק אם היא נושאת — מהנדס מכריע בכתב | מהנדס קונסטרוקציה — בכתב במחיצת בטון, ובשאר המחיצות כשיש ספק                                    |

Notes: a row for a crack that appears during our cut is held back `[OWNER: what the crew does when a crack appears during sawing or drilling]`. The last row follows the partition rule, not frozen sentence 3. «מוסמך» appears only inside HFC's quoted line and refers to a third-party engineer, never to this business.

- **Facts that need a primary source:**
  - HFC on a certified engineer's opinion, and on the owner's maintenance duty: the oref.org.il protected-space FAQ (https://www.oref.org.il/heb/questions-answers/protected-space-faq/, FAQ id 3382 per business-facts Q13; HTTP 403 to our fetch today). `[SOURCE: re-open it in a browser and quote it verbatim]`.
  - Any crack-width threshold or monitoring method (dated marks, a gauge): `[SOURCE: an official or professional-body guide]`; none is drafted.
  - Liability for cracks: not targeted; if it ever is, the law is read at source under the legal-content policy.
- **FAQ:**

> - **אפשר פשוט למלא את הסדק ולהמשיך בשיפוץ?** — First the engineer decides whether the crack is structural. Closing it before the check hides what he needs to see.
> - **יש סדק בתקרה מעל הקיר שרוצים לפתוח — אפשר לנסר?** — Not before an engineer has seen it. It is one of the stop signs in opening-and-stability.
> - **בקיר ממ״ד יש סדק — אפשר לקדוח בו מעבר?** — HFC's rules govern the wall. We drill a passage hole only on a structural engineer's written instruction (Q13 ✅), and the crack is shown to that engineer.
> - **מי מזמין את המהנדס לבדיקת הסדק?** — The property owner, or the main contractor on his behalf (restates engineer-approval). In a shared building, tell the house committee.

- **In-copy links to commercial pages:**
  - פתיחת פתח ויציבות המבנה → `/guides/opening-and-stability/`
  - מתי צריך אישור קונסטרוקטור → `/guides/engineer-approval/`
  - ניסור בטון או הריסה → `/guides/sawing-vs-demolition/`
  - כללי פיקוד העורף לקידוח בקיר ממ״ד → `/guides/mamad-drilling/`
  - ניסור קירות בטון ופתיחת פתחים → `/services/wall-sawing/`
  - הריסה מבוקרת ופירוק אלמנטי בטון → `/services/demolition/`
  - הורדת קיר בטון בדירה → `/services/demolition/wall-removal/`
- **`relatedServices`:** `wall-sawing`, `demolition`, `core-drilling`.
- **Owner input needed:**
  - The held-back table row (the `[OWNER]` under the table).
  - Whether this page goes on the calm list in `live.config.mjs`: a worry page that names the ממ״ד, so the owner's call (in the spirit of Q10).
  - For his re-read, not rewritten here: several live lines read close to a "will not crack" promise. They are the `/faq/` and `/pricing/` answer «האם החיתוך פוגע ביציבות המבנה? לא.», the `/faq/` line «…ולא יוצר סדקים מעבר לקו החיתוך», and the wall-sawing answer block «…והקיר מסביב נשאר שלם ללא סדקים וללא רעידות». This guide must not repeat them as a promise.

### 7.6 כמה זה 4 צול בס״מ? טבלת המרה מצול למילימטרים — `/guides/inch-to-mm/`

- **Type:** reference.
- **Gate:** ownership, plus the `[SOURCE: צול = אינץ׳]` gate (Notes under the answer block), not an owner fact. 7.6 owns the conversion. Today every `…צול` query is reserved in keyword-map §8.2 for the planned 4-inch job page `/services/core-drilling/4-inch/` (S2 · Q3). Before drafting, split the §8.2 row:
  - **the conversion questions → this guide:** כמה זה 4 צול בס״מ · 4 צול כמה ממ · איזה קוטר זה 4 צול · כמה זה צול · צול בממ;
  - **the job queries stay with the job page (מתוכנן):** קידוח בטון 4 צול · קידוח יהלום 4 צול · קידוח בטון 2 / 3 / 6 / 8 / 10 צול, and their price forms.

  Q3 does not block this guide: it says nothing about which bits we carry or how deep we drill. When the job page ships, each links to the other: the guide with the anchor קידוח בטון 4 צול, the job page with כמה זה 4 צול בס״מ (its one pointer sentence, plain text until 7.6 is live). The job page carries the same `[SOURCE: צול = אינץ׳]` gate and cites the same NIST page.

- **Owned query** (to reserve in keyword-map §8.2 before drafting): the conversion family above. Demand is strong, about 10 variants (keyword-universe, Hole sizes).
- **Why it can earn a citation:** the word צול appears nowhere on the site today, and AI probe #8 (כמה זה 4 צול בס״מ?) has no answering page. Some pages that rank for this family use a wrong factor, 2.63 or 2.634 cm per inch, which makes 4 inch about 3.6 mm too wide and 10 inch about 9 mm too wide. An exact table with a named primary source is the opening; the copy names no other site.
- **Answer block — DRAFT** (54 words, numerals counted):

> **ש:** כמה זה 4 צול בס״מ?
> **ת:** 4 צול הם 10.16 ס״מ, כלומר 101.6 מ״מ: צול אחד שווה בדיוק 25.4 מ״מ (2.54 ס״מ), ו״צול״ הוא השם שבו הענף קורא לאינץ׳. מכפילים את מספר הצולים ב-25.4 ומקבלים מילימטרים — 2 צול הם 50.8 מ״מ, 6 צול הם 152.4 מ״מ. בקידוח, את הקוטר קובעים לפי מה שהיצרן או המתקין מגדירים, ולא לפי המספר לבדו.

Notes: 25.4 mm comes from NIST (below). `[SOURCE: צול = אינץ׳]` — required before drafting: a primary-source URL equating ״צול״ with ״אינץ׳״ (the Academy term database, hebrew-terms.huji.ac.il, or a Hebrew maker's datasheet or Israeli standard page giving a size in צול beside its inch or mm value). That clause carries the page (this block, H2 1, FAQ 1); searches on 13/11/2026 (the Academy, gov.il) found none, so until it is in, 7.6 is neither drafted nor published. The last sentence restates the AC and dryer-vent pages (the installer or the maker's manual sets the size); frozen sentence 5 is not paraphrased.

- **Outline:**

| H2 (Hebrew)                                       | What it must say                                                                                                                                                                                                                                                                                                                                                                    |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| כמה זה צול אחד במילימטרים?                        | 25.4 mm exactly, cited to NIST. ״צול״ and ״אינץ׳״ are one unit `[SOURCE: צול = אינץ׳]`. One neutral line: ״צול אינו 2.63 ס״מ״, naming no one.                                                                                                                                                                                                                                       |
| איך ממירים צולים למילימטרים ולסנטימטרים — ובחזרה? | ×25.4 gives mm, ÷25.4 gives inches. Worked examples: 1½ צול = 38.1 מ״מ; 100 מ״מ = 3.94 צול, so 100 mm is close to 4 inch but 1.6 mm smaller.                                                                                                                                                                                                                                        |
| האם ״4 צול״ על צינור הוא הקוטר שמודדים בסרגל?     | A pipe's nominal size is a trade name and its measured outside diameter can differ. Read the maker's datasheet or measure the pipe. No pipe example until [SOURCE: a pipe maker's datasheet or the ת״י for that pipe type].                                                                                                                                                         |
| למה החור בקיר גדול מהצינור שעובר בו?              | There is clearance for a sleeve and for sealing, and the installer or the maker sets it. Link to the pillar where frozen sentence 5 lives; link it, never restate it. The AC job page already says the installer sets the diameter.                                                                                                                                                 |
| איך מודדים קוטר של צינור או של חור קיים?          | Measure the outside diameter with a calliper, or take the circumference ÷ π (3.14). Pure arithmetic, no product.                                                                                                                                                                                                                                                                    |
| מה עוד קובע את הקידוח, חוץ מהקוטר?                | Wall thickness and rebar, what is on the other side, and wet or dry drilling. In a bearing wall, the engineer decides. The ממ״ד limit (8 צול = 203.2 מ״מ) is restated from the live ממ״ד pages, with a link; the HFC specification's own word, אינץ׳, stays only inside a quote from it. The price sentence is used verbatim: ״מחיר לכל קידוח, ללא מינימום הזמנה — גם לקידוח בודד״. |

- **The one table:** caption, then columns and rows. All values are exact: for whole inches, a result written to 0.1 mm is the exact value, so nothing is rounded. Rows: 1, 2, 3, 4, 6, 8, 10 inch (the sizes in the query family). No "typical use" column: uses by size would need Q3 or a source.

> **המרת צול למילימטרים ולסנטימטרים — ערכים מדויקים, לפי צול אחד = 25.4 מ״מ**
>
> | צול | מ״מ   | ס״מ   |
> | --- | ----- | ----- |
> | 1   | 25.4  | 2.54  |
> | 2   | 50.8  | 5.08  |
> | 3   | 76.2  | 7.62  |
> | 4   | 101.6 | 10.16 |
> | 6   | 152.4 | 15.24 |
> | 8   | 203.2 | 20.32 |
> | 10  | 254.0 | 25.40 |

- **Facts that need a primary source:**
  - 1 inch = 25.4 mm. Opened 13/11/2026: NIST, Office of Weights and Measures, "SI Units – Length", https://www.nist.gov/pml/owm/si-units-length. It says: "The value for the inch, derived from the value of the Yard effective July 1, 1959, is exactly equivalent to 25.4 mm." An Israeli or BIPM source may be preferred; NIST is the one opened.
  - ״צול״ = ״אינץ׳״ — `[SOURCE: צול = אינץ׳]` as above; required before drafting.
  - Nominal pipe size versus measured diameter — [SOURCE] as above.
  - The ממ״ד 8-inch limit is already sourced on the live ממ״ד pages (HFC specification, s. 10.1.2). Restate it; do not re-derive it.
- **FAQ:**

| Question (Hebrew)                  | Answer note                                                                                               |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------- |
| האם צול ואינץ׳ הם אותה יחידת מידה? | Yes, one unit `[SOURCE: צול = אינץ׳]`.                                                                    |
| כמה זה 6 צול במ״מ?                 | 152.4 mm (15.24 cm).                                                                                      |
| כמה צול הם 100 מ״מ?                | 3.94 inch, 1.6 mm short of 4 inch. That matters when a pipe has to fit closely.                           |
| כמה זה 8 צול בס״מ?                 | 20.32 cm. HFC caps a passage in an existing ממ״ד at 8 inches; link the ממ״ד guide with its owned wording. |

- **In-copy links to commercial pages:** קידוח בטון ביהלום → `/services/core-drilling/` · קידוח בטון למזגן → `/services/core-drilling/air-conditioner/` · קידוח חור למייבש כביסה → `/services/core-drilling/dryer-vent/` · קידוח חור לקולט אדים → `/services/core-drilling/range-hood/` · האם מותר לקדוח בקיר ממ״ד → `/guides/mamad-drilling/` · קידוח יבש או רטוב → `/guides/wet-vs-dry-drilling/`.
- **`relatedServices`:** `core-drilling`.
- **Owner input needed:** none to publish. Q3 (the bits and the maximum depth) stays open for the job page.

---

### 7.7 הוספת מעלית לבניין קיים — מה צריך, ומי מחליט? — `/guides/elevator-existing-building/`

- **Type:** checklist (legal + process).
- **Gate:** cleared for drafting. Land Law s. 59ו was read at source on 13/11/2026 (below). Re-check it on Nevo on the publication day. The guide follows the legal-content policy: each rule with its conditions, who decides, the official link, and the ״מידע כללי ולא ייעוץ משפטי, נכון ל-dd/mm/yyyy״ line. Whole-project prices are not targeted (keyword-map §8.5). **Ships in one deploy with the elevator-shaft job page** (מתוכנן, §6.3), linked both ways; that page names only the three methods on record, and Q4 adds methods — not blocking. Until then it is named in notes only, never linked.
- **Owned query** (reserved in keyword-map §8.2, except מעלית בבניין ישן, which is only in keyword-universe; add it to the §8.2 row in the same edit that sets the slug): הוספת מעלית לבניין קיים · התקנת מעלית בבניין קיים / ישן / משותף · מעלית בבניין ישן · מעלית חיצונית לבניין ישן. Leave these untargeted:
  - מעלית ללא פיר — a product question;
  - הוספת מעלית לבית פרטי — s. 59ו is about shared buildings;
  - every price form (§8.5).
- **Why it can earn a citation:** AI probe #18 (איך מוסיפים מעלית לבניין קיים?) has no answering page. keyword-universe calls s. 59ו "the citable fact". For the trade term ניסור פיר מעלית, standard results were Tel Aviv licensing protocols, and the one competitor shaft page in the deep reads lists work stages with no legal content. This page joins the ועד הבית decision to the cutting work, which nobody in the research does.
- **Answer block — DRAFT** (58 words, numerals counted):

> **ש:** הוספת מעלית לבניין קיים — מה צריך, ומי מחליט?
> **ת:** בבית משותף מחליטים על מעלית באסיפה הכללית, בהחלטה של בעלי שני שלישים מהדירות, בשני תנאים שקובע סעיף 59ו לחוק המקרקעין: אפשר לקבל היתר בנייה, וההתקנה לא תפגע פגיעה מהותית בדירות האחרות, ברכוש המשותף או בחזות הבית. תקנון מוסכם יכול לקבוע אחרת. את ההיתר נותנת הוועדה המקומית, את מעבר הפיר קובע מהנדס קונסטרוקציה, ואנחנו מנסרים וקודחים לפי התוכנית החתומה.

Notes: every legal clause is from s. 59ו(א) and (ג) as read — owners of two-thirds of the apartments, not a majority of owners. "We cut only to a signed plan" is the site's existing rule for structural elements.

- **Outline:**

| H2 (Hebrew)                           | What it must say                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| מי מחליט אם מוסיפים מעלית לבית משותף? | s. 59ו(א): owners of two-thirds of the apartments, at the general assembly, in the common property, on two conditions; 59ו(ג): an agreed by-law can exclude the section. Quote the law with its link and date. [SOURCE: the notice and quorum rules for the general assembly, in the Land Law and the תקנון המצוי, before saying how the meeting is called.]                                                                                                |
| מה הוועדה המקומית בודקת?              | The permit under the Planning and Building Law, decided by the local committee. Say nothing about exemptions or building-line relief without [SOURCE: תקנות התכנון והבנייה (רישוי בנייה), התשע״ו–2016, and the סטייה ניכרת regulations, read at source].                                                                                                                                                                                                    |
| מי משלם על ההתקנה, ומי על התחזוקה?    | s. 59ו(ב): who carries installation (they may agree that only some of them pay); ground-floor owners do not, even if they voted for it; every owner shares upkeep and operation; shares follow floor area. Cost-sharing only — no figure, no project price.                                                                                                                                                                                                 |
| מה קורה כשבעל דירה מתנגד?             | s. 59ו(ד): the supervisor of land registration (המפקח) hears the dispute. He may cancel the decision, change it or set conditions on it, including compensation.                                                                                                                                                                                                                                                                                            |
| מה החלק של הניסור והקידוח בפרויקט?    | Short, and it hands off to the shaft page (anchor ניסור פיר מעלית, same deploy). One line each: an internal shaft needs an opening in every slab, a shaft beside the building needs openings to each landing; the signed structural plan comes first; not ours: the elevator, the shaft structure, its installation. Methods, steps and site logistics stay on the shaft page. The facade is common property: link the permit guide with its owned wording. |
| איך עובדים בבניין שגרים בו?           | Noise hours (link), and the stairwell and lift as common property, coordinated with ועד הבית (the live wall-removal wording). Collect the water and tell the neighbours in advance.                                                                                                                                                                                                                                                                         |

- **The one table:** "who decides what". Columns: question · who decides · the source. Every row is tied to a subsection of s. 59ו or to the site's engineering rule.

> **מעלית בבית משותף קיים — מי מחליט על מה**
>
> | שאלה                                                                    | מי מחליט                                                                                     | לפי מה                             |
> | ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ---------------------------------- |
> | האם להתקין מעלית ברכוש המשותף                                           | האסיפה הכללית — בעלי שני שלישים מהדירות                                                      | חוק המקרקעין, סעיף 59ו(א)          |
> | האם אפשר לקבל היתר בנייה                                                | הוועדה המקומית לתכנון ולבנייה                                                                | סעיף 59ו(א)(1) וחוק התכנון והבנייה |
> | האם ההתקנה פוגעת פגיעה מהותית בדירות האחרות, ברכוש המשותף או בחזות הבית | בעלי הדירות כשהם מחליטים; במחלוקת — המפקח על רישום המקרקעין                                  | סעיף 59ו(א)(2) ו-59ו(ד)            |
> | מי נושא בהוצאות ההתקנה                                                  | בעלי הדירות שהחליטו על ההתקנה, ורשאים להסכים שרק חלקם ישאו בהן; בעלי הדירות בקומת הקרקע — לא | סעיף 59ו(ב)(1)–(2)                 |
> | מי משתתף בהחזקה ובהפעלה                                                 | כל בעלי הדירות                                                                               | סעיף 59ו(ב)(3)                     |
> | איך מתחלקים התשלומים                                                    | לפי שטח הרצפה של כל דירה, ביחס לשטח הדירות שבעליהן משלמים                                    | סעיף 59ו(ב)(4)                     |
> | תקנון מוסכם שקבע אחרת                                                   | הוראות התקנון המוסכם                                                                         | סעיף 59ו(ג)                        |
> | איך הפיר עובר בתקרות ובקירות                                            | מהנדס קונסטרוקציה, בתוכנית חתומה                                                             | —                                  |
> | הניסור והקידוח                                                          | אנחנו, לפי התוכנית החתומה בלבד                                                               | —                                  |

- **Facts that need a primary source:**
  - **Land Law s. 59ו — read at source.** חוק המקרקעין, התשכ״ט–1969, s. 59ו ״התקנת מעלית״, https://www.nevo.co.il/law_html/law00/72897.htm. The page shows ״נוסח עדכני נכון ליום: 08-07-2024״; read 13/11/2026. The text read, verbatim from (א): ״בעלי דירות שבבעלותם שני שלישים מהדירות בבית המשותף, רשאים להחליט באסיפה הכללית על התקנת מעלית ברכוש המשותף, אם נתקיימו תנאים אלה: (1) ניתן לקבל היתר בניה להתקנת המעלית לפי חוק התכנון והבנייה; (2) ניתן להתקין את המעלית באופן שלא יהיה בו כדי לגרום פגיעה מהותית בדירות האחרות או בחלקן, ברכוש המשותף או בחזות הבית.״ Subsections (ב)–(ד) were read in the same session and are summarised in the table above.
  - The general-assembly procedure, and any permit track for an elevator — [SOURCE] as in the outline.
  - Elevator safety and inspection rules are outside this page and are not written.
- **FAQ:**

| Question (Hebrew)                           | Answer note                                                                                                                                        |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| האם בעלי הדירות בקומת הקרקע משתתפים בתשלום? | Not in installation, even if they voted for it (59ו(ב)(2)). Yes in upkeep and operation (59ו(ב)(3)).                                               |
| מספיק רוב רגיל באסיפה כדי להתקין מעלית?     | No: owners of two-thirds of the apartments, and both conditions must hold — unless an agreed by-law says otherwise (59ו(ג)).                       |
| מי מכריע במחלוקת על המעלית?                 | The supervisor of land registration, who may cancel, change or condition the decision, including compensation (59ו(ד)).                            |
| האם בטון פלוס מתקינה את המעלית?             | No. The elevator and its installation belong to the elevator contractor; בטון פלוס cuts and drills to the plan (scope wording: owner input below). |

The shaft-engineer FAQ is left to the shaft page.

- **In-copy links to commercial pages:** ניסור תקרת בטון → `/services/floor-ceiling-sawing/` · ניסור בכבל יהלום → `/services/wire-saw/` · קידוח בטון ביהלום → `/services/core-drilling/` · פתיחת פתח בקיר בטון → `/services/wall-sawing/` · מתי צריך אישור קונסטרוקטור → `/guides/engineer-approval/` · עד איזו שעה מותר לקדוח → `/guides/noise-hours/` · פתיחת חלון או דלת בקיר חיצוני בבניין משותף → `/guides/exterior-wall-permit/` (quotes a live H2) · ניסור פיר מעלית → `/services/floor-ceiling-sawing/elevator-shaft/` (מתוכנן; added in the shared deploy's commit, and it links back with הוספת מעלית לבניין קיים). Headings here never use the shaft wording.
- **`relatedServices`:** `floor-ceiling-sawing`, `wire-saw`, `wall-sawing`.
- **Owner input needed:**
  - which parts of an elevator project he does — openings through the slabs for an internal shaft, openings to connect a shaft beside the building, pilot or anchor holes (this also settles the FAQ's scope wording);
  - whether he works for the ועד הבית, the elevator contractor, or both (sets the B2B tone);
  - Q4 — adds methods beyond wall saw, wire saw and core drilling; not blocking.

---

### 7.8 כמה שוקל קיר בטון? משקל בטון לפי עובי — `/guides/concrete-wall-weight/`

- **Type:** reference (a static table, not a calculator).
- **Gate:** **a cited density.** The value belongs to the Israeli loads standard, ת״י 412 חלק 1.2 (2023), ״עומסים במבנים: עומסים כלליים — צפיפויות, משקל עצמי ועומסים אופייניים בבניינים״.
  - The Standards Institution page (https://www.sii.org.il/he/lobby/standardization/standard-page/?id=1536, opened 13/11/2026) confirms the standard gives nominal densities for specific building materials.
  - The same page confirms the standard was published in רשומות on 05/07/2023, and that after three years of overlap only part 1.2 is in force. That is the case since 05/07/2026.
  - The value itself is only in the paid text. No ministry or standards page that states it could be opened.

  So the density is `[SOURCE]` (below).

- **Owned query** (move from keyword-map §8.3 to §8.2 before drafting): כמה שוקל קוב בטון · מחשבון משקל בטון, plus כמה שוקל קיר בטון. That last phrase has no demand note in keyword-universe, so it is the title's wording, not a measured target.
- **Why it can earn a citation:** keyword-universe records "two competitors run a calculator". In the deep reads, one competitor states two different densities for concrete, on two of its own pages. A page that gives the standard's value, names its edition and shows the arithmetic is the opening. No other site is named in the copy.
- **Answer block — DRAFT** (55 words, numerals counted; it can ship before the value is read, with no density figure):

> **ש:** כמה שוקל קיר בטון?
> **ת:** קיר בטון שוקל את הנפח שלו כפול צפיפות הבטון: מכפילים אורך, גובה ועובי במטרים ומקבלים מטרים מעוקבים, ואת הצפיפויות הנומינליות של חומרי בנייה נותן התקן הישראלי לעומסים במבנים, ת״י 412 חלק 1.2. המשקל עולה ביחס ישר לעובי, ולכן קיר עבה פי שניים שוקל פי שניים. המשקל קובע לכמה חלקים מנסרים את הקיר ואיך מוציאים אותם.

Notes: the SII page (re-opened 13/11/2026) confirms only that the standard gives nominal densities for specific building materials, not that it names reinforced concrete, so the block says ״חומרי בנייה״. Name בטון מזוין only after its row is read — in this block, the cubic-metre H2 and the table caption — and add the FAQ «כמה שוקל קוב בטון מזוין?» then. Once read, the second sentence gains the value with its unit. `[SOURCE: ת״י 412 חלק 1.2, the density table — buy and read it, or have a structural engineer quote it.]`

- **Outline:**

| H2 (Hebrew)                                 | What it must say                                                                                                                                                                                                                                                                                              |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| איך מחשבים כמה שוקל קיר בטון?               | Volume × density, shown in words; one worked example in letters (length × height × thickness). Numbers come only with the cited value.                                                                                                                                                                        |
| כמה שוקל קוב בטון?                          | The nominal density from ת״י 412 חלק 1.2, with its edition (בטון מזוין named only once its row is read). Why real concrete varies (aggregate, rebar) [SOURCE same]. Never a value from a competitor.                                                                                                          |
| למה המשקל חשוב כשמנסרים פתח או מורידים קיר? | Pieces are sized for the way out: stairs, a cart, or the lift within the load posted in it. Out through a window or balcony only by a lift coordinated with a lifting contractor. Nothing is thrown from the facade. All of this is live wording on the wall-removal and window pages, restated consistently. |
| לכמה חלקים חותכים קיר, ומי מחליט?           | The division is planned before the first cut (live on sawing-vs-demolition). Heavy members are supported before they are released (wire-saw substance).                                                                                                                                                       |
| האם בלוקים שוקלים פחות מבטון?               | Qualitative only: it depends on the block type [SOURCE: the block standard or a maker's datasheet]. Link 7.9 once it is live; until then name it as plain text (מתוכנן).                                                                                                                                      |
| איך המשקל נכנס להצעת המחיר?                 | Removal is not included on every job — it is set in the quote — and crane lifting is priced separately (live `/pricing/` wording). No figure.                                                                                                                                                                 |

- **The one table:** caption, columns and rows below. Rows = one per wall thickness (owner input below). Every value is computed only after the density is read; until then the table is not built.

> **משקל קיר בטון לכל מ״ר של קיר, לפי עובי**
>
> | עובי הקיר (ס״מ) | נפח לכל מ״ר של קיר (מ״ק) | משקל לכל מ״ר של קיר (ק״ג) |
> | --------------- | ------------------------ | ------------------------- |

- **Facts that need a primary source:**
  - the density of reinforced concrete, and of plain concrete if shown — ת״י 412 חלק 1.2 [SOURCE];
  - block densities — [SOURCE: the block standard or a maker's datasheet];
  - the posted lift load is already live copy (״בלי לחרוג מהעומס שרשום בה״) — restate it, add nothing.
- **FAQ:**

| Question (Hebrew)                           | Answer note                                                                                                                                            |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| כמה שוקלת ליבת קידוח?                       | A cylinder: the circle's area × the wall thickness × density. Large diameters are heavy, and we take the core out under control (live wet-vs-dry FAQ). |
| אפשר להוציא את חלקי הבטון במעלית של הבניין? | Only within the load posted in the lift, coordinated with ועד הבית (live wall-removal).                                                                |
| מי מתאם מנוף כשהחלקים כבדים?                | Coordinated in advance, usually by the contractor or a lifting contractor (live wire-saw).                                                             |

- **In-copy links to commercial pages:** הורדת קיר בטון בדירה → `/services/demolition/wall-removal/` · פתיחת דלת בקיר בטון → `/services/wall-sawing/door-opening/` · ניסור בכבל יהלום → `/services/wire-saw/` · ניסור תקרת בטון → `/services/floor-ceiling-sawing/` · מה משפיע על מחיר ניסור בטון → `/pricing/`.
- **`relatedServices`:** `demolition`, `wire-saw`, `wall-sawing`.
- **Owner input needed:** `[OWNER: the wall thicknesses he meets most in apartments]` for the table rows. The density is a source task, not an owner question.

---

### 7.9 איך יודעים אם הקיר בטון או בלוקים? — `/guides/concrete-or-block-wall/`

- **Type:** troubleshooting / how to tell.
- **Gate:** none recorded. Block walls are a confirmed job (Q5, 2026-10-25). Headings here never take the block-wall job wording, split in keyword-map §8.3 into two rows: פתיחת דלת / חלון בקיר בלוקים · פתח בקיר בלוקים → the planned block-wall opening page `/services/wall-sawing/block-wall-opening/` (מתוכנן); שבירת / הריסת / פירוק קיר בלוקים → `/services/demolition/wall-removal/` (after the owner approves its block-wall section and answer-block change together). The bare phrase קיר בלוקים is also reserved, so no heading uses it.
- **Owned query** (new row in keyword-map §8.2 before drafting): איך יודעים אם קיר בטון או בלוקים · איך לזהות קיר בטון. Medium demand, unowned today. 7.9 alone owns it; the block-wall opening page keeps an opening-only table and one plain-text pointer here.
- **Why it can earn a citation:** the question is unowned, and the search sweep did not probe it. The one competitor block page in the deep reads is a job page with prices, not this question. The guide feeds the block-wall cluster, whose price forms are strong. It must not repeat the bearing-versus-partition table, which `/guides/opening-and-stability/` already owns.
- **Answer block — DRAFT** (59 words):

> **ש:** איך יודעים אם הקיר בטון או בלוקים?
> **ת:** הדרך הראשונה לדעת אם קיר עשוי בטון או בלוקים היא תוכניות הבניין שבתיק הבניין, וכשאין תוכנית — בדיקה של מהנדס, שלעיתים מורה לחשוף קטע קטן מהקיר כדי לראות את החומר, את העובי ואת הזיון. אחרי טיח וצבע, קיר בטון וקיר בלוקים נראים אותו דבר, וסימנים בשטח הם רמז בלבד. וגם כשיודעים את החומר, הוא לבדו לא אומר אם הקיר נושא.

Notes: every clause restates live copy — opening-and-stability (walls look the same after plaster and paint; thickness is only a hint), wall-removal (the engineer may order a small section exposed), the range-hood FAQ (a bearing or stiffening block wall, or one in doubt, is drilled on an engineer's instruction). The answer body, not a heading, may say קיר בלוקים.

- **Outline:**

| H2 (Hebrew)                            | What it must say                                                                                                                                                                                                                                                                                                                                                                           |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| למה זה משנה אם הקיר בטון או בלוקים?    | The method (wet or dry drilling; sawing or breaking), the finish, and what drives the price. Link wet-vs-dry and sawing-vs-demolition.                                                                                                                                                                                                                                                     |
| איפה בתוכניות רואים ממה הקיר בנוי?     | The plans in the building file. Link 7.10 once it is live; until then link opening-and-stability. What the plans show: owner input below.                                                                                                                                                                                                                                                  |
| אילו סימנים בשטח מכוונים, ואילו מטעים? | Plaster hides the material, and thickness is a hint, not proof (live; restate it consistently). The field signs: owner input below. No do-it-yourself test drilling: DIY is on the Avoid list.                                                                                                                                                                                             |
| האם בלוקים פוטרים מבדיקת מהנדס?        | Not by themselves (the live split): a bearing or stiffening wall of any material — only by a signed plan; a concrete partition — only after an engineer confirms in writing that it is not bearing; a block partition that is clearly not bearing — no engineer, and when in doubt an engineer decides, in writing. For the bearing question, link with the anchor איך יודעים אם קיר תומך. |
| מה עושים כשאין תוכנית ואין ודאות?      | An engineer checks on site and may order a small section exposed. Until he gives a written determination the wall counts as bearing, and no cut begins (live wall-removal).                                                                                                                                                                                                                |
| מה לשלוח לנו לפני שמגיעים?             | Wall type if known, thickness, a photo, the floor, and what has to pass through — the live job checklists. The drilling price sentence verbatim. Do not restate frozen sentence 1; link the guide that carries it.                                                                                                                                                                         |

- **The one table:** what changes in the work, concrete against block. Every cell is live copy, restated. These shared block facts live here; the door and wall-removal job sections point to 7.9 instead of repeating them.

> **בטון מזוין או בלוקים — מה משתנה בעבודה**
>
> | נושא              | בטון מזוין                                                                              | בלוקים                                                                                                     |
> | ----------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
> | קידוח             | לרוב רטוב — מים מקררים את כוס היהלום וקושרים את האבק                                    | לעיתים אפשר לקדוח יבש, עם שאיבת אבק, בלי מים                                                               |
> | ניסור או שבירה    | ניסור יהלום נותן קו ישר ומשאיר את שאר הקיר שלם                                          | בהלימה בלוקים מתפוררים בצורה לא צפויה; בקיר דק בלי דרישת גימור מסתפקים לפעמים בפטישון קטן                  |
> | מה יש בתוך הקיר   | רשת זיון, ולפעמים זיון מרוכז סביב פתחים                                                 | גם במחיצה דקה עוברים לעיתים צנרת וחשמל                                                                     |
> | מתי צריך מהנדס    | מחיצת בטון — אחרי שמהנדס אישר בכתב שאינה נושאת; קיר נושא או מקשיח — רק לפי תוכנית חתומה | מחיצה שברור שאינה נושאת — בלי מהנדס, וכשיש ספק — מהנדס מכריע בכתב; קיר נושא או מקשיח — רק לפי תוכנית חתומה |
> | מה משפיע על המחיר | עובי הקיר וצפיפות הזיון                                                                 | סוג הקיר ועוביו                                                                                            |

- **Facts that need a primary source:** none legal. Nothing here comes from a competitor. The engineer row follows D9.
- **FAQ:**

| Question (Hebrew)               | Answer note                                                                                                                                                                      |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| אפשר לקדוח יבש בבלוקים?         | Often yes, with dust extraction (live wet-vs-dry and range-hood).                                                                                                                |
| קיר דק הוא תמיד מחיצה מבלוקים?  | No. Thin cast-concrete partitions exist, and stiffening walls can hide inside a cupboard (live opening-and-stability).                                                           |
| תמונה של הקיר מספיקה כדי לדעת?  | A photo helps us prepare; whether the wall is bearing is decided by the plan or the engineer. Link sawing-vs-demolition, which carries the WhatsApp offer, without restating it. |
| יש הבדל במחיר בין בטון לבלוקים? | The drivers only (thickness, rebar density, access). Drilling: ״מחיר לכל קידוח, ללא מינימום הזמנה — גם לקידוח בודד״. No figure; link `/pricing/`.                                |

- **In-copy links to commercial pages:** פתיחת דלת בקיר בטון → `/services/wall-sawing/door-opening/` · פתיחת חלון בקיר בטון → `/services/wall-sawing/window-opening/` · הורדת קיר בטון בדירה → `/services/demolition/wall-removal/` · קידוח חור לקולט אדים → `/services/core-drilling/range-hood/` · קידוח יבש או רטוב → `/guides/wet-vs-dry-drilling/` · ניסור בטון או הריסה → `/guides/sawing-vs-demolition/` · איך יודעים אם קיר תומך → `/guides/opening-and-stability/`. When the block-wall opening page ships (מתוכנן), link it with פתח בקיר בלוקים in the same commit; it links back with this guide's wording.
- **`relatedServices`:** `wall-sawing`, `core-drilling`, `demolition`.
- **Owner input needed:**
  - the field signs he uses, and whether the plans he works from mark concrete and block walls;
  - `[OWNER: does a block partition ever need an engineer's written note before you cut it?]` (D9's one merged question).

---

### 7.10 מה זה תיק בניין, ואיך משיגים את תוכניות הדירה לפני פתיחת קיר? — `/guides/building-file/`

- **Type:** checklist.
- **Gate:** none from the owner. The per-city archive procedures stay **out**: appointment, fees, forms and the city's own system. keyword-universe reserves them as raw material for the Wave 3 city pages ("three city-specific procedures"). The guide names only the national route: the local planning committee, its website, and the national system. It is legal-adjacent content, so it carries the official link and the ״מידע כללי…נכון ל-…״ line.
- **Owned query** (new row in keyword-map §8.2 before drafting): מה זה תיק בניין · איתור תיק בניין לפי כתובת / גוש חלקה · איך משיגים תוכניות דירה · תוכנית קונסטרוקציה. Never תיק בניין + a city: that wording stays reserved for city pages.
- **Why it can earn a citation:** demand is strong for תיק בניין… and medium for איך משיגים תוכניות דירה, but the research calls it "navigational, low conversion". The sweep did not probe it. The official answers found are per-city municipal pages, so a national explainer that cites the government guide is the gap. Its commercial value is the links from it into the job pages.
- **Answer block — DRAFT** (60 words):

> **ש:** מה זה תיק בניין, ואיך משיגים את תוכניות הדירה?
> **ת:** תיק בניין הוא התיק שבו הוועדה המקומית לתכנון ולבנייה שומרת את מסמכי הרישוי של בניין — היתרי בנייה, בקשות להיתר, טופסי אכלוס ועוד. כיום רוב המסמכים פתוחים לעיון באתר הוועדה המקומית, לפי כתובת או גוש וחלקה, ובמרבית הוועדות נסרקו ההיתרים הישנים, ואפשר לבקש עותק סרוק. כשאין בתיק תוכנית קונסטרוקציה, שואלים את ועד הבית או את היזם, ובהיעדרה מזמינים מהנדס לבדיקה בשטח.

Notes: sentences 1–2 follow the gov.il guide below (p. 50; «ועוד» is kept because the source list is open). Sentence 3 restates live copy: engineer-approval names the ועד and the developer; opening-and-stability and wall-removal say that without a plan an engineer checks.

Notes, on who holds the file: following gov.il, this guide says הוועדה המקומית לתכנון ולבנייה. The three live sentences it sits beside say the local authority's archive: opening-and-stability ״בתיק הבניין שבארכיון ההנדסי של הרשות המקומית״, the wall-removal FAQ ״בארכיון הרשות המקומית״, engineer-approval ״מארכיון הרשות המקומית״. The guide's Hebrew does not change; the owner decides whether ״(הוועדה המקומית לתכנון ולבנייה)״ is added beside those sentences, never inside them.

- **Outline:**

| H2 (Hebrew)                                    | What it must say                                                                                                                                                                                                                                                        |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| מה זה תיק בניין, ומה יש בו?                    | Permits, permit applications, occupancy forms and more, held by the local committee. Most are now on the committee's site and open to the public (gov.il guide).                                                                                                        |
| איך מוצאים את התיק לפי כתובת או לפי גוש וחלקה? | The local committee's website and the national רישוי זמין system: search by address, block and parcel (גוש וחלקה), or even the owner's name. In most committees old permits were scanned, and a scanned copy can be asked for by email. No city's steps, fees or forms. |
| האם יש בתיק תוכנית קונסטרוקציה?                | Not always (the live wall-removal logic). [SOURCE: what a permit file must contain — תקנות התכנון והבנייה (רישוי בנייה), התשע״ו–2016] before saying anything firmer than "not always".                                                                                  |
| ממי עוד אפשר לבקש תוכניות?                     | The ועד הבית and the developer (live engineer-approval). For consent in a shared building, link the permit guide; do not answer that here.                                                                                                                              |
| מה עושים כשאין תוכניות בכלל?                   | An engineer checks on site and may order a small section exposed. The wall counts as bearing until he gives a written determination (live).                                                                                                                             |
| מה המהנדס צריך מהתיק, ומה אנחנו צריכים?        | The engineer decides from the plans. We cut any bearing element only to his signed plan or written instruction. Link engineer-approval, and never restate its frozen sentence 3.                                                                                        |

- **The one table:** which document, what it tells you, where to look, what to do if it is missing.

> **איזה מסמך מחפשים לפני פתיחת קיר — ואיפה**
>
> | מסמך                            | מה הוא אומר לכם                       | איפה מחפשים                         | אם אין                                      |
> | ------------------------------- | ------------------------------------- | ----------------------------------- | ------------------------------------------- |
> | היתר הבנייה ותוכנית ההיתר       | מה אושר לבנות                         | תיק הבניין, באתר הוועדה המקומית     | מהנדס בודק בשטח                             |
> | טופס אכלוס                      | מסמך מתוך התיק; אינו אומר אם קיר נושא | תיק הבניין                          | —                                           |
> | תוכנית קונסטרוקציה              | אילו קירות ותקרות נושאים, ומה הזיון   | תיק הבניין — לא תמיד; הוועד או היזם | בדיקת מהנדס, ולעיתים חשיפה של קטע קטן מהקיר |
> | התוכניות המקוריות של הבניין     | חלוקת הדירה כפי שתוכננה               | הוועד, היזם                         | —                                           |
> | קביעה בכתב של מהנדס קונסטרוקציה | אם מותר לפתוח, היכן ובאיזה גודל       | המהנדס שהזמנתם                      | בלעדיה לא מנסרים באלמנט נושא                |

- **Facts that need a primary source:**
  - **The building file — read at source.** gov.il, ״תכנון ובנייה לפי תיקון 34 לחוק רישוי עסקים — מדריך לעוסקים ברישוי עסקים ולמהנדסי וועדות מקומיות״ (May 2023, written with the Planning Administration), p. 50, https://www.gov.il/BlobFolder/dynamiccollectorresultitem/01-08-2023/he/constuction.pdf, read 13/11/2026. Verbatim: ״כיום רוב המסמכים שבעבר היה ניתן לאתר בתיק הבניין בארכיב הוועדה (כגון היתרי בנייה, בקשות להיתר, טופסי אכלוס ועוד) מצויים באתר הוועדה המקומית, זמינים ונגישים לעיון הציבור.״ The same page names רישוי זמין, search by גוש/חלקה, address or owner's name, and ״במרבית הוועדות המקומיות נסרקו מסמכי ההיתרים הישנים… או לחלופין לבקש עותק סרוק בדוא״ל״.
  - What a permit file must contain, and the exact meaning of each form — [SOURCE: the רישוי בנייה regulations on Nevo].
  - A row on the zoning plan (תב״ע) only after [SOURCE: the Planning Administration's plan-search page].
- **FAQ:**

| Question (Hebrew)                     | Answer note                                                                                                                                                                                                                       |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| מי יכול לעיין בתיק בניין?             | Most documents are open to public viewing (gov.il guide).                                                                                                                                                                         |
| אפשר למצוא את התיק לפי גוש וחלקה?     | Yes — by address, by block and parcel, and sometimes by the owner's name (gov.il guide).                                                                                                                                          |
| מה עושים אם ההיתר ישן ולא מופיע באתר? | In most committees old permits were scanned; ask the committee for a scanned copy by email. No per-city steps.                                                                                                                    |
| אפשר לפתוח פתח בלי תוכנית?            | Link engineer-approval, where frozen sentence 3 gives the partition rule; do not restate it. A concrete partition: only after an engineer confirms in writing that it is not bearing. A bearing element: only with a signed plan. |

- **In-copy links to commercial pages:** הורדת קיר בטון בדירה → `/services/demolition/wall-removal/` · פתיחת דלת בקיר בטון → `/services/wall-sawing/door-opening/` · פתיחת חלון בקיר בטון → `/services/wall-sawing/window-opening/` · מתי צריך אישור קונסטרוקטור → `/guides/engineer-approval/` · איך יודעים אם קיר תומך → `/guides/opening-and-stability/` · פתיחת חלון בקיר חיצוני היתר → `/guides/exterior-wall-permit/`.
- **`relatedServices`:** `wall-sawing`, `demolition`.
- **Owner input needed:** none to publish.

**Common to 7.6–7.10.** The 7.0 rules apply (900-word floor, one answer block first, question-form H2s, one table, 3–5 FAQs, sources where a rule is stated, two image slots). In addition, each guide:

- gets its own §8 row before drafting;
- adds its line to `public/llms.txt` by hand;
- plans `lead` + a `mid` reuse in `content/images/plan.json` (CLAUDE.md §15). `gates.minPerContentPage` reads 0 in the manifest today; once it is 2, a guide cannot ship before its images are approved.

---

### 7.11 The seasonal calendar

**What this calendar is, and is not.** `docs/keyword-universe.md` records **no seasonal demand**: a search of the file for season, summer, winter, Pesach, holidays or months finds nothing. The only seasonal reasoning in the repo is in the register's own comments in `content/live/_campaigns.mjs`, for example "After the Tishrei holidays the renovation season restarts". So the table below is a **publishing rhythm**: it ties new pages and refreshes to the bar windows the owner already approved. It is **not a demand forecast**, and no month is claimed to have more searches than another.

**How the bar behaves.** The windows below were approved 2026-10-12, fingerprint `27c8a0cb72c2`. They cannot change without a new owner approval.

- A quiet day silences every line; Shabbat and chag silence the seasonal lines (the fleet calendar, `content/live/_calendar.json`, which covers through 31/12/2027).
- Outside a window only the evergreen line runs, and only on wide screens. `lib/live/live-core.css` opens the bar on narrow screens "only while a seasonal, safety or wartime line is live", so **phones see no bar at all in a gap**.
- The evergreen line, exact: ״שלחו תמונה של הקיר ב{whatsapp:וואטסאפ} ונגיד אם זה ניסור, הריסה, או קודם מהנדס״.
- The wartime line, only in the fleet switch's `reduced` mode: ״פועלים בכפוף להנחיות פיקוד העורף״.
- Every ממ״ד page is a calm page, so no seasonal line points at one.

| Month    | Bar window that runs (id · dates, Israel time · exact line · link label → target)                                                                                                           | Silenced inside the month (fleet calendar)                                                                                                                                                                                                                                                                 | Publish or refresh, proposed (pages from §6 and §7)                                                                                                                                                                                                                                                                                                                                                                                            |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dec 2026 | **Gap.** `after-chagim-2026` (18/10/2026 08:00 → 29/11/2026 00:00, the only window with a card) has just ended. Nothing seasonal runs until 28/02/2027 08:00.                               | Shabbatot only; no chag or quiet day until 21/04/2027                                                                                                                                                                                                                                                      | Publish **7.9** (concrete or block) and **7.10** (building file). Neither has an owner gate; both need their §8 rows. They support the evergreen ask (a photo of the wall) and the plan-first line. The stair-opening page (§6.3, the first floor-ceiling brief to ship) once its two owner answers are in. If approved, a proposed winter line runs (below).                                                                                  |
| Jan 2027 | Gap continues                                                                                                                                                                               | Shabbatot                                                                                                                                                                                                                                                                                                  | Publish **7.6** (inch table) only after the צול source is cited and the §8.2 re-point is made. Publish **7.7** (elevator) **together with** the elevator-shaft job page (§6.3), linked both ways, after a same-day re-check of s. 59ו on Nevo; Q4 adds methods — not blocking. The connect-new-mamad page (§6.1) with its dated status block, re-read on the deploy day (Reshumot, the HFC article); a calm page, so no bar line points at it. |
| Feb 2027 | Gap until 28/02/2027 08:00, then `pre-pesach-2027` opens                                                                                                                                    | Shabbatot                                                                                                                                                                                                                                                                                                  | Before 28/02: **7.1** (preparing an apartment, which also covers noise, dust and water) and **7.2** (choosing a contractor). Refresh `/guides/engineer-approval/`, because the pre-Pesach line links there. Re-read the noise by-laws on `/guides/noise-hours/`.                                                                                                                                                                               |
| Mar 2027 | `pre-pesach-2027` · 28/02/2027 08:00 → 21/04/2027 12:00 · ״שיפוץ לפני פסח? תיאום מראש חוסך תלונות״ · למדריך → `/guides/engineer-approval/`                                                  | Shabbatot                                                                                                                                                                                                                                                                                                  | Get the drilling pages ready for the AC window: re-check the AC, dryer-vent and range-hood job pages, and publish **7.3** (rebar, pipe or cable in the cut). Publish the 4-inch job page only if Q3 is answered, linked both ways with 7.6.                                                                                                                                                                                                    |
| Apr 2027 | `pre-pesach-2027` until 21/04/2027 12:00 · **gap** 21/04 12:00 → 29/04 08:00 (Pesach) · `ac-season-2027` from 29/04/2027 08:00                                                              | chag 21/04 17:54 → 22/04 20:23 (פסח א׳); chag 27/04 17:58 → 28/04 20:28 (פסח ז׳)                                                                                                                                                                                                                           | No launch in Pesach week.                                                                                                                                                                                                                                                                                                                                                                                                                      |
| May 2027 | `ac-season-2027` · 29/04/2027 08:00 → 01/08/2027 00:00 · ״מזגן חדש? אמרו לנו מה צריך לעבור בחור״ · פרטים → `/services/core-drilling/`                                                       | quiet 03/05 12:00 → 04/05 20:30 (יום הזיכרון לשואה ולגבורה); quiet 10/05 12:00 → 11/05 20:30 (יום הזיכרון לחללי מערכות ישראל)                                                                                                                                                                              | Optional register edit, needing approval: point this line at `/services/core-drilling/air-conditioner/` (below). The floor-and-ceiling drilling job page (S3) if ready; its scanning wording waits for Q5.                                                                                                                                                                                                                                     |
| Jun 2027 | `ac-season-2027` continues                                                                                                                                                                  | chag 10/06 18:26 → 12/06 21:00 (שבועות)                                                                                                                                                                                                                                                                    | Publish **7.8** (concrete weight) once the density is read, and **7.4** (disc or wire). Neither has a season.                                                                                                                                                                                                                                                                                                                                  |
| Jul 2027 | `ac-season-2027` until 01/08/2027 00:00                                                                                                                                                     | Shabbatot                                                                                                                                                                                                                                                                                                  | The block-wall opening page (§6.1, `/services/wall-sawing/block-wall-opening/`), linked both ways with 7.9.                                                                                                                                                                                                                                                                                                                                    |
| Aug 2027 | **Gap** 01/08 00:00 → 15/08 08:00 · `before-chagim-2027` from 15/08/2027 08:00 · ״לפני החגים: תוכנית קודם, ניסור לפיה״ · למדריך → `/guides/opening-and-stability/`                          | quiet 11/08 12:00 → 12/08 20:27 (תשעה באב)                                                                                                                                                                                                                                                                 | Before 15/08: refresh `/guides/opening-and-stability/` (this line's target) and link it to 7.9 and 7.10. Never add a link inside its frozen sentence 7.                                                                                                                                                                                                                                                                                        |
| Sep 2027 | `before-chagim-2027` until 01/10/2027 12:00                                                                                                                                                 | Shabbatot                                                                                                                                                                                                                                                                                                  | Re-check the door, window and wall-removal job pages. Bump `dateModified` only when the text actually changes. Publish **7.5** (cracks after a renovation or near an opening).                                                                                                                                                                                                                                                                 |
| Oct 2027 | **Gap** 01/10 12:00 → 26/10 08:00 (the Tishrei holidays) · `after-chagim-2027` from 26/10/2027 08:00 · ״ניסור בטון או הריסה — מה מתאים לפתח שלי?״ · מדריך → `/guides/sawing-vs-demolition/` | chag 01/10 17:06 → 03/10 19:30 (ראש השנה); quiet 06/10 12:00 → 07/10 20:30 (7 באוקטובר); quiet 10/10 12:00 → 11/10 19:20 (יום כיפור); chag 15/10 16:48 → 16/10 19:14 (סוכות א׳); chag 22/10 16:41 → 23/10 19:07 (שמיני עצרת); quiet 24/10 12:00 → 25/10 20:30 (the 7 October and Iron Swords memorial day) | Use the holiday gap for the yearly legal re-check: noise-hours by-laws, the HFC links on both ממ״ד pages, exterior-wall-permit, s. 59ו in 7.7, and the ממ״ד temporary-order watch row (business-facts §I) with the connect-new-mamad status block. Refresh `/guides/sawing-vs-demolition/` before 26/10. Any guide from 7.1–7.10 that missed its slot ships here.                                                                              |
| Nov 2027 | `after-chagim-2027` until 28/11/2027 00:00                                                                                                                                                  | quiet 10/11 12:00 → 11/11 20:30 (יום הזיכרון ליצחק רבין)                                                                                                                                                                                                                                                   | **The register holds no window after 28/11/2027.** Draft the 2028 windows and get them approved before then; the weekly reminder flags the seasonal runway.                                                                                                                                                                                                                                                                                    |

The other §6 briefs get no month: service-balcony, anchor-holes, core-samples, for-installers, column-and-beam, foundations and stairs-removal ship when their own gates clear; sewer-point becomes a separate page only if he confirms channel cutting.

**The gaps, where no seasonal window runs:**

1. **29/11/2026 00:00 → 28/02/2027 08:00** — three months, the longest. Phones see no bar the whole time.
2. **21/04/2027 12:00 → 29/04/2027 08:00** — Pesach. The two chag days would silence a line anyway.
3. **01/08/2027 00:00 → 15/08/2027 08:00** — includes the Tisha B'Av quiet day.
4. **01/10/2027 12:00 → 26/10/2027 08:00** — the Tishrei holidays, left empty on purpose by the register.
5. From **28/11/2027 00:00** — no window at all until new ones are approved.

**Two proposed bar lines, for gap 1 only.** Both quote a sentence the site already shows. Both are ≤ 46 characters as read, and both link to the guide whose file holds the sentence, as the gate's `pageOfSource` rule requires. On 13/11/2026 both were run against the site's claim stems (`live.config.mjs`) and the fleet's (`lib/live/claims.mjs`, `findClaim`): zero hits. Neither carries ממ״ד wording, hours or days. Each needs the owner's approval and a new register fingerprint before the build accepts it. Dates in this period carry `+02:00`.

> **שורה א׳** — חלון ״winter-2026״, ‏29/11/2026 00:00 → 28/02/2027 08:00
> את תוכניות הבניין אפשר למצוא בתיק הבניין · מדריך → `/guides/opening-and-stability/`
> מקור: `lib/articles/opening-and-stability.ts` — ״את תוכניות הבניין אפשר למצוא בתיק הבניין שבארכיון ההנדסי של הרשות המקומית.״

> **שורה ב׳** — אותו חלון, או חציו השני
> ניסור יהלום מתאים גם לקיר בלוקים? · מדריך → `/guides/sawing-vs-demolition/`
> מקור: `lib/articles/sawing-vs-demolition.ts` — ״ניסור יהלום מתאים גם לקיר בלוקים?״ (FAQ question; its live answer opens ״כן, ולעיתים דווקא שם ההבדל בולט״)

Notes:

- Lengths: line A is 40 characters, 46 as read with its label; line B is 33 characters, 39 as read.
- The owner approves one line for the whole gap, or both with a split at 15/01/2027. The split date is arbitrary, since there is no demand data.
- If 7.10 ships first, a line quoted from 7.10 could replace A, but only after 7.10 is live and approved.
- Once a line is approved, its source sentence becomes frozen. Add any new link to 7.10 beside the opening-and-stability sentence, never inside it, and add both sentences to the frozen list in `docs/content-calendar.md`.
- If the approval and the deploy land after 29/11/2026, the window simply starts at the deploy.

**Optional register edits (no new wording; each needs the owner's approval):**

- **The AC line's link.** `ac-season-2027` links to the pillar, `/services/core-drilling/`. The AC job page went live after the 2026-10-12 approval. The line quotes `lib/site.ts`, for which `pageOfSource` returns null, so the gate accepts `/services/core-drilling/air-conditioner/` as the target. That page does not show the quoted sentence, though. If the link moves, add a quote from the target page to that window's `source`: `lib/jobs/air-conditioner.ts — ״ציינו את הקוטר כשאתם פונים אלינו״`. The sentence is in that file, and `pageOfSource` returns null for `lib/jobs`, so the gate still passes.
- **The pre-Pesach line stays on engineer-approval.** It quotes a sentence from `/guides/engineer-approval/`, so the gate keeps its link there. Moving it to `/guides/noise-hours/` would need a different source sentence from that guide.
- **The updates strip.** It has been hidden since 31/10/2026 and announces none of the pages that went live on 27/10/2026. A real new item announcing the new guides would need its own approval (business-facts §G).

#### Owner re-read and approvals for 7.6–7.11

- **Bylines.** Each of the five guides needs its own `ownerApproved` and §J row before it shows ״מאת אור שוורץ״ (7.0 rules).
- **Inbound links change signed pages:**
  - for 7.6: the core-drilling pillar and the AC, dryer-vent and range-hood job pages;
  - for 7.7: the floor-ceiling-sawing and wire-saw pillars (the shaft page is new and ships with it);
  - for 7.8: wall-removal, door-opening and the sawing-vs-demolition FAQ on cut pieces;
  - for 7.9: range-hood, wet-vs-dry-drilling, sawing-vs-demolition and opening-and-stability;
  - for 7.10: opening-and-stability (beside its building-file sentence, not inside it), the wall-removal FAQ on missing plans, and the engineer-approval checklist.

  Each is a wording change on a page he signed and goes on his re-read list.

- **Who holds the building file (7.10).** He decides whether ״(הוועדה המקומית לתכנון ולבנייה)״ is added beside the three live archive sentences quoted in the 7.10 note, never inside them.
- **Register changes.** Any new bar line, a changed link target or an updates item needs a new approval on the fleet sign-off page.

## 8. Internal linking — hub and spoke (Phase 4)

"Today" numbers are measured on the live build in `out/` (2026-10-29) by a link-graph script run for this plan (kept outside the repository). "In-body" = inside `<main>`, breadcrumbs left out unless a row says otherwise; "inbound" = other content pages linking from their body; header, footer and announcement bar are counted apart. Every "after" is an **estimate**: the links specified here plus four fixed elsewhere — the homepage core-service block (§5.3) and guides row (§5.4), each pillar's «איפה אנחנו עובדים?» row → `/service-areas/` (§6 A2) and its «מה משפיע על המחיר» closing sentence → `/pricing/` (§6 A3).

Every link keeps rules card B, C and A11: the anchor is the target's own wording — or, in an existing sentence whose words cannot change, its closest phrase — never the linking page's query and never a trade word such as «קידוח ליבה» for `/services/core-drilling/`; a planned page stays plain text, marked (מתוכנן), until its ship commit; no link inside a frozen sentence.

### 8.1 The model — two hubs, five pillars, the jobs, two shared targets

**Today, measured.** `/services/` links to all 5 pillars and all 7 jobs; each pillar links to all its jobs. Three gaps: the homepage body never links to `/services/` (the hub's only non-breadcrumb inbound links are `/about/` and `/contact/`); the 7 guides are in neither header nor footer, and four have no site-wide link at all; the two shared targets are under-linked.

**The model.** `/` links to both hubs, the 5 pillars and the top jobs and guides. Hub 1, `/services/`, links every pillar and every job under it; each pillar links its jobs — `wall-sawing` → `door-opening`, `window-opening`; `core-drilling` → `air-conditioner`, `mamad`, `dryer-vent`, `range-hood`; `demolition` → `wall-removal`; `floor-ceiling-sawing` and `wire-saw` none yet (§8.3). Hub 2, `/guides/`, links the 7 guides, each linked both ways with its pillars and jobs. Every money page and guide links the shared targets `/pricing/` (§8.5) and `/service-areas/` (§6 A2); `/faq/` is cross-silo support, not a silo.

**The edges, today and after.**

| Edge                                                                   | Today (measured)                      | After (estimated)                                       |
| ---------------------------------------------------------------------- | ------------------------------------- | ------------------------------------------------------- |
| Homepage → `/services/` (in-body)                                      | 0                                     | 1 — this section, below                                 |
| `/services/` → pillars and jobs · pillar → its jobs · job → its pillar | 5 + 7 · 7 of 7 · 4 links on every job | unchanged (pillar → jobs derived from `jobsForService`) |
| Job → sibling jobs under the same pillar                               | 13 of 14 possible links               | 14 of 14, derived (§8.2)                                |
| Guide → jobs, inside the copy                                          | 4 of 7 guides                         | 7 of 7 (§8.4)                                           |
| Guide → another guide, inside the copy                                 | 5 of 7 guides                         | 7 of 7 (§8.4)                                           |
| Guides that list `wire-saw` in `relatedServices`                       | 0                                     | 2 (§8.3)                                                |
| Pages that link to `/pricing/`                                         | 11                                    | 26 (§8.5)                                               |
| Pages that link to `/service-areas/`                                   | 1                                     | 6 (§6 A2)                                               |
| Footer → guides (on every page)                                        | 0                                     | 7 (§8.4)                                                |
| Links inside a sentence of pillar copy                                 | 0                                     | 16 (§8.6)                                               |

**Homepage → hub.** One text link under the «עבודות נפוצות» pills of `ServicesGrid`, in the homepage body:

> **כל שירותי הניסור והקידוח**

Target: `/services/` — the one hub anchor every section uses, a close form of its owned query «שירותי ניסור וקידוח בטון». §5.5 places it. Flag for §5: the homepage `ServicesGrid` H2 «שירותי ניסור וקידוח בטון» uses the hub's owned query as a heading on another URL.

### 8.2 Job pages — every sibling, from the registry

**Today, measured.** Each job page ends with «עבודות קשורות», 3 cards from its hand-set `relatedJobs`. 6 of 7 jobs link every sibling; `core-drilling/air-conditioner` misses `range-hood` (its `relatedJobs`: `mamad`, `dryer-vent`, cross-pillar `wall-sawing/window-opening`), and nothing in the registry prevents it.

**The change.**

1. **A sibling grid from the registry.** A helper next to `relatedJobsOf` in `lib/jobs/index.ts` returns `jobsForService(j.pillar)` minus the job — siblings named in `relatedJobs` first, then registry order — so it never misses a sibling and a new job appears on every sibling page with no edit.
2. **«עבודות קשורות» keeps the cross-pillar jobs only** (`relatedJobsOf(j)` minus same-pillar jobs); the `relatedJobs` data stays as it is. On `mamad`, `dryer-vent` and `range-hood` all three are siblings, so the old block stops rendering.
3. **Placement.** The grid takes today's place after the sources list; the cross-pillar block follows, before the closing banner; both use the existing card (title, `cardTeaser`, «פרטים»).
4. **A build check.** `validate()` throws when a job has fewer than 2 sideways job links (siblings plus cross-pillar jobs) while the registry offers 2 or more eligible jobs, and fewer than 1 otherwise. "Eligible" = its siblings under the same pillar, the set the grid is built from. Today every job has 3 or 4. The planned `wire-saw/column-and-beam` (0 siblings, cross-pillar `demolition/wall-removal`), `wire-saw/foundations` (sibling `column-and-beam`) and `demolition/stairs-removal` (sibling `wall-removal`) each need 1 and have 1.

**The heading.** «עוד עבודות ב<pillar>» would put the pillar's owned head term (e.g. «קידוח בטון ביהלום») into a job page's H2 (rules card B), and a lead line from `pillar.title` would be a name-swap template (rules card E). So the H2 is generic, with no lead line; the page already names and links the pillar:

> **עוד עבודות באותו שירות**

**The project rule "sideways to 2–3 siblings"** (content-standards §3 item 11, seo-geo-aeo-strategy §2) holds today with "all siblings":

| Pillar          | Jobs | Siblings per job | Cross-pillar jobs (`relatedJobs`)      | Sideways links per job |
| --------------- | ---: | ---------------: | -------------------------------------- | ---------------------: |
| `core-drilling` |    4 |                3 | `air-conditioner` 1, the other three 0 |                    3–4 |
| `wall-sawing`   |    2 |                1 | 2 each                                 |                      3 |
| `demolition`    |    1 |      0 (no grid) | 3                                      |                      3 |

**After (estimated).** `air-conditioner` gains 1 outbound (`range-hood`); `range-hood` inbound 9 → 10; no other job changes its targets — cards only move between the two blocks.

Notes:

- §6.2 C briefs five more core-drilling jobs (`4-inch`, `floor-and-ceiling`, `anchor-holes`, `core-samples`, `for-installers`); with all live a core-drilling job has 8 siblings — cap the grid at 4 cards, in the order above, and let «עבודות נפוצות» carry the rest.
- Then content-standards §3 item 11, seo-geo-aeo-strategy §2 and the internal-linking skill §8 should read "every sibling, up to 4, from the registry, plus up to 3 cross-pillar jobs" (not edited by this plan).

### 8.3 The two pillars without spokes

**Today, measured.** `floor-ceiling-sawing`: 0 jobs, 2 guides (`sawing-vs-demolition`, `engineer-approval`), 12 inbound, 8 outbound. `wire-saw`: 0 jobs, 0 guides (`wire-saw` is in no data file), 10 inbound — none from a job or guide — and 5 outbound, the fewest of any money page.

**True links they can get now** (Hebrew in §8.4 and §8.6 under these IDs):

| Target                 | From                                        | What links                                                                                              | ID    | New source?             |
| ---------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ----- | ----------------------- |
| `floor-ceiling-sawing` | `/guides/wet-vs-dry-drilling/`              | A new sentence: a rectangular opening in a slab is sawing, not drilling                                 | WVD-4 | yes                     |
| `floor-ceiling-sawing` | `/faq/`                                     | A new sentence under the method table, whose first row already names floors and ceilings                | FAQ-2 | yes                     |
| `wire-saw`             | `/guides/sawing-vs-demolition/`             | A new sentence: a beam or column too thick for a disc saw; `relatedServices` gains `wire-saw`           | SVD-5 | yes, in both directions |
| `wire-saw`             | `/guides/engineer-approval/`                | A new sentence in «מה קורה כשהמהנדס דורש תמיכה זמנית?»; `relatedServices` gains `wire-saw`              | EA-4  | yes, in both directions |
| `wire-saw` → others    | `/services/wire-saw/` intro and site impact | Links inside sentences to `core-drilling`, `engineer-approval`, `demolition` and `sawing-vs-demolition` | §8.6  | adds 2 guides           |

With both guides listing `wire-saw`, each sidebar shows a wire-saw card and the pillar's «מדריכים בנושא» lists both, its first guides. After: floor-ceiling inbound 12 → 14, outbound 8 → 10; wire-saw 10 → 12, 5 → 9, guides 0 → 2 (with the two §6 links).

**Not linked** (the copy does not concern them): no job → `floor-ceiling-sawing` (`wall-removal`'s «מה נשאר ברצפה ובתקרה» is about the strip a removed wall leaves); no job → `wire-saw` (`wall-removal` uses wall saws); the owner's biography is never edited.

**Spokes when the §6.3 and §6.4 briefs ship** (all מתוכנן):

- **Floor and ceiling sawing:** ניסור פיר מעלית — `/services/floor-ceiling-sawing/elevator-shaft/`, S3, gate "Q4 adds methods — not blocking" (proposed keyword-map §8.2 text): drafted with the three methods on record (wire saw, wall saw, core drilling), shipped in one commit with guide 7.7 (`/guides/elevator-existing-building/`), linked both ways · the stair-opening and roof-exit page, `/services/floor-ceiling-sawing/stair-opening/`, S3 · `/services/floor-ceiling-sawing/sewer-point/` only if the owner confirms sawn floor channels, otherwise «הזזת נקודת ביוב» is one H2 on the floor-and-ceiling drilling page (§6.2 C) `[OWNER: sawn floor channels]`.
- **Wire saw** (pillar fixed by §6.4 C): `/services/wire-saw/column-and-beam/` (W2, engineer-led), then `/services/wire-saw/foundations/` (parked until after it).

On ship, «עבודות נפוצות», the `/services/` hub, the homepage pills, the footer and the §8.2 grid link the page from `jobs[]`. Set by hand in that commit: `relatedGuides` (`engineer-approval`, and `sawing-vs-demolition` where it applies); `relatedJobs` (only live jobs); and the pillar words that become links — «פיר למעלית» and «גרם מדרגות פנימי בין שתי קומות» (floor-ceiling intro), «הסרת עמודים וקורות» (wire-saw intro), «הסרת קורות ועמודים» (demolition intro).

### 8.4 Guides — the footer, the homepage, and links inside the copy

#### 8.4.1 A «מדריכים» column in the footer

The footer's «ניווט» column (aria-label «קישורים מהירים») gets a second heading, «מדריכים», under its list (which ends near the `/guides/` hub link), listing every guide from the `articles` registry in registry order, as «עבודות נפוצות» sits under «שירותים». Each anchor is the guide's exact `title`:

| Anchor (the exact title)                     | Href                             |
| -------------------------------------------- | -------------------------------- |
| ניסור בטון או הריסה — מה מתאים לפתח שלי?     | `/guides/sawing-vs-demolition/`  |
| האם פתיחת פתח בקיר בטון פוגעת ביציבות המבנה? | `/guides/opening-and-stability/` |
| מתי צריך אישור קונסטרוקטור לפתיחת פתח?       | `/guides/engineer-approval/`     |
| קידוח יבש או רטוב — מה ההבדל ומה צריך להכין? | `/guides/wet-vs-dry-drilling/`   |
| פתיחת חלון או דלת בקיר חיצוני — צריך היתר?   | `/guides/exterior-wall-permit/`  |
| האם מותר לקדוח בקיר ממ״ד? כללי פיקוד העורף   | `/guides/mamad-drilling/`        |
| עד איזו שעה מותר לקדוח ולנסר בטון?           | `/guides/noise-hours/`           |

Footer links 25 → 32. Two titles are frozen sentences, used word for word. On a guide's own page the footer links to itself, as it does for pillars and jobs.

#### 8.4.2 The homepage guides row (§5.4)

§5.4 picks 3 or 4 guides (0 → 1 homepage link each). The only in-body homepage link to `/guides/` is in the updates strip, hidden since 31/10/2026, so the row also links the hub:

> **מדריכים לניסור וקידוח בטון**

Target: `/guides/`.

#### 8.4.3 Job links inside the copy for the three guides that only have them in the sidebar

These three show their jobs only in the sidebar card (`jobsForGuide`). Every new sentence for them follows — job, guide (§8.4.4), `/pricing/` (§8.5) and pillar (§8.3) links — each a new `paragraphLinks` block right after the block in column 2. **Bold** = anchor.

**`/guides/sawing-vs-demolition/`**

| ID                    | Placed after                                                            | New Hebrew sentence                                                                                                                                                             | Hrefs                                                                           |
| --------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| SVD-1 (jobs)          | the paragraph that ends «…ומוציאים את הגוש בחלקים שאפשר לשלוט בהם.»     | לשני הפתחים הנפוצים יש עמודים משלהם: **פתיחת דלת בקיר בטון** — פתח חדש או הרחבת פתח קיים, עד מפלס הרצפה — ו**פתיחת חלון בקיר בטון**, כולל הגדלת חלון והפיכתו לדלת.              | `/services/wall-sawing/door-opening/` · `/services/wall-sawing/window-opening/` |
| SVD-2 (guide)         | the paragraph «וכשהקיר נושא — …» that ends «…את מה שנשאר לשאת.»         | מי מזמין את התוכנית, מה היא כוללת ובאילו קירות היא חובה — במדריך **מתי צריך אישור קונסטרוקטור**.                                                                                | `/guides/engineer-approval/`                                                    |
| SVD-3 (pricing)       | the paragraph «בפתח בודד רוב הזמן והעלות…»                              | מה עוד נכנס להצעה — עובי הקיר, צפיפות הזיון, הגישה ומה שמתומחר בנפרד — מפורט בעמוד **כמה עולה ניסור בטון**.                                                                     | `/pricing/`                                                                     |
| SVD-4 (guide)         | the paragraph «מבחינת לוח זמנים, ניסור הוא הצפוי…»                      | השעות המותרות לעבודה רועשת, לפי התקנות ולפי חוקי העזר של כמה ערים במרכז — במדריך **עד איזו שעה מותר לקדוח ולנסר בטון**.                                                         | `/guides/noise-hours/`                                                          |
| SVD-5 (job, wire saw) | the last `paragraphLinks` block, «וכשהמסקנה היא שצריך להסיר אלמנט שלם…» | קיר בטון יצוק בתוך דירה הוא מקרה בפני עצמו — הבדיקות, ומי מחליט בכל שלב, בעמוד **הורדת קיר בטון בדירה**. וקורה או עמוד עבים מכדי שדיסק יעבור אותם נחתכים ב**ניסור בכבל יהלום**. | `/services/demolition/wall-removal/` · `/services/wire-saw/`                    |

Also: `relatedServices` changes from `wall-sawing`, `demolition`, `floor-ceiling-sawing` to the same three plus `wire-saw`.

Notes:

- Facts restate the job leads and answers and the wire-saw FAQ («כשהאלמנט עבה מכדי שדיסק יעבור אותו»); the frozen `cta` line («שלחו תמונה של הקיר בוואטסאפ…») gets no link.
- Nothing goes beside «מתי הריסה בפטישון היא הבחירה הנכונה?» today: it is about block partitions, which `wall-removal` excludes. If the owner approves §6.5 B4 with its answer-block change, `wall-removal` takes «שבירת / הריסת / פירוק קיר בלוקים» (the split keyword-map §8.3 row) and a sentence beside that list links it, in the same commit.

**`/guides/engineer-approval/`**

| ID                      | Placed after                                                                     | New Hebrew sentence                                                                                                                                                                                                                                                                                                                                                             | Hrefs                                                                                                                                |
| ----------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| EA-1 (guide + jobs)     | the table «מתי נדרשת תוכנית מהנדס לפתיחת פתח, לפי סוג האלמנט»                    | לא בטוחים לאיזו שורה הקיר שלכם שייך? הסימנים, ומה מכריע ביניהם, במדריך **איך יודעים אם קיר תומך**. גם קידוח עגול באלמנט נושא דורש הנחיה: ב**קידוח בטון למזגן** דרך קיר נושא או קיר הקשחה קודחים רק לפי הנחיה של מהנדס קונסטרוקציה. בקיר ממ״ד פיקוד העורף קובע מה מותר, ואת הקדח שהוא מתיר קודחים רק לפי הנחיה בכתב של מהנדס קונסטרוקציה — כפי שמוסבר בעמוד **קידוח בקיר ממ״ד**. | `/guides/opening-and-stability/` · `/services/core-drilling/air-conditioner/` · `/services/core-drilling/mamad/`                     |
| EA-2 (guide)            | the paragraph «העיקרון פשוט: …»                                                  | בקיר חיצוני ההיתר נדון בנפרד — על מה מחליטה הוועדה המקומית ומתי חל פטור, במדריך **פתיחת חלון או דלת בקיר חיצוני**.                                                                                                                                                                                                                                                              | `/guides/exterior-wall-permit/`                                                                                                      |
| EA-3 (jobs + pricing)   | the paragraph «התוצאה אמורה להיות תוכנית עם מידות…»                              | כך זה נראה בעבודות הנפוצות: מה מחזיק את הקיר מעל הפתח ב**פתיחת דלת בקיר בטון**, איזו מידה מנסרים ומה נמצא מעל החלון ב**פתיחת חלון בקיר בטון**, ומה מחליף קיר תומך ב**הורדת קיר בטון בדירה**. גם השאלה אם יש תוכנית או אישור מהנדס היא אחד מארבעת הפרטים שמספיקים לרוב להצעת מחיר — ראו **איך מקבלים הצעה מדויקת בשיחה אחת**.                                                    | `/services/wall-sawing/door-opening/` · `/services/wall-sawing/window-opening/` · `/services/demolition/wall-removal/` · `/pricing/` |
| EA-4 (pillar, wire saw) | the `paragraphLinks` block in «מה קורה כשהמהנדס דורש תמיכה זמנית?»               | קורות, עמודים וקירות תומכים עבים נחתכים לרוב ב**ניסור בכבל יהלום**, וגם בהם התמיכה הזמנית עומדת במקומה לפני שמנתקים את האלמנט.                                                                                                                                                                                                                                                  | `/services/wire-saw/`                                                                                                                |
| EA-5 (guide)            | the paragraph «מבחינה מעשית, אותה שיחה עם השכנים…», in a separate block after it | את השעות עצמן קובעות התקנות וחוק העזר של העיר — ראו **עד איזו שעה מותר לקדוח ולנסר בטון**.                                                                                                                                                                                                                                                                                      | `/guides/noise-hours/`                                                                                                               |

Also: `relatedServices` changes from `wall-sawing`, `floor-ceiling-sawing`, `demolition` to the same three plus `wire-saw`.

Notes:

- **EA-1** restates the core-drilling `structural` paragraph and owner answer Q13 (an engineer before every hole in a ממ״ד wall, business-facts §K), and serves the guide's own query «האם צריך אישור קונסטרוקטור לקידוח בטון».
- **EA-3** is built from the jobs' H2s («מה מחזיק את הקיר מעל פתח הדלת?», «איזו מידה מנסרים, ומה נמצא מעל החלון?», «האם אפשר להוריד קיר תומך?») and the `/pricing/` box («ארבעה פרטים מספיקים לרוב: … והאם יש תכנית או אישור מהנדס»).
- **EA-5:** the paragraph before it holds the frozen sentence «ניסור יהלום שקט יחסית ובלי רעידות, אבל הוא עדיין עבודה שנשמעת, ותיאום מראש חוסך תלונות באמצע היום.» and stays exactly as it is, as do the guide's frozen title and answer block.

**`/guides/wet-vs-dry-drilling/`**

| ID                    | Placed after                                                             | New Hebrew sentence                                                                                                                                     | Hrefs                                                                                                                      |
| --------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| WVD-1 (jobs)          | the first paragraph, «קידוח ליבה הוא קידוח בכוס…»                        | לשלוש מהעבודות האלה יש עמודים משלהן, עם הקוטר, המיקום ומה שכלול: **קידוח בטון למזגן**, **קידוח חור למייבש כביסה** ו**קידוח חור לקולט אדים**.            | `/services/core-drilling/air-conditioner/` · `/services/core-drilling/dryer-vent/` · `/services/core-drilling/range-hood/` |
| WVD-2 (pricing)       | the paragraph «כשמים באמת אסורים — …»                                    | חלל שמחייב קידוח יבש עם שאיבת אבק נמנה גם עם **ששת הגורמים שקובעים את העלות**: הוא משנה את ההיערכות ואת משך העבודה.                                     | `/pricing/`                                                                                                                |
| WVD-3 (job)           | the `paragraphLinks` block in «איך יודעים מה יש בתוך הקיר לפני שקודחים?» | בקיר ממ״ד קיים פיקוד העורף קובע מה מותר: קודחים רק את הקדח שמעבר בעל אישור הפיקוד דורש, ולפי הנחיה בכתב של מהנדס קונסטרוקציה — ראו **קידוח בקיר ממ״ד**. | `/services/core-drilling/mamad/`                                                                                           |
| WVD-4 (pillar, slabs) | the last `paragraphLinks` block, «וכשהמעבר שצריך אינו עגול…»             | ופתח מלבני ברצפה או בתקרה — לגרם מדרגות, לפיר או לתעלה גדולה שקידוח ליבה לא מכסה — הוא עבודה של **ניסור רצפות ותקרות בטון**.                            | `/services/floor-ceiling-sawing/`                                                                                          |

Sources: WVD-3 the `mamad` job's answer block; WVD-4 the floor-ceiling intro («ופתחים לצנרת ותעלות גדולות שקידוח ליבה לא מכסה»); WVD-2 the `/pricing/` factor «תנאי האתר ושעות העבודה».

#### 8.4.4 Guide-to-guide links for the two guides that link to no other guide

`sawing-vs-demolition` gets SVD-2 (→ `engineer-approval`) and SVD-4 (→ `noise-hours`); `engineer-approval` gets EA-1 (→ `opening-and-stability`), EA-2 (→ `exterior-wall-permit`) and EA-5 (→ `noise-hours`) — pairing with the existing `noise-hours` → `sawing-vs-demolition` and `opening-and-stability`, `exterior-wall-permit` → `engineer-approval`. Guide-to-guide links stay hand-placed; no automatic block.

`/faq/` gains FAQ-1 (lifts `sawing-vs-demolition`, among the four least-linked guides) and FAQ-2 (the §8.3 `floor-ceiling-sawing` link).

| ID    | Page and place                                                               | New Hebrew sentence                                                                                                                                                            | Href                              |
| ----- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------- |
| FAQ-1 | `/faq/`, after the note under the table «ניסור יהלום מול שבירה בפטישון»      | מתי כל אחת מהשיטות מתאימה לפתח מסוים, ומה להכין לפני שמחליטים — במדריך **ניסור בטון או הריסה**.                                                                                | `/guides/sawing-vs-demolition/`   |
| FAQ-2 | `/faq/`, after the note under the table «איזו שיטת יהלום מתאימה לאיזו עבודה» | גם פתח מלבני ברצפה או בתקרה, למשל לגרם מדרגות או לפיר, נפתח ב**ניסור רצפות ותקרות בטון**: החלק המנוסר נתמך ומורד בצורה מבוקרת, והמידות והחיזוק נקבעים מראש על ידי קונסטרוקטור. | `/services/floor-ceiling-sawing/` |

FAQ-2 restates the floor-ceiling answer block and intro 1. After §8.4, guides with a site-wide link go from 3 of 7 (one bar line at a time) to 7 of 7, in the footer; the averages are in §8.8.

### 8.5 Links to `/pricing/` — the 15 pages that do not link to it

**Today, measured.** 11 pages link to `/pricing/` (the 7 jobs, `wall-sawing`, `demolition`, `/contact/`, `/service-areas/`); two anchors carry 13 of those 16 links: «ממה מורכב המחיר של ניסור וקידוח בטון» and «בעמוד העלויות». `/privacy/`, `/accessibility/` and `/gallery/` stay without one, on purpose.

**The change.** One link per page below. Each anchor is the target's own wording (owned query, H1, H2/H3 or meta description), used at most three times across the 15.

| Page                              | Where                                                                                          | New Hebrew sentence (anchor in bold)                                                                                                          |
| --------------------------------- | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                               | the §5.3 core-service block                                                                    | §5.3 writes the sentence; anchor: **כמה עולה ניסור בטון**                                                                                     |
| `/services/`                      | after «עדיין לא בטוחים? ההשוואה המלאה בין השיטות…»                                             | ואיך מתמחרים כל אחד מחמשת השירותים, ומה כלול במחיר ומה מתומחר בנפרד, מפורט בעמוד **כמה עולה ניסור או קידוח בטון**.                            |
| `/about/`                         | in «איך עבודה מתנהלת אצלנו», after «…ולחסוך ביקור מקדים.» (outside the biography)              | בעמוד העלויות, תחת **איך מקבלים הצעה מדויקת בשיחה אחת**, נוספת לפרטים האלה גם השאלה אם יש תוכנית או אישור מהנדס.                              |
| `/faq/`                           | FAQ-3, after FAQ-2 under the method table                                                      | התשובות הקצרות על הצעת מחיר נמצאות בקבוצה ״תיאום, הצעת מחיר וביצוע״ למטה; הפירוט — **מה כלול במחיר ומה מתומחר בנפרד** — בעמוד העלויות.        |
| `/guides/`                        | under the pillar list of «מהמדריך לעבודה עצמה»                                                 | הטבלה שמסכמת איך מתמחרים את חמשת השירותים — בעמוד **כמה עולה ניסור בטון וממה מורכב המחיר**.                                                   |
| `/services/core-drilling/`        | the closing sentence of §6.2 A3                                                                | anchor: **ממה מורכב המחיר של ניסור וקידוח בטון**                                                                                              |
| `/services/floor-ceiling-sawing/` | the closing sentence of §6.3 A3                                                                | anchor: **מה כלול במחיר ומה מתומחר בנפרד**                                                                                                    |
| `/services/wire-saw/`             | the closing sentence of §6.4 A3                                                                | anchor: **ששת הגורמים שקובעים את העלות**                                                                                                      |
| `/guides/sawing-vs-demolition/`   | SVD-3 (§8.4.3)                                                                                 | anchor: **כמה עולה ניסור בטון**                                                                                                               |
| `/guides/engineer-approval/`      | EA-3 (§8.4.3)                                                                                  | anchor: **איך מקבלים הצעה מדויקת בשיחה אחת**                                                                                                  |
| `/guides/wet-vs-dry-drilling/`    | WVD-2 (§8.4.3)                                                                                 | anchor: **ששת הגורמים שקובעים את העלות**                                                                                                      |
| `/guides/opening-and-stability/`  | OAS-1, a new block after the paragraph «בקיר נושא, העומס מהתקרה…» in «איך העומס עוקף את הפתח?» | המשקוף והחיזוק עצמם אינם חלק מהניסור: הקבלן מתקין אותם לפי פרט המהנדס, והם אינם כלולים בהצעה לניסור — ראו **מה כלול במחיר ומה מתומחר בנפרד**. |
| `/guides/exterior-wall-permit/`   | EXT-1, a new block after the `paragraphLinks` block «מה המהנדס צריך לקבל…»                     | מה קובע את ההצעה לניסור הפתח או לקידוח המעבר — עובי הקיר, הזיון, הקומה והגישה — מפורט בעמוד **כמה עולה ניסור או קידוח בטון**.                 |
| `/guides/mamad-drilling/`         | MG-1, a new block after the `paragraphLinks` block that ends «…גם לקידוח בודד.»                | מה עוד משפיע על **מחיר קידוח בטון** — עובי הקיר, הזיון והגישה — מפורט בעמוד העלויות.                                                          |
| `/guides/noise-hours/`            | NH-1, a new block after the `paragraphLinks` block that ends «…גם חור בודד.»                   | עבודה בבניין מאוכלס עם הגבלת שעות נמנית גם היא עם **ששת הגורמים שקובעים את העלות**, תחת תנאי האתר ושעות העבודה.                               |

Notes:

- **This table is the authority for the pillar anchors**; the sentence belongs to §6.N A3. `wall-sawing` and `demolition` already link `/pricing/`, so their §6 sentence adds no new source page.
- Every driver named is already on `/pricing/` (thickness and reinforcement, access and floor, site conditions and hours, and what is priced separately: strengthening, crane lifting, scanning); the `/guides/` sentence points to its service × «איך מתמחרים» table.
- MG-1 only adds a link; the guide's drilling price sentence stays, and the calm page gets no promotional wording.
- The `/services/`, `/faq/` and `/guides/` sentences sit in page code like their neighbours; when built, they move into `lib/site.ts` (CLAUDE.md §5).

**After (estimated).** Anchor variants 2 → 8, none used more than three times among the new links.

### 8.6 Links inside sentences of pillar copy

**Today, measured.** All pillar prose in `lib/site.ts` is plain strings (`answer`, `intro`, `method`, `siteImpact`, `structural`, `faqs`), so a pillar has no link inside a sentence — only lists and cards. The wall-sawing intro, for example, names its jobs as plain text.

**The data change.**

- **The field.** `ServiceDepth.intro` items become a plain string (as today) or a list of parts — a string or a `{ text, href }` pair, the shape of the guides' `paragraphLinks` (`lib/articles/types.ts`). One optional parts line renders after `siteImpact`, for the wire-saw sentence of §6.4 A7. `method`, `siteImpact`, `structural`, `answer` and `faqs` stay plain strings (Appendix A §G).
- **The renderer.** The `paragraphLinks` branch of `components/ArticleBody.tsx` becomes a small server component shared by guides and pillars; the pillar keys paragraphs by position, not text.
- **The build check.** `validate()` in `lib/jobs/index.ts` already builds the route list; it should also check every internal href in `serviceDepth[*].intro`, `serviceDepth[*].links` and the guides' `paragraphLinks` (unchecked today). `scripts/check-links.mjs` stays as the post-build net.

**The links — 3 per pillar, 4 on wire-saw.** "Existing" = an existing sentence with only the anchor marked (bold), its words unchanged. "New" = a short sentence added at the end of that paragraph.

| Pillar · paragraph                       | Kind     | Hebrew (anchor in bold)                                                                                                                                                                                                                 | Href                                                                            |
| ---------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `wall-sawing` · intro 1                  | existing | פתיחת פתח בקיר בטון היא העבודה הנפוצה ביותר שאנחנו מבצעים: **פתח לדלת בין חדרים, הרחבת פתח קיים**, **חלון חדש בקיר חיצוני**, פתח למזגן או לתעלת מיזוג, ומעבר בין דירה למרפסת.                                                           | `/services/wall-sawing/door-opening/` · `/services/wall-sawing/window-opening/` |
| `wall-sawing` · intro 2                  | existing | לפני שמתחילים אנחנו רוצים לדעת שלושה דברים: מה עובי הקיר ומה יש בתוכו (בטון מזוין, בלוקים, או קיר ממ״ד עבה ומזוין במיוחד), **האם הקיר נושא או קיר חלוקה**, ומה עובר בו — צנרת מים, חשמל, או תעלות.                                      | `/guides/opening-and-stability/`                                                |
| `core-drilling` · intro 2                | new      | הקוטר משפיע גם על השיטה: חורים בקוטר גדול בבטון מזוין נקדחים לרוב בקידוח רטוב — ההשוואה במדריך **קידוח יבש או רטוב**.                                                                                                                   | `/guides/wet-vs-dry-drilling/`                                                  |
| `core-drilling` · intro 3                | new      | באלמנט נושא גם חור קטן יכול לפגוע במוט זיון שנושא עומס — ההסבר במדריך **האם פתיחת פתח בקיר בטון פוגעת ביציבות המבנה**. בקיר ממ״ד קיים פיקוד העורף קובע מה מותר, והכללים במדריך **האם מותר לקדוח בקיר ממ״ד**.                            | `/guides/opening-and-stability/` · `/guides/mamad-drilling/`                    |
| `floor-ceiling-sawing` · intro 1         | new      | מעבר עגול לצנרת, לחשמל או למיזוג, גם ברצפה או בתקרה, נקדח ב**קידוח בטון ביהלום**.                                                                                                                                                       | `/services/core-drilling/`                                                      |
| `floor-ceiling-sawing` · intro 3         | new      | ההשוואה בין ניסור תקרה לשבירה בפטישון, גם לפתח למדרגות או לפיר, מפורטת במדריך **ניסור בטון או הריסה**. וכשהמהנדס דורש תמיכה זמנית או חיזוק לפתח בפלטה, העבודה מתקדמת בסדר שהתוכנית קובעת — ההסבר במדריך **מתי צריך אישור קונסטרוקטור**. | `/guides/sawing-vs-demolition/` · `/guides/engineer-approval/`                  |
| `wire-saw` · intro 1                     | new      | את קידוחי המעבר מבצעים ב**קידוח בטון ביהלום**, עוד לפני שהכבל מושחל.                                                                                                                                                                    | `/services/core-drilling/`                                                      |
| `wire-saw` · intro 2                     | new      | מה התוכנית ההנדסית קובעת, ומי מזמין אותה — במדריך **מתי צריך אישור קונסטרוקטור**. וכשהאלמנט יוצא כולו ולא רק נחתך, הכבל הוא שלב אחד ב**הריסה מבוקרת**: מפרידים בחתכי יהלום, ואז מפרקים בחלקים.                                          | `/guides/engineer-approval/` · `/services/demolition/`                          |
| `wire-saw` · after site impact (§6.4 A7) | new      | למה ניסור יהלום לא מזעזע את מה שנשאר, ומתי שבירה מספיקה — במדריך **ניסור בטון או הריסה**.                                                                                                                                               | `/guides/sawing-vs-demolition/`                                                 |
| `demolition` · intro 1                   | new      | מתי פירוק בפטישון של אלמנט שלם שאינו נושא הוא דווקא הבחירה הנכונה, ומתי מפרידים אותו קודם בחתכי יהלום — במדריך **ניסור בטון או הריסה**.                                                                                                 | `/guides/sawing-vs-demolition/`                                                 |
| `demolition` · intro 2                   | existing | העבודות הנפוצות: פירוק גרם מדרגות פנימי או חיצוני, הסרת מרפסת או חלק ממנה, **פירוק קירות בטון בשיפוץ דירה** או מסחר, הסרת קורות ועמודים בשינוי תכנוני, פירוק מחיצות ומעקות בטון, ופירוק אלמנטים באתרי תשתית.                            | `/services/demolition/wall-removal/`                                            |
| `demolition` · intro 3                   | existing | הריסה מבוקרת היא שילוב: ניסור קיר ורצפה לחתכים הישרים, קידוח ליבות לנקודות ההפרדה ולמעבר כבל, **ניסור כבל לאלמנטים העבים**, והנפה או פירוק מכני לפינוי.                                                                                 | `/services/wire-saw/`                                                           |

Notes:

- **Wall sawing.** The anchors follow the jobs' leads («פתח דלת חדש או הרחבת פתח קיים», «חלון חדש בקיר חיצוני»); «פתח למזגן או לתעלת מיזוג» stays unlinked — the `air-conditioner` page says a rectangular AC opening is sawing, not covered there.
- **Floor and ceiling.** «קידוח ליבה» in the existing intro 1 stays plain (a trade word); the new sentence restates the `/faq/` method answer «מעבר עגול לצנרת, חשמל או מיזוג הוא קידוח ליבה».
- **Wire saw.** All four are new sentences (no intro phrase uses a target's wording); the site-impact one is §6.4 A7's, listed here to count it once.
- **Demolition.** The intro is not frozen; «פירוק גרם מדרגות» (→ stairs-removal) and «הסרת קורות ועמודים» (§8.3) stay plain for now.
- **Facts.** Every new sentence restates live copy: the core-drilling FAQ, the wet-vs-dry answer, `opening-and-stability` on drilling, the `mamad` job, the `/faq/` method answer, the wire-saw method, the demolition intro.

**After (estimated).** New source pages: `wire-saw` → `engineer-approval` and `sawing-vs-demolition` (also via the §8.3 guide cards); every other target is already in the same pillar's lists, so those links add anchor context only.

### 8.7 What is not linked, on purpose

- **City chips** on `/` and `/service-areas/` stay plain: no location page exists, the reserved slugs are Hebrew (dynamic routes must be ASCII), `/locations/תל-אביב/` 301s to `/service-areas/`, and the silo has its own gates (Sprint 9, wave 3).
- **Planned pages** stay plain text until the commit that ships each one (`lib/jobs/index.ts` and `check-links` fail the build otherwise). What each brings in that commit:

| Planned page (מתוכנן)                                                         | Brief       | Links in its ship commit                                                                                                                                                                                                |
| ----------------------------------------------------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/services/wall-sawing/block-wall-opening/`                                   | §6.1 C      | Owns «פתיחת דלת / חלון בקיר בלוקים · פתח בקיר בלוקים»; «שבירת / הריסת / פירוק קיר בלוקים» goes to `wall-removal` (§8.4.3). Its plain-text pointer to 7.9 becomes a link once both are live; 7.9 links it back           |
| `/services/wall-sawing/service-balcony/` · `connect-new-mamad/`               | §6.1 C      | The `relatedJobs` and `relatedGuides` its brief names                                                                                                                                                                   |
| `/services/core-drilling/4-inch/`                                             | §6.2 C (Q3) | ↔ 7.6: the guide links it with «קידוח בטון 4 צול», the job page links 7.6 with «כמה זה 4 צול בס״מ»                                                                                                                      |
| `/services/core-drilling/floor-and-ceiling/`                                  | §6.2 C (S3) | Its brief's links; it carries «הזזת נקודת ביוב» as one H2 unless a sewer-point page is confirmed (§8.3)                                                                                                                 |
| `/services/core-drilling/anchor-holes/` · `core-samples/` · `for-installers/` | §6.2 C      | The sibling grid (§8.2) and the links each brief names                                                                                                                                                                  |
| `/services/floor-ceiling-sawing/stair-opening/` · `elevator-shaft/`           | §6.3 C      | As in §8.3; the shaft page ↔ 7.7; `stair-opening` ↔ `demolition/stairs-removal` (no sewer-point page — D5)                                                                                                              |
| `/services/wire-saw/column-and-beam/` · `foundations/`                        | §6.4 C      | «הסרת עמודים וקורות» (wire-saw) and «הסרת קורות ועמודים» (demolition) become links to `column-and-beam`                                                                                                                 |
| `/services/demolition/stairs-removal/`                                        | §6.5 C      | «פירוק גרם מדרגות» in the demolition intro becomes its link                                                                                                                                                             |
| 7.1 `/guides/preparing-for-concrete-cutting/`                                 | §7.1        | Owns the preparation family («איך מתכוננים לניסור בטון בדירה · הכנת דירה…»); each pillar gains a body link to it, and `/faq/` one from its body text                                                                    |
| 7.2 `/guides/choosing-a-contractor/`                                          | §7.2        | Each pillar's «מה לברר לפני שמזמינים …» block ends with a sentence linking it, anchor «איך בוחרים קבלן ניסור בטון»; every job's `relatedGuides` gains it. Those five H2s are service-scoped and do not take 7.2's query |
| 7.3–7.10                                                                      | §7.3–7.10   | The in-copy links each brief names; the footer link comes from the registry (§8.4.1)                                                                                                                                    |

«כבלי דריכה בתקרות דרוכות» on core-drilling also stays plain until a post-tensioned slab guide exists (reserved in keyword-map, not briefed in §7).

- **FAQ answers** are frozen plain strings that also feed `FAQPage`: a link that belongs to one goes in the body copy beside it, as with the two frozen sentences in the core-drilling FAQ. Likewise `list`, `table` and `callout` blocks, and the guides' `cta` lines.
- **The live surfaces** (announcement bar, seasonal card) are owner-approved fleet registers: no link added, none counted.
- **`/privacy/`, `/accessibility/`, `/gallery/`** are reached from the footer only (`/gallery/`'s link sits inside the image note, which the images gate compares word for word); `/thank-you/` is `noindex`, reached only from the form.
- **The header** stays at 13 targets; the footer puts jobs and guides one hop away.

### 8.8 Before and after

**Per page type** (definitions and estimates as in the intro).

| Page type (count) | Outbound per page, average (range) | Inbound per page, average (min)           | Sibling coverage                  | Pages with fewer than 3 inbound in-body links |
| ----------------- | ---------------------------------- | ----------------------------------------- | --------------------------------- | --------------------------------------------- |
| Static (11)       | 6.8 (0–17) → about 8.0 (0–23)      | 5.6 (0) → 7.5 (0)                         | —                                 | 6 → 4                                         |
| Pillars (5)       | 10.6 (5–15) → 12.6 (9–17)          | 14.6 (10) → 15.4 (12)                     | own jobs 7 of 7 → 7 of 7          | 0 → 0                                         |
| Jobs (7)          | 10.6 (9–12) → 10.7 (9–12)          | 10.7 (9) → 11.1 (10)                      | sibling links 13 of 14 → 14 of 14 | 0 → 0                                         |
| Guides (7)        | 9.1 (7–11) → 11.6 (9–15)           | 8.0 (7) → 9.1 (8), more with the §5.4 row | —                                 | 0 → 0                                         |

Under 3 inbound before: `/` and `/services/` (breadcrumbs only), `/service-areas/` (1), `/privacy/` (2), `/accessibility/` and `/gallery/` (0). After, `/`, `/privacy/`, `/accessibility/` and `/gallery/` remain, reached from the header or footer of every page by design; `/service-areas/` reaches 6 (§6 A2), `/services/` 3 (§8.1).

**Per money page and guide.**

| Page                    | Outbound before → after | Inbound before → after | What changes                                             |
| ----------------------- | ----------------------- | ---------------------- | -------------------------------------------------------- |
| `wall-sawing`           | 15 → 16                 | 20 → 20                | 8.6, §6 A2                                               |
| `core-drilling`         | 15 → 17                 | 19 → 19                | 8.5, 8.6, §6 A2                                          |
| `floor-ceiling-sawing`  | 8 → 10                  | 12 → 14                | 8.3, 8.5, 8.6, §6 A2                                     |
| `wire-saw`              | 5 → 9                   | 10 → 12                | 8.3, 8.5, 8.6, §6 A2                                     |
| `demolition`            | 10 → 11                 | 12 → 12                | 8.3, 8.6, §6 A2                                          |
| `door-opening`          | 12 → 12                 | 10 → 10                | 8.2 (block split only)                                   |
| `window-opening`        | 11 → 11                 | 11 → 12                | SVD-1                                                    |
| `air-conditioner`       | 11 → 12                 | 15 → 15                | 8.2 (+ `range-hood`)                                     |
| `wall-removal`          | 11 → 11                 | 11 → 11                | 8.2 (no sibling grid)                                    |
| `mamad`                 | 9 → 9                   | 9 → 10                 | EA-1                                                     |
| `dryer-vent`            | 10 → 10                 | 10 → 10                | 8.2                                                      |
| `range-hood`            | 10 → 10                 | 9 → 10                 | 8.2                                                      |
| `sawing-vs-demolition`  | 7 → 12                  | 7 → 9                  | SVD-1 to SVD-5, `relatedServices`, FAQ-1, 8.6 (wire-saw) |
| `opening-and-stability` | 8 → 9                   | 7 → 8                  | OAS-1, EA-1                                              |
| `engineer-approval`     | 9 → 15                  | 11 → 13                | EA-1 to EA-5, `relatedServices`, SVD-2, 8.6              |
| `wet-vs-dry-drilling`   | 9 → 11                  | 8 → 8                  | WVD-1 to WVD-4                                           |
| `exterior-wall-permit`  | 11 → 12                 | 7 → 8                  | EXT-1, EA-2                                              |
| `mamad-drilling`        | 11 → 12                 | 9 → 9                  | MG-1                                                     |
| `noise-hours`           | 9 → 10                  | 7 → 9                  | NH-1, SVD-4, EA-5                                        |

**Site-wide** (others in §8.1): distinct in-body page-to-page links 266 → about 306; footer links 25 → 32; guides one hop from every page 0 → 7 of 7; body links to an unbuilt page 0 → 0, enforced at build.

**For the owner's re-read** — pages אור שוורץ has signed that this section changes:

- **The 5 pillars:** wall-sawing — anchors marked in existing intro sentences; demolition — the same plus one new sentence; floor-ceiling, core-drilling and wire-saw — two new sentences each (§8.6; wire-saw's site-impact one is on the §6.4 list).
- **The 7 job pages:** the closing block splits into «עוד עבודות באותו שירות» and «עבודות קשורות» — one new H2, no copy change.
- **The 7 guides:** sawing-vs-demolition SVD-1 to SVD-5, and engineer-approval EA-1 to EA-5, each with `wire-saw` added to `relatedServices`; wet-vs-dry-drilling WVD-1 to WVD-4; the other four one sentence each (OAS-1, EXT-1, MG-1, NH-1).
- **`/about/`:** one new sentence in «איך עבודה מתנהלת אצלנו», outside his biography.

## 9. When you decide to build it

This document changes nothing on the site. When a part of it is approved, this is where each block
lives, the order that keeps the owner's work small, and the gates it must pass.

### 9.1 Where each block goes

Copy never goes into JSX (CLAUDE.md §5) — every block below is a data field.

| Block                                         | Data                                                                                                                 | Rendered by                                                                                                                                                      |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pillar hero lead (§6 A1)                      | new `services[].heroLead` in `lib/site.ts`; `description` stays for cards and schema                                 | `PageHero` lead in `app/services/[slug]/page.tsx` (`heroLead ?? description`)                                                                                    |
| "בקצרה" card (§6 A2)                          | new `serviceDepth[slug].glance: Faq[]` (the five fixed questions)                                                    | a small server component placed right after the answer block in `app/services/[slug]/page.tsx`                                                                   |
| "מה משפיע על המחיר" (§6 A3)                   | new `serviceDepth[slug].priceDrivers: string[]` + a closing `ContextLink` to `/pricing/`                             | the pillar template, after "מה לא כלול"                                                                                                                          |
| "מה לברר לפני שמזמינים" (§6 A4)               | new `serviceDepth[slug].buyerChecks: { check: string; why: string }[]`                                               | the pillar template, before the FAQ                                                                                                                              |
| Chips (§6 A5)                                 | new `services[].chips: string[]`, each one of the fixed strings in §3                                                | under the `PageHero` lead                                                                                                                                        |
| FAQ additions (§6 A6, B3)                     | append to `serviceDepth[slug].faqs` or the job's `faq` block                                                         | `Faq` — and the page's existing `FAQPage` picks them up; no new FAQPage route                                                                                    |
| In-sentence pillar links (§8.6)               | `serviceDepth[slug].intro` becomes paragraphs of parts (`string \| { text; href }`), like the `paragraphLinks` block | the same renderer `ArticleBody` uses for `paragraphLinks`; add the new hrefs to the `validate()` check in `lib/jobs/index.ts` or an equivalent for `lib/site.ts` |
| Job entity line (§6 B1)                       | new optional `Job.entityLine` in `lib/jobs/types.ts`                                                                 | next to "חלק מהשירות" under the `Byline` in `app/services/[slug]/[job]/page.tsx`                                                                                 |
| Job steps (§6 B2)                             | new optional `Job.steps: { title: string; items: string[] }`                                                         | the job template, after the method section                                                                                                                       |
| Sibling grid (§8.2)                           | none — derive from `jobsForService(j.pillar)` minus the page itself, then the cross-pillar `relatedJobsOf(j)`        | the "עבודות קשורות" section of the job template                                                                                                                  |
| Footer guides column (§8.4)                   | none — read `articles` from `lib/articles`                                                                           | `components/Footer.tsx`, a fourth list beside "עבודות נפוצות"                                                                                                    |
| Homepage hero (§5.1)                          | the lead in `lib/site.ts` (not `site.shortPitch`, which the footer also uses); chips stay in `Hero.tsx`'s data       | `components/Hero.tsx`: add `whatsappHref` with `data-cta="hero-whatsapp"` and `rel="noopener noreferrer"`, and `<Hours />` (it LTR-isolates each range)          |
| Homepage selector (§5.2)                      | new `homeSelector` array in `lib/site.ts` (need, answer, href, WhatsApp text → `whatsappHrefFor`)                    | a new server component under the hero; each WhatsApp link's `data-cta` ends in `-whatsapp` so GA4 counts it                                                      |
| Core-service block and guides row (§5.3–§5.4) | `lib/site.ts`; the guides row reads `articles`                                                                       | two server components in `app/page.tsx`                                                                                                                          |
| Static-page entity sentences (§5.7)           | the `lead` passed to `PageHero` moves into `lib/site.ts`                                                             | each page's `PageHero`                                                                                                                                           |
| `llms.txt` (§5.8)                             | `public/llms.txt`, by hand                                                                                           | —                                                                                                                                                                |
| New job pages and guides (§6 C, §7)           | one file each in `lib/jobs/` or `lib/articles/`, registered in its `index.ts`                                        | the existing templates — the route, sitemap, footer, hub lists and schema follow automatically                                                                   |

New CTA ids (`hero-whatsapp`, the selector's) go into the inventory in
[ux-cro-security.md](ux-cro-security.md) §4 in the same commit.

### 9.2 The order that keeps the owner's work small

1. **Wave A — no owner step.** The footer guides column; the job sibling grid; the homepage hero
   buttons, hours line, selector, core-service block and guides row; the static-page entity
   sentences; `llms.txt`. These add links and page structure, not new claims on signed pages.
   (Confirm the hours before the hero shows them — they are 🔶 in business-facts §A.)
2. **Wave B — one re-read batch for אור.** Every block on a signed page: the five pillars' seven
   blocks, the job entity lines, steps and FAQ additions, the block-wall sections, the guide
   in-copy sentences. Send him the blocks from this document as one list; log one §J row per page.
3. **Wave C — new guides that need no owner answer**, one at a time, each with its keyword-map §8
   row first: the apartment-preparation checklist and the contractor-choice guide first (the search
   sweep found no good answer to either), then the others in §7.
4. **Wave D — new job pages**, each when its gate clears (the gates are in each brief in §6 C).

### 9.3 The gates every change must pass

- `npm run gate` (lint, typecheck, format check, build with the live-kit and image gates,
  `check:depth`). Never a `LIVE_DRAFT=1` or `IMAGES_DRAFT=1` build for deploy.
- `node scripts/live/check-live-register.mjs` after any copy edit — the eight frozen sentences must
  stay verbatim and visible.
- `npm run check:depth` — job pages stay at 600+ unique words. Shared blocks (chips, the card's
  five row labels, the sibling grid) are dropped as shared text, so they add nothing — the
  job-specific steps and entity lines do.
- The manual checks in `/qa-build-gate`: the two price greps print nothing; `FAQPage` stays on 20
  routes and never on `/` or `/pricing/`; one H1 per page; sitemap parity; no orphan.
- A new page: its query row in keyword-map §8 **before drafting**, the swap test against its
  siblings, sources for every legal line, its `routeUpdated` / `dateModified`.
- Deploy only on the operator's OK, with `deploy-site.ps1 -DryRun` then `-Confirm`.

## 10. Questions for the owner — one list to send

Every answer unlocks named blocks. Record each answer in business-facts.md, dated, before any copy
uses it. Numbers Q2–Q15 are the open ones in business-facts §K; the last three are new.

| #   | Question (for אור שוורץ)                                                                                                                                 | What it unlocks                                                                                                                                                                         |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q6  | Typical durations as ranges — an AC hole, a door opening, a wall removal                                                                                 | the "כמה זמן זה לוקח?" row of every "בקצרה" card (today it says what the time depends on); the shared FAQ answer (§5.6); answer blocks on job pages; three "how long" questions in §7.0 |
| Q2  | The unit you quote for **sawing** (running metre, opening, m²?), and whether several holes get a discount                                                | the "איך מתמחרים?" row on the sawing pillars in "we" form instead of "בענף"; `/pricing/`                                                                                                |
| Q3  | Which core bits you carry (mm) and the maximum drilling depth                                                                                            | the hole-sizes job page (§6.2 C) and the diameter lines on the drilling pages; the inch guide (§7.6) is written without them                                                            |
| Q4  | The quiet-demolition tool (splitter / burster, crusher jaws, a robot?) and whether you do stitch drilling                                                | demolition copy, the elevator-shaft page (§6.3 C)                                                                                                                                       |
| Q5  | Apartment merging? Post-tensioned slab work? Concrete scanning — in-house or a partner?                                                                  | the post-tensioned-slab guide, floor-and-ceiling drilling (§6.2 C), scanning wording                                                                                                    |
| Q8  | A real response-time policy, and "ללא התחייבות" — yes or no?                                                                                             | CTA wording, the installers' page (§6.2 C), the contractor-choice guide (§7.2)                                                                                                          |
| Q11 | Does a Google Business Profile exist (create one if not)? Publish a street address?                                                                      | the off-site entity (`sameAs`), reviews, and the city pages (Wave 3)                                                                                                                    |
| §A  | The exact sentence for "למעלה מעשור בענף הבנייה"                                                                                                         | it may appear on `/about/` word for word                                                                                                                                                |
| Q15 | Signed consent copies for the AI illustrations (אור and אביעד)                                                                                           | the images stay as they are; this closes the record                                                                                                                                     |
| new | **The hours** "א׳–ה׳ 07:00–18:00 · ו׳ 07:00–13:00" — are they right? (still 🔶 in business-facts §A, though the footer and the schema already show them) | the hours line in the homepage hero (§5.1)                                                                                                                                              |
| new | **Power on site** — does a job need three-phase power or a generator, and who brings it?                                                                 | the preparation guide (§7.1), the "מה לשלוח לנו" checklists                                                                                                                             |
| new | **Anchors and core samples** — the maker-approved anchoring method you use; who tests a core sample (an accredited lab?)                                 | the anchor and core-sample pages (§6.2 C)                                                                                                                                               |
| new | **Approve the re-read batch** — the blocks in §6 and §8.4 on pages signed under your name                                                                | Wave B (§9.2)                                                                                                                                                                           |

## 11. Other findings from this run

Outside the framework, but found while measuring, and each one matters more than any single block
above.

1. **The search tool used here did not find the site at all.** In 40 search runs (the WebSearch tool
   of this environment — not Google, no rankings or volumes implied) betonplus.co.il appeared 0
   times; three searches restricted to the domain returned nothing, while the same restriction
   worked for a competitor. The brand query «בטון פלוס ניסור בטון» returned concrete-plus.co.il
   (another business, «מקצוענים פלוס») and its directory listings. This says nothing certain about
   Google, but it points at the two open items that would answer it: **request indexing in Search
   Console** for the pages that went live on 2026-10-27 (still open in the content calendar) and
   **the Google Business Profile** (Q11). The monthly AI probe in competitors.md §8 has never been
   run (the first run was due the week after 2026-10-27).
2. **One live FAQ answer states a duration while durations are an open owner question.** "רוב
   העבודות מסתיימות תוך מספר שעות" (the shared FAQ in `lib/site.ts` `faqs`, shown on `/`,
   `/pricing/` and `/faq/`). §5.6 offers a replacement; the owner chooses.
3. **The page images are live, but the docs say they are not.** The deploy log shows a betonplus
   deploy on 2026-10-29 14:11 UTC with 365 files — the same count as `out/` — and `/gallery/`
   answers 200 with the images. Roadmap items 10.5–10.7 and the page-images notes still list the
   pilot, review and deploy as pending. Also unfinished from that step: `minPerContentPage` is still
   `0` (the plan was to raise it to 2), five pages carry fewer than two images (`/services/wall-sawing/`
   1, `/guides/engineer-approval/` 1, `/guides/wet-vs-dry-drilling/` 1, `/guides/opening-and-stability/`
   0, `/faq/` 0), and the `routeUpdated` / `dateModified` dates were not bumped for the pages that
   gained images.
4. **The live site was built from uncommitted files.** The image work (`app/gallery/`,
   `lib/images.ts`, `content/images/`, `public/images/`) is untracked, and about 99 files differ from
   the last commit (`f468fdc`). A checkout of the branch would not rebuild what is live. Committing
   that work is the safe next step before any of this plan is built.
5. **Docs out of step with each other:** `content-calendar.md` still shows Q10, Q13 and Q14 as open
   (business-facts §K records all three answered 2026-10-27); `public/llms.txt` leaves out the
   `/services/` and `/guides/` hubs (§5.8 fixes it); the homepage updates strip has been hidden by
   its own 45-day rule since 31/10/2026, and no item announces the job pages and guides that went
   live on 2026-10-27 (a new item needs the owner's approval); the AC-season bar line (from
   29/04/2027) links to the core-drilling pillar, not to the AC job page that now exists.
6. **On phones the first call button inside the page body comes late** — after about 77% of the text
   on a pillar and 61–73% on a job page. The sticky bottom bar keeps a call and a WhatsApp button
   in reach on every page, so nothing is missing; a single call/WhatsApp row right after each
   answer block would be the cheapest conversion test to run (not drafted here — it is a layout
   change, outside the framework's homepage scope).
7. **The ממ״ד permit-exemption temporary order has lapsed, as read on Nevo on 13/11/2026.** Sign
   ו׳1 of the exempt-works regulations is still headed «מיום 26.10.2023 עד יום 26.10.2026», and no
   amendment moves the end date (§6.1 C, connect-new-mamad). The business-facts §I watch row still
   says "expires in 2 days"; update it, and confirm on Reshumot (gov.il) before any copy relies on the
   status — Nevo can lag the official gazette. Requests filed during the period stay covered (reg 30ו).

## Appendix A — The rules card

The rules every Hebrew block in this document was written and checked against. They restate, in one
place, what [business-facts.md](business-facts.md), [content-standards.md](content-standards.md) and
[keyword-map.md](keyword-map.md) §8 already require; where this card and those files ever disagree,
those files win. Notes in §5–§8 cite it as "rules card A4", "rules card B" and so on.

### A. Hard nos — a block that breaks one of these is rejected

1. **No price figure, anywhere.** No ₪, no ש״ח, no number next to מחיר / עלות / כמה עולה. (Owner
   decision 2026-10-22.) Allowed about price:
   - what drives it, qualitatively (thickness, reinforcement, access, number of openings, method);
   - drilling, in "we" form: **"מחיר לכל קידוח, ללא מינימום הזמנה — גם לקידוח בודד"**;
   - sawing, wire saw, demolition: only as trade practice ("בענף נהוג לתמחר לפי…"), never "אצלנו";
   - never imply a discount for several holes.
2. **Never claim:** insurance (ביטוח), a founding year or years in business, a project or customer
   count, reviews / testimonials / ratings / customer names, a licence or registration (רישיון,
   קבלן רשום), a certification or standard (מוסמך, תקן, ISO, תו תקן), a warranty (אחריות) of any
   kind, "פריסה ארצית", a superlative or a comparison with competitors ("המובילים", "הכי").
3. **No duration as a claim** (owner question Q6 is open): never "תוך X שעות", "ביום אחד", "מספר
   שעות". Allowed: what makes a job longer or shorter, and that a time estimate is given with the
   quote, after we see the job.
4. **No response-time or availability promise:** not מענה מהיר, במהירות, מיידי, דחוף, חירום, 24/7,
   זמינים עכשיו, ללא התחייבות, "נחזור אליכם תוך…". The business is not open 24/7 and has no
   emergency service. Hours as published may be stated: א׳–ה׳ 07:00–18:00 · ו׳ 07:00–13:00.
5. **Removal of the cut concrete (פינוי) is not included on every job** — it is "נקבע בהצעת המחיר"
   / "לפי הסיכום בהצעה". Never "פינוי כלול". (Taking the cut piece out of the wall is part of the
   cut and may be described.)
6. **Engineering and authorities.** Never imply structural work can skip an engineer. In a
   load-bearing element (קיר נושא, קיר הקשחה, קורה, עמוד, רצפה, תקרה, קיר ממ״ד) we cut only by a
   signed plan / written instruction of a מהנדס קונסטרוקציה. A permit is decided by הוועדה המקומית
   לתכנון ולבנייה; anything in a ממ״ד by פיקוד העורף; consent in a shared building by the owners /
   האסיפה הכללית. Never this business, never the reader alone. Name **no** ממ״ד passage system or
   product. Never interpret the phrase "כולל ממ״דים" from the owner's bio.
7. **Capabilities — only what is confirmed** (business-facts §H): the 5 services; door and window
   openings; AC holes; wall removal; drilling into and cutting existing ממ״ד walls (under HFC rules);
   dryer-vent and range-hood holes; elevator shafts in existing buildings; the opening that
   connects a new ממ״ד; concrete core samples; anchor drilling; block walls. Quiet hydraulic
   demolition is a confirmed capability, but it **stays out of the copy** until the owner names
   the tool (Q4) — do not write about it, mention it only as an `[OWNER: Q4]` note. **Not offered — never mention as a service:** asphalt
   sawing, floor-joint sawing (תפרים). **Do not imply** (open owner questions): stitch drilling, a
   named hydraulic tool, a list of core-bit sizes or a maximum depth, apartment merging,
   post-tensioned-slab work, in-house concrete scanning, a sawing price unit of ours.
8. **Area:** גוש דן והמרכז. Only these 14 cities may be named: תל אביב, רמת גן, גבעתיים, בני ברק,
   פתח תקווה, גבעת שמואל, חולון, בת ים, ראשון לציון, הרצליה, רעננה, כפר סבא, נתניה, ראש העין.
   No per-city claim (no "אנחנו הכי קרובים ל…", no local job reference). No location page exists
   and none is linked.
9. **People:** the only named person is אור שוורץ, בעלים. His biography is never extended. No
   customer, no employee name.
10. **Facts come from three places only:** a ✅ row in business-facts; a primary source cited by URL
    (the law on Nevo, oref.org.il, gov.il, a municipal page, a manufacturer's manual); or the
    owner. **Never** from a competitor, a directory or "what is typical". A number without a
    primary source is written qualitatively. General trade knowledge that is already on the live
    site (in `lib/site.ts`, `lib/jobs`, `lib/articles`) may be restated consistently.
11. **Frozen sentences — never edit, split or paraphrase in place** (new text goes beside them):
    - שלחו תמונה של הקיר בוואטסאפ ונגיד לכם אם זה ניסור, הריסה, או קודם מהנדס.
    - מתי צריך אישור קונסטרוקטור לפתיחת פתח? (a guide title)
    - במחיצה שאינה נושאת אין צורך במהנדס, אבל כשיש ספק אם הקיר נושא, הספק עצמו הוא הסיבה להזמין אותו.
    - ניסור יהלום שקט יחסית ובלי רעידות, אבל הוא עדיין עבודה שנשמעת, ותיאום מראש חוסך תלונות באמצע היום.
    - אמרו לנו מה צריך לעבור בחור ואנחנו נתאים את קוטר הקידוח, כולל מרווח לשרוול ולאיטום.
    - מקטרים קטנים למעבר כבל או צינור בודד ועד קטרים גדולים למעברי תעלות מיזוג ואוורור.
    - תוכנית קודם, ניסור לפיה, ואז המבנה בטוח.
    - ניסור בטון או הריסה — מה מתאים לפתח שלי? (a guide title)
12. **No second answer block, no FAQPage on `/` or `/pricing/`, no modal or pop-up, no third button
    in the sticky mobile bar.** A service page keeps exactly one 40–60-word answer block, first.

### B. Query ownership (keyword-map §8) — one URL owns each query

A heading (H1/H2/title) may not use wording another URL owns; link to the owner with that wording
as the anchor instead. Owners today:

| Query family                                                        | Owner                                      |
| ------------------------------------------------------------------- | ------------------------------------------ |
| ניסור בטון · חיתוך בטון ביהלום · קבלן / חברת ניסור בטון · בטון פלוס | `/`                                        |
| שירותי ניסור וקידוח בטון                                            | `/services/`                               |
| ניסור קירות בטון · פתיחת פתח בקיר בטון                              | `/services/wall-sawing/`                   |
| פתיחת דלת בקיר בטון · הרחבת פתח דלת                                 | `/services/wall-sawing/door-opening/`      |
| פתיחת חלון בקיר בטון · הפיכת חלון לדלת                              | `/services/wall-sawing/window-opening/`    |
| קידוח בטון ביהלום · קידוח יהלום בבטון · מה זה קידוח יהלום           | `/services/core-drilling/`                 |
| קידוח בטון למזגן · קוטר קידוח למזגן                                 | `/services/core-drilling/air-conditioner/` |
| קידוח בממ״ד · קידוח בקיר ממ״ד                                       | `/services/core-drilling/mamad/`           |
| קידוח חור למייבש כביסה                                              | `/services/core-drilling/dryer-vent/`      |
| קידוח חור לקולט אדים · חור לוונטה                                   | `/services/core-drilling/range-hood/`      |
| ניסור תקרת בטון · ניסור רצפת בטון                                   | `/services/floor-ceiling-sawing/`          |
| ניסור בכבל יהלום · כבל יהלום                                        | `/services/wire-saw/`                      |
| פירוק בטון · הריסה מבוקרת                                           | `/services/demolition/`                    |
| הורדת קיר בטון · שבירת / הריסת קיר בטון                             | `/services/demolition/wall-removal/`       |
| כמה עולה ניסור בטון · … מחיר                                        | `/pricing/` (no figures)                   |
| ניסור בטון במרכז                                                    | `/service-areas/`                          |
| ניסור בטון או הריסה                                                 | `/guides/sawing-vs-demolition/`            |
| פתיחת פתח ויציבות · איך יודעים אם קיר תומך                          | `/guides/opening-and-stability/`           |
| מתי צריך אישור קונסטרוקטור                                          | `/guides/engineer-approval/`               |
| קידוח יבש או רטוב                                                   | `/guides/wet-vs-dry-drilling/`             |
| פתיחת חלון בקיר חיצוני היתר                                         | `/guides/exterior-wall-permit/`            |
| האם מותר לקדוח בקיר ממ״ד                                            | `/guides/mamad-drilling/`                  |
| עד איזו שעה מותר לקדוח                                              | `/guides/noise-hours/`                     |

Reserved for planned pages (do not use their wording in a heading of another page):
קידוח בטון 4 צול; ניסור פיר מעלית; הוספת מעלית לבניין קיים; חיבור ממ״ד לבית קיים; קידוח ברצפה /
בתקרה; פתח למדרגות בתקרה · פתח יציאה לגג; פירוק מדרגות; הורדת עמוד תומך · ניסור קורת בטון; הזזת
נקודת ביוב; שבירת קיר מרפסת שירות; קבלן קידוח בטון; קיר בלוקים; קידוח עוגנים; בדיקת חוזק בטון;
ניסור בטון ללא אבק; תקרה דרוכה; סדק בקיר בטון; כמה שוקל קוב בטון; איך בוחרים קבלן ניסור בטון;
איחוד דירות; ניסור בטון ב<עיר>.

### C. Routes that exist (a link may point only to one of these)

`/` · `/services/` · `/services/wall-sawing/` · `/services/core-drilling/` ·
`/services/floor-ceiling-sawing/` · `/services/wire-saw/` · `/services/demolition/` ·
`/services/wall-sawing/door-opening/` · `/services/wall-sawing/window-opening/` ·
`/services/core-drilling/air-conditioner/` · `/services/core-drilling/mamad/` ·
`/services/core-drilling/dryer-vent/` · `/services/core-drilling/range-hood/` ·
`/services/demolition/wall-removal/` · `/pricing/` · `/service-areas/` · `/about/` · `/faq/` ·
`/contact/` · `/guides/` · `/guides/sawing-vs-demolition/` · `/guides/opening-and-stability/` ·
`/guides/engineer-approval/` · `/guides/wet-vs-dry-drilling/` · `/guides/exterior-wall-permit/` ·
`/guides/mamad-drilling/` · `/guides/noise-hours/` · `/gallery/` ·
`/privacy/` · `/accessibility/`.

A page that is only planned is written as plain text with "(מתוכנן)" in the notes, never as a link.

### D. Voice and Hebrew mechanics

- Tone: מקצועי · ענייני · רגוע · מדויק. B2B first (קבלני שיפוץ, מהנדסים, מנהלי פרויקטים), then
  homeowners and ועדי בתים. Confidence comes from specifics, never from adjectives.
- Person: "אנחנו" / "בטון פלוס" (feminine singular verbs for the company: "בטון פלוס מבצעת"),
  the reader is "אתם".
- Hebrew only. An English term gets its own bracket once: ניסור בכבל יהלום (Wire Saw).
- Abbreviations use גרש ׳ and גרשיים ״ — ס״מ, ממ״ד, מ״ר, צד ג׳, א׳–ה׳. **Never ASCII ' or " next
  to Hebrew.** Ranges use an en dash (–). Sentence dashes are " — ".
- Phone exactly `055-6601006`. Dates dd/mm/yyyy.
- No emoji in copy. No exclamation marks. No "לחצו כאן" anchors — an anchor names its target.
- Never "זול", "הכי", "מובילים", "מקצועיים ואמינים" filler. Generic reassurance is not content.
- An answer block: a question-form heading in the wording people type, then 40–60 Hebrew words,
  complete in the first sentence, self-contained (no pronoun pointing outside the block).
- CTA ids: `{location}-{action}`; a call button's id ends in `-call`, a WhatsApp button's in
  `-whatsapp` (analytics counts contacts by that suffix).

### E. What "unique" means here (the doorway / swap test)

A block written for one service must be false or odd if pasted onto another service's page. If
swapping the service name still gives a correct page, the block is a template and is rejected.
Each pillar's substance that only it has:

- wall sawing: the rough opening, the lintel / strengthening the engineer specifies, bearing vs
  partition wall, a track-mounted wall saw, corner overcuts, what crosses the cut line.
- core drilling: wet vs dry, the anchored drill stand, the core coming out whole, what must pass
  through the hole (sleeve and sealing margin), post-tensioned cables, drilling heard next door.
- floor / ceiling sawing: a slab is always structural, work on two floors at once, the piece that
  must not fall (support and controlled lowering), water to the floor below, slab types.
- wire saw: no depth limit, pilot holes for threading the wire, the fenced wire path, heavy
  pieces and lifting, temporary supports before a member is released.
- demolition: separate first with diamond cuts, then dismantle; what the element carries; the
  order of dismantling; the debris route; quiet method without vibration to what stays.

### F. Marking uncertainty

- A sentence that needs an owner answer is written with the safe wording and followed, in the
  notes (never in the Hebrew copy), by `[OWNER: question]`.
- A fact that needs a primary source before it ships is followed in the notes by
  `[SOURCE: what to open]`.
- Never fill a gap with a plausible number.

### G. What the proposal leaves untouched

Every existing answer block, FAQ answer, method / site-impact / engineer paragraph, the eight frozen
sentences, the owner biography, titles and meta descriptions. New blocks sit beside the old copy;
where an existing sentence looks wrong, the document says so in a note and leaves it for the owner.

## Appendix B — Decisions taken while writing

Where two sections of this document first disagreed, one rule was chosen and applied everywhere.
Notes in §5–§8 cite these as "D1" … "D18". Each is a proposal for the operator and the owner, not a
change to any register — the keyword-map rows they name are added only when a page is built.

**Query ownership**

- **D1 — inches.** Guide 7.6 owns the conversion ("כמה זה 4 צול בס״מ", "כמה זה צול"); the hole-sizes
  job page (§6.2 C) owns "קידוח בטון 4 צול" only, with a "who sets the diameter" table instead of a
  conversion table.
- **D2 — concrete or block.** Guide 7.9 owns "איך יודעים אם קיר בטון או בלוקים"; the block-wall
  opening page (§6.1 C) carries only what is specific to an opening in blocks.
- **D3 — block walls.** The keyword-map §8.3 row splits in two: the opening wording ("פתיחת דלת / חלון
  בקיר בלוקים") goes to the block-wall opening page; the removal wording ("שבירת / הריסת / פירוק קיר
  בלוקים") goes to `/services/demolition/wall-removal/`, once the owner approves its block-wall
  section and answer-block change together.
- **D4 — the buyer's guide.** Guide 7.2 owns "איך בוחרים קבלן ניסור בטון" and "מה צריך להיות כתוב
  בהצעת מחיר לניסור בטון"; the five pillar headings "מה לברר לפני שמזמינים …" are scoped to their
  service and link to 7.2 once it exists.
- **D5 — moving a sewer point.** No separate page unless the owner confirms sawn floor channels; until
  then it is one heading inside the floor-and-ceiling drilling brief (§6.2 C).
- **D6 — the elevator shaft.** The shaft page (§6.3 C) may be drafted with the three methods on record
  (wire saw, wall saw, core drilling); owner question Q4 can only add methods. It ships together with
  guide 7.7, linked both ways.
- **D7 — wire-saw link sentences.** One set only — the ones in §8 — and both sawing-vs-demolition and
  engineer-approval add `wire-saw` to their related services.
- **D8 — sideways links.** A job page needs at least 2 sideways job links when the registry offers 2
  or more eligible jobs, otherwise at least 1.

**Rules**

- **D9 — the partition rule (the live, owner-approved split).** A concrete partition is cut only after
  a structural engineer confirms in writing that it is not bearing; a block or gypsum partition that is
  clearly not bearing needs no engineer, and when in doubt an engineer decides in writing; a bearing or
  stiffening wall only by a signed plan. One owner question asks whether a block partition ever needs
  the written note.
- **D10 — a hole in a slab.** Drilling follows the live core-drilling rule: an engineer for a
  post-tensioned slab (with the tendon plan), for groups of close holes, for large diameters and
  whenever in doubt; in an ordinary slab, check what is above and below and protect from water.
  Sawing an opening in any slab always needs the engineer. One owner question asks about a single small
  hole in an ordinary slab.
- **D11 — power on site** is always written conditionally ("לפי מה שהעבודה דורשת, כפי שנסכם מראש") until
  the owner says what a job needs and who brings it (§10).
- **D12 — the hours** carry an owner flag wherever new copy prints them (still 🔶 in business-facts §A).
- **D13 — chips.** On every pillar: "באלמנט נושא — רק עם מהנדס" · "הבעלים בשטח"; the third is "ללא מינימום —
  גם לקידוח בודד" on core drilling, "חיתוך נקי ושקט" on wall sawing and demolition, "עמידה בלוחות זמנים" on
  floor/ceiling sawing and wire saw. The homepage keeps its own three.
- **D14 — spelling and terms in new copy:** "תוכנית"; "בית משותף" for the legal term; "צול" (with
  "(אינץ׳)" once where the inch guide explains it); "מהנדס קונסטרוקציה" in rules; the drilling sentence,
  the hours and the area always in their exact form.

**Anchors** — the anchor table every section uses:

| Target                     | Anchor                                                   |
| -------------------------- | -------------------------------------------------------- |
| `/pricing/` from `/`       | כמה עולה ניסור בטון                                      |
| `/pricing/` from a pillar  | the one §8.5 gives that pillar — each pillar has its own |
| `/guides/`                 | מדריכים לניסור וקידוח בטון                               |
| `/services/`               | כל שירותי הניסור והקידוח                                 |
| `/services/core-drilling/` | קידוח בטון ביהלום (never "קידוח ליבות" as an anchor)     |
| `/service-areas/`          | ניסור בטון במרכז on one pillar, אזורי השירות elsewhere   |

**Gaps closed**

- **D15** — each new job-page brief has a one-sentence draft entity line; its steps are written with
  the page.
- **D16** — §5.7 covers `/contact/` and `/guides/` too, and the availability lines that wait for owner
  question Q8 are listed together.
- **D17** — in §7.0, every action no section drafts is marked "deferred".
- **D18** — §8 lists every planned page from §6 and §7, and 7.1–7.5 follow the same `llms.txt` rule as
  7.6–7.10.
