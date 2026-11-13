# Competitive set — בטון פלוס

Who this site competes with, what they do well, where they are weak, what to learn honestly and what
never to copy — plus the query watchlist and the monthly AI probe set.

> ⚠️ **What this file is and is not.** Every row below is an observation with a date, from the
> WebSearch tool, Google autocomplete and direct page fetches (2026-10-22/24) — **not a Google.co.il
> SERP** and not a ranking. "Appeared in N result sets" means the domain showed up in N WebSearch result
> lists across the research sweeps, nothing more. No traffic, volume or difficulty figure is used; the
> Ahrefs and Similarweb connectors are not authorised. Page counts come from each site's own sitemap or
> menu on the date given. Re-observe before acting on any row older than a quarter.

The demand behind all of this is in [keyword-universe.md](keyword-universe.md); who owns which query on
this site is [keyword-map.md](keyword-map.md) §8.

---

## 1. The shape of the market (2026-10-22/24)

Structural facts, observed across the sweeps:

- **Directories and portals hold the head terms and the question layer.** In standard WebSearch mode
  midrag.co.il appeared in more result sets than any other domain (85), then d.co.il (55) and inn.co.il
  (34). In 30 standard runs on sawing jobs, zero sawing-contractor URLs appeared; extended mode showed
  contractors in 15 of 17 runs. The two modes see different webs, and so may Google.
- **Contractors buy their way into the question layer** with labelled advertorials on news portals
  (inn, kipa, kikar, jdn, israelhayom, bizportal). The links observed carry no `rel="sponsored"` or
  `nofollow` — a Google link-spam risk for the buyers.
- **Job pages are table stakes.** Of 19 sawing-contractor sitemaps crawled on 2026-10-22, a door-opening
  URL exists on 19, window 18, stairs 18, balcony 18, ממ״ד 17, beams 16, columns 15, widening 12,
  elevator shafts 7. betonplus had none until the four built on 2026-10-24.
- **Nobody cites the rules.** Legal and ממ״ד answers on contractor sites link to no official source;
  Home Front Command's own FAQ never surfaced in any result.
- **Everybody contradicts their own prices** across pages — every deep-read contractor did.
- **Schema is thin.** In the sawing sweep's sample of about 45 competitor pages, only two
  (avnei-habarzel's service pages) emitted FAQPage; the deep reads found FAQPage mostly on hubs and
  price pages, Service schema almost nowhere, and few dates or named authors on job pages.
- **The depth bar rose in Q3 2026.** New pages from the movers run 1,700–2,600 Hebrew words with 16–30
  question-led H2s, cost-factor tables and permit sections.
- **Their moat is proof:** real job photos, owner videos, Google reviews. Only the owner can close that
  gap (Google Business Profile, photos, short phone videos).

## 2. Where this site is ahead — by inspection of our own repo

| Asset                      | Detail                                                                                    |
| -------------------------- | ----------------------------------------------------------------------------------------- |
| One source of facts        | every fact from `lib/site.ts`; no price to contradict (no figures, owner 2026-10-22)      |
| Structured data            | GeneralContractor, Service, FAQPage on visible FAQs, BreadcrumbList, Person, dates        |
| Answer-first pages         | 40–60-word answer blocks, question H2s, comparison tables                                 |
| Cited rules (job layer)    | official sources linked, "מידע כללי ולא ייעוץ משפטי, נכון ל-…" on legal content           |
| WhatsApp prefilled per job | two of the five deep-read contractor sites (concrete-pro, easyconcrete) have no WhatsApp  |
| Gaps nobody fills          | elevator shafts done properly, anchors, core samples, quiet demolition, new-ממ״ד openings |

## 3. Where this site is behind

| Gap                                    | Consequence                                                           |
| -------------------------------------- | --------------------------------------------------------------------- |
| No photos or video of real work        | the trade sells on proof, and every deep-read contractor shows it     |
| Google Business Profile status unknown | absent from the local pack; no review path                            |
| Zero reviews                           | real, attributed reviews only — never a widget we cannot source       |
| 7 job pages (live 2026-10-27)          | competitors run 12–36 each                                            |
| No prices                              | price queries are an expected loss (keyword-map §8.4)                 |
| 7 guides (3 of them live 2026-10-27)   | competitors run 25–60 articles each (concrete-pro, aloni, sela-nisur) |
| Brand collision                        | concrete-plus.co.il (§6)                                              |

---

## 4. The competitor register

### 4.1 Summary

| Site                 | Kind                    | Scale (observed)                                                                     | Appeared in (result sets) | Observed   |
| -------------------- | ----------------------- | ------------------------------------------------------------------------------------ | ------------------------- | ---------- |
| concrete-pro.co.il   | contractor              | 123 sitemap URLs · 36 job pages · 47 location pages · ~25 articles · since 2018      | 12                        | 2026-10-24 |
| sela-nisur.co.il     | contractor              | ~140 URLs · 17 job pages · 60 articles · 32 case studies · 5 regional pages          | 15                        | 2026-10-24 |
| avneisapir.co.il     | contractor              | ~111 URLs · 12 drilling job/size pages · 34 posts · 16 project pages · 14 area pages | 16                        | 2026-10-24 |
| aloni-drilling.co.il | contractor              | ~125 URLs · 23 job pages · 39 location pages · 42 articles · since 2020              | 9                         | 2026-10-24 |
| easyconcrete.co.il   | lead site (see below)   | ~173 sitemap URLs · 97 location pages · 2 information pages · since 2017             | 11                        | 2026-10-24 |
| midrag.co.il         | review / lead directory | ~3,300 job × city pages (an estimate: 15 job types × ~220 cities) · 9 articles       | 85                        | 2026-10-24 |
| inn.co.il + portals  | news, paid content      | 7 concrete-cutting advertorials (2018–2024) on inn alone                             | 34 (inn)                  | 2026-10-24 |

### 4.2 concrete-pro.co.il — פרו בטון

**Scale:** 123 sitemap URLs on 2026-10-24 (97 pages + 26 posts). 36 job pages (one per job, H1 =
searched phrase), 47 location pages (44 sawing/drilling: 40 cities + 4 regions; 3 regional demolition),
about 25 articles. Homepage published 2018-12-28. Named owner (אליישיב רומי) on `/אודות/`.

- **What works:** one URL per job — 11 of 12 job phrases we searched have a dedicated page; a 5-table
  price list; a 39-photo gallery of real jobs; YouTube Shorts with VideoObject; 2026 refreshes with
  first-person field cases (TA, Jerusalem, the engineer-approval article); old URLs consolidated with
  301s. Its articles overlap our three guides (sawing vs breaking, opening checks, engineer approval).
- **Where weak:** most job pages, the price list and most city pages carry **no JSON-LD**; no
  LocalBusiness anywhere; 550–800-word generic job pages, some "how much" H2s give no number; door
  price 1,200 / 1,400 / 1,500 ₪ on three pages; two sets of opening hours; **no WhatsApp**; review
  evidence is 2021 screenshots; articles signed by a team, not the owner.
- **Learn honestly:** the job-per-URL layer; the field-case _format_ (problem → options → what was done
  → result) for real jobs only; a "details we need for a quote" checklist.
- **Never copy:** "cheapest in Israel" / "100%" superlatives, unverifiable client logos, a Service
  Offer with an arbitrary single price, per-city boilerplate.

### 4.3 sela-nisur.co.il — סלע ניסור בטון

**Scale:** ~140 URLs; 9 service pages and 17 sub-service pages (drilling by purpose, door and window
openings, element pages); 60 articles since 2025-02, about one a week since July 2026; 32 dated case studies; 5 regional
pages. Owner חיים בן שימול (הנדסאי בניין) is the visible author on every page.

- **What works:** a named author on everything; dated case studies with field photos; owner videos on
  service pages; long question-led 2026 articles (adding a ממ״ד, an elevator in an existing building);
  brand names in autocomplete.
- **Where weak:** prices and units contradict (₪150 labelled למטר, למטר רץ and למ״ר in different
  places); ממ״ד rules stated with no source; 27 of 60 articles never link to a money page; case studies
  are 65–91 words; no Service or VideoObject schema; testimonials with no source link; "מעל עשור" and
  "החברה המובילה" unverifiable.
- **Learn honestly:** a named reviewer on every page — for us, "מאת אור שוורץ" only after he has read
  and approved the page; dated case studies, written deeper; every article links to a money page.
- **Never copy:** "פריסה ארצית", "מעל עשור", "החברה המובילה", an insurance line, numbers in a price
  matrix the owner has not given.

### 4.4 avneisapir.co.il — אבני ספיר

**Scale:** ~111 URLs; 6 drilling-by-job pages + 6 diameter pages (2–12 inch); 34 posts; 16 project
galleries; 14 area pages (11 cities + 3 regions). Named owner, Jerusalem address. **Stale:** last
service update 2025-08-14, last post 2025-08-27. Its footer lists the same street address that
sela-nisur's schema carries (observed 2026-10-24; any relationship not verified).

- **What works:** a job → bit-diameter table on its drilling page (AC, dryer, hood, vent, gas,
  drainage…, inches converted); owner YouTube clips on service pages; process copy that reads like site
  experience; question posts with demand (`עד איזה שעה מותר לקדוח`, `האם מותר לקדוח בממ״ד`, `כמה זה צול`).
- **Where weak:** contradictory prices on 10+ pages, and a ₪2,000–2,500 minimum hidden under "from ₪450"
  headlines; legal posts cite nothing; thin project pages; Yoast-default schema only; DIY posts that
  draw people who will not hire; no anchor, core-sample, elevator or quiet-demolition page.
- **Learn honestly:** one owner-checked diameter table (only the sizes the owner confirms, Q3); the
  structure of a "what makes up the price" list, without numbers. Its hidden minimum is our contrast:
  this business has **no minimum charge** (owner, 2026-10-25) — said plainly, with no figure.
- **Never copy:** prices in titles, the reservist hook, review widgets or counts we cannot source.

### 4.5 aloni-drilling.co.il — אלוני ניסור וקידוח בטון

**Scale:** ~125 URLs; 23 job pages (14 sawing, 5 diameter, 4 drilling-by-use); 39 location pages (11 of
our 14 cities); 42 articles, 2022-12 to 2024-10-30, nothing newer. Founder אלון מזור; based in צור
הדסה.

- **What works:** exact-match job titles; the founder at the saw in photos; 4 captioned job videos; 25
  Google reviews (5.0) linked to the profile; WhatsApp prefilled to the founder; a footer linking every
  job and city.
- **Where weak:** **1 צול = 2.634 cm** on two pages (it is 2.54); AC hole priced ₪290 / ₪490 / ₪200–550
  on different pages; `₪150 למ״ר` in a title over a per-metre body; doorway-like newer city pages; no
  LocalBusiness, Service or Offer; stale since 2024; a pricing-page clause that shifts damage risk to
  the client.
- **Learn honestly:** an accurate size table; an honest pre-cut checklist of who checks what (engineer,
  client, contractor) instead of a blanket disclaimer; a review link sent after every job.
- **Never copy:** "best price" guarantees, availability "בכל שעה ובכל יום", paid "in the media" links.

### 4.6 easyconcrete.co.il — קל בטון

**Scale:** ~173 sitemap URLs; a page per installer job (10), per diameter (4) and per opening or element
(20); 97 location pages (89 towns + 8 regions); 2 information pages (noise hours, an inch calculator);
no blog. Oldest pages 2017. **Its own terms of use say it is not a concrete-cutting company** but a
site that passes enquiries to tradespeople; calls are routed and recorded through Paycall.

- **What works:** a page for every installer job; price grids; fresh sitemap dates through 2026; the
  noise-hours and inch-conversion pages that catch large question families; a sticky mobile call bar.
- **Where weak:** the E-E-A-T contradiction above (LocalBusiness schema and "18 years" on a site that
  says it is not the contractor); experience given three ways; an AC hole diameter of 20–25 cm and an
  inch of 2.634 cm; the 10 Google reviews on display (of 11) all timestamped within about 75 minutes on
  one day; WordPress 5.4; no WhatsApp.
- **Learn honestly:** cover the installer jobs; answer the noise-hours and inch questions — with
  sources and the correct numbers.
- **Never copy:** an anonymous lead-gen front presented as the contractor; the logo wall; review
  bursts; 97 city pages without local proof.

### 4.7 midrag.co.il — מידרג (directory)

**Scale:** about 3,300 job × city pages for this sector — an estimate (15 job types × ~220 cities),
not a count; 9 sector articles (price and tips, published 2025-07 to 2025-10, edited up to 2026-01);
sector hub with 324 reviews; only
about 8 distinct concrete pros seen across every page fetched.

- **What works:** domain strength — the most frequent domain in every sweep and the source AI answers
  lean on for this trade's questions; price articles with Article + FAQPage; an expert-vote Q&A format;
  fresh reviews on the hub; brand searched with the trade (`מידרג קידוח בטון`).
- **Where weak:** templated 88–223-word city pages; its own articles contradict each other (a 4-inch
  hole at 150–350, 500–800 and 500–1,000 ₪; an engineer needed "above 6 inch" and "above 12 inch");
  1 inch = 2.63 cm; no canonical tags; no named author; says a pipe hit during drilling is "not the
  driller's responsibility" without answering the fear.
- **Learn honestly:** the job-type list (how customers name jobs); answer the questions it answers in
  two sentences, at depth and with sources; answer "who is liable if a pipe is hit" with the owner's
  real checks.
- **Note:** a listing is a business choice for the owner (by its own terms, pay per closed deal, no
  monthly fee). This file makes no claim about whether betonplus is listed.

### 4.8 inn.co.il and the advertorial portals

**Scale:** inn alone holds 7 concrete-cutting advertorials (2018–2024) bought by 7 different firms, the
byline literally "תוכן שיווקי". A city-less 430-word 2018 piece appeared for 18 local queries. Related
labelled pieces were seen on kipa, kikar, jdn, israelhayom (linking to concrete-plus.co.il) and
bizportal; ynet and calcalist also appear often in the result sets.

- **What works:** a trusted domain carries thin pages; short declarative sentences that AI answers
  lift; a preparation checklist (three-phase power or a generator, a water point, clearing the room,
  telling the neighbours) that answer engines repeated.
- **Where weak:** no real H2s, tables or FAQs; never updated; the 2018 price range is buried in the 6th
  section, so engines missed it; links unlabelled.
- **Learn honestly:** put the answer first; a visible preparation checklist from the owner's practice
  (the power question is 🔶 until he answers).
- **Never copy:** paid articles for links. If the owner ever buys exposure, it is labelled, its links
  carry `rel="sponsored"`, and it uses only facts from `lib/site.ts`.

### 4.9 Seen often, not deep-read

Appearances in WebSearch result sets, 2026-10-22/24. Re-read the top ones at the next quarterly review.

| Domain                | Appeared in | One-line observation                                                              |
| --------------------- | ----------- | --------------------------------------------------------------------------------- |
| d.co.il               | 55          | directory; the only itemised public price list (undated); in 30 of 41 local runs  |
| pro.co.il             | 26          | directory with drilling price pages                                               |
| b144.co.il            | 16          | a category page for all 14 of our cities, templated                               |
| hayaalom.com          | 12          | 2026 guides on ממ״ד rules and shared-building window permits                      |
| yahalomi.co.il        | 10          | city pages; 2026 price and duration articles                                      |
| sawing.co.il          | 10          | a landing page for plumbing contractors                                           |
| avnei-habarzel.com    | 9           | the only FAQPage-marked service pages seen (load-bearing, ceiling openings)       |
| cemento.co.il         | 9           | TAMA and ממ״ד demolition pages                                                    |
| a-beton.co.il         | 8           | AC and diameter pages                                                             |
| powerdrilling.co.il   | 7           | the only stitch-drilling explainer seen; a city page 77% identical to its sibling |
| yahalom-d.co.il       | 7           | a long urban-renewal guide (2026-08)                                              |
| concrete-sawing.com   | 7           | a hub + 8 spokes on load-bearing openings and floor cutting (2026-03 to 2026-09)  |
| nisur.net             | 6           | large-diameter page; stairs-for-elevator post                                     |
| top-renovations.co.il | 5           | ממ״ד drilling rules article                                                       |
| nisur.co.il           | 4           | an overhead-drilling page                                                         |

---

## 5. What never to copy — the short list

- Unlabelled advertorials, or any paid link without `rel="sponsored"`.
- A price in a title, or any number the owner has not given (the site publishes none).
- Review widgets, review counts, client logos or testimonials we cannot source to a real person.
- Years-in-business, "the leading company", "nationwide", "cheapest", "100%".
- City pages without a real local job and real local procedures.
- A competitor's text, structure or facts. Their errors (the 2.634 cm inch, contradictory prices) are
  a reason to be right, not material.

## 6. Brand confusion — concrete-plus.co.il

concrete-plus.co.il is the literal English rendering of "בטון פלוס" and belongs to a different business
("מקצוענים פלוס"). Observed 2026-10-22: it appeared for `קידוח עוגנים בבטון`, runs a center hub
(`/ניסור-בטון-במרכז/`), a `/קבלן-ניסור-בטון/` page and English "near-me" slugs, and has a labelled
advertorial on israelhayom. For the brand query `בטון פלוס ניסור`, inn.co.il held two of the nine
WebSearch results and betonplus.co.il was not among them (2026-10-22).

What helps: a verified Google Business Profile under the exact name; identical NAP on d.co.il, b144 and
easy.co.il, added to `sameAs`; the brand name spelled the same everywhere. Brand queries are in the AI
probe set (§8) and the watchlist (§7).

---

## 7. Query watchlist

A small, stable set across the clusters. **Baseline from the Search Console export taken before the
Wave 0 deploy**, then monthly. Ownership is in keyword-map §8, not here.

| #   | Query                       | Cluster      | Why watch it                                      | Baseline |
| --- | --------------------------- | ------------ | ------------------------------------------------- | -------- |
| 1   | ניסור בטון                  | head         | the home page's head term                         | —        |
| 2   | קבלן ניסור בטון             | provider     | new home wording (2026-10-24)                     | —        |
| 3   | בטון פלוס                   | brand        | the concrete-plus collision                       | —        |
| 4   | ניסור בטון במרכז            | local        | the retitled `/service-areas/`                    | —        |
| 5   | ניסור בטון בתל אביב         | local        | Wave 3 baseline                                   | —        |
| 6   | קידוח בטון ביהלום           | pillar       | the retitled core-drilling pillar                 | —        |
| 7   | פתיחת דלת בקיר בטון         | doors        | S1 job                                            | —        |
| 8   | פתיחת חלון בקיר חיצוני היתר | windows      | S1 job now, S2 permit guide later                 | —        |
| 9   | קידוח בטון למזגן            | AC           | S1 job                                            | —        |
| 10  | הורדת קיר בטון              | wall removal | S1 job; the retitled demolition pillar next to it | —        |
| 11  | איך יודעים אם קיר תומך      | questions    | the new stability H2                              | —        |
| 12  | קידוח חור למייבש כביסה      | vent holes   | S2 baseline                                       | —        |
| 13  | קידוח בטון 4 צול            | hole sizes   | S2 baseline                                       | —        |
| 14  | האם מותר לקדוח בקיר ממ״ד    | ממ״ד         | S2 baseline                                       | —        |
| 15  | עד איזה שעה מותר לקדוח      | questions    | S2 baseline                                       | —        |
| 16  | הוספת מעלית לבניין קיים     | elevators    | S3 baseline                                       | —        |
| 17  | כמה עולה ניסור בטון         | price        | an expected loss — watched, not chased            | —        |

## 8. Monthly AI probe set

Ask each question, logged out, in ChatGPT (search on), Perplexity, Gemini and Google AI Overviews, in the
first week of each month. Record which sources each answer cites and whether betonplus.co.il is among
them. Pair it with the GA4 segment for AI referrers (chatgpt.com, perplexity.ai, gemini.google.com,
copilot.microsoft.com).

| #   | Question                                            |
| --- | --------------------------------------------------- |
| 1   | מי עושה ניסור בטון בתל אביב?                        |
| 2   | חברת ניסור בטון מומלצת במרכז                        |
| 3   | מה זה בטון פלוס?                                    |
| 4   | עד איזו שעה מותר לקדוח בבניין משותף?                |
| 5   | האם מותר לקדוח בין 14 ל-16?                         |
| 6   | האם מותר לקדוח בקיר ממ״ד?                           |
| 7   | איך מחברים ממ״ד חדש לבית קיים?                      |
| 8   | כמה זה 4 צול בס״מ?                                  |
| 9   | איזה קוטר קידוח צריך למזגן?                         |
| 10  | האם צריך חור בקיר למייבש כביסה?                     |
| 11  | איך יודעים אם קיר תומך?                             |
| 12  | מתי צריך אישור קונסטרוקטור לפתיחת פתח בקיר?         |
| 13  | האם צריך היתר לפתיחת חלון בקיר חיצוני בבניין משותף? |
| 14  | איך מורידים קיר בטון בדירה בלי לפגוע במבנה?         |
| 15  | מה ההבדל בין ניסור בטון לשבירה בפטישון?             |
| 16  | קידוח יבש או רטוב — מה ההבדל?                       |
| 17  | מה זה קידוח יהלום?                                  |
| 18  | איך מוסיפים מעלית לבניין קיים?                      |
| 19  | אפשר לקדוח בתקרה דרוכה?                             |
| 20  | כמה עולה לפתוח דלת בקיר בטון?                       |

### Probe log

One row per engine per question per month. "Cited" lists domains in the order the answer cites them.

| Date | Engine | Q#  | Cited (domains) | betonplus cited? (URL) | Note                                                             |
| ---- | ------ | --- | --------------- | ---------------------- | ---------------------------------------------------------------- |
| —    | —      | —   | —               | —                      | first run due in the first week after the S1 deploy (2026-10-27) |

---

## 9. Cadence

- **Monthly:** the watchlist (§7) from Search Console, and the AI probe set (§8). Date every row.
- **Quarterly:** re-read the top five contractors (sitemap counts, new job pages, freshness) and the
  top two from §4.9; feed new phrases into keyword-universe.
- **At 30/60/90 days after each deploy:** the ownership rules in keyword-map §8 (merge, retitle,
  review).
- **On any drop:** check whether it is us (a change we shipped) or them (a competitor move) before
  acting. Most drops are neither — they are normal variance.
