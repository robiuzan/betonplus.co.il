# Business facts — intake sheet

Every claim this site makes must trace to a source. This file is the register of what is **confirmed**
and what is **🔶 unconfirmed**. Nothing here may be filled in by inference, industry norm, or a
competitor's page.

**How to use it:** if you need a fact that is 🔶, do not state it. Write around it, mark the line
`// 🔶 confirm` in code, and make sure the row below exists. When the owner supplies a value, update
the row, update the roster manifest (`Israeli services sites/roster/sites/betonplus.json`) if it is an
identity/NAP/schema field, sync, and remove the marker.

**Never edit `site.config.json` directly** — it is synced from the roster.

**Sections:** A identity · B proof · C commercial terms (no price figures since 2026-10-22; drilling
per hole, no minimum, removal not always included since 2026-10-25) · D media · E coverage ·
F infrastructure · G live surfaces · H capabilities (which jobs) · I legal watch rows · J byline
sign-off log · **K owner questions Q1–Q14** — Q1, Q2, Q5, Q7, Q9 and Q12 answered 2026-10-25 (two
rounds), each with a part still open; Q13–Q14 added 2026-10-26 with the S2 ממ״ד pages; Q10, Q13 and Q14 answered 2026-10-27 together with his approval of the six S2 pages (§J); send the "still open" list under §K as one message.

**2026-10-25, round 1 (owner, via the user):** "ביטוח צד ג׳", "+1,000 פרויקטים" and "משנת 2005" /
"מעל 20 שנה" are **not true** and were removed from the site (§A, §B); the business does drill into
and cut existing ממ״ד walls (§A, §H); אור שוורץ will approve each page under his name (§J).

**2026-10-25, round 2 (owner, via the user):** removal of the cut concrete is **not included on every
job** — it is set in the quote (Q12, §C); drilling is priced **per hole** with **no minimum charge**
(Q2, §C) — the sawing unit is still open; he works with a Home Front Command-approved passage system
but did not name it (Q1, §A); **block-wall jobs are confirmed** (Q5, §H); he said "yes" to the "למעלה
מעשור" sentence but supplied no text (§A); and he **reviewed** the four job pages, the four guides and
the five service pages (§J).

**2026-10-27 (owner, via the user):** he read and approved the six S2 pages (signed —
`ownerApproved: "2026-10-27"`) and the lines changed on 2026-10-26 on pages already under his name
(§J); the ממ״ד pages stay calm (Q10); a structural engineer's written instruction **always** precedes a
hole in a ממ״ד wall (Q13); and the ממ״ד page's scope stands as written — we drill, the passage is not
included (Q14).

---

## A. Identity & history

| Fact                                 | Current value                                                                                                                                                                                                                                                                                       | Source                                                                                                                                                                                                                                                                                                                                                                        | Status                                                                                                                                                         |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand name                           | בטון פלוס                                                                                                                                                                                                                                                                                           | roster manifest                                                                                                                                                                                                                                                                                                                                                               | ✅ confirmed                                                                                                                                                   |
| Legal entity / ח.פ                   | `legalName: "בטון פלוס"`                                                                                                                                                                                                                                                                            | roster, echoed in `lib/site.ts` (`site.legalName`)                                                                                                                                                                                                                                                                                                                            | 🔶 is this the registered entity?                                                                                                                              |
| Founded                              | ~~2005~~ — **none claimed** since 2026-10-25                                                                                                                                                                                                                                                        | roster `foundedYear` set to `null` and synced 2026-10-25 (`site.config.json` has `"foundedYear": null`), so the business JSON-LD no longer emits `foundingDate`; every literal removed the same day — `lib/site.ts` (about answer, trustStats, differentiator), `components/Hero.tsx` (chip + stat), `app/about/page.tsx` (hero lead, AboutPage description, first paragraph) | ❌ **not true** (owner, 2026-10-25) — removed; never reintroduce                                                                                               |
| "מעל 20 שנה"                         | ~~`site.yearsLabel`~~ — deleted 2026-10-25                                                                                                                                                                                                                                                          | was derived from 2005; `site.foundedYear` and `site.yearsLabel` are both gone from `lib/site.ts`                                                                                                                                                                                                                                                                              | ❌ **not true** (owner, 2026-10-25) — removed; never reintroduce                                                                                               |
| Named person                         | **אור שוורץ** — בעלים                                                                                                                                                                                                                                                                               | owner-supplied 2026-08-30                                                                                                                                                                                                                                                                                                                                                     | ✅ name + photo consent given                                                                                                                                  |
| His biography                        | `owner` in `lib/site.ts`                                                                                                                                                                                                                                                                            | his own words, 2026-08-30                                                                                                                                                                                                                                                                                                                                                     | ✅ published on `/about/`                                                                                                                                      |
| Likeness in AI illustrations (owner) | **אור שוורץ** consents to AI-made illustrations that show a synthetic likeness of him, in scenes that never happened, on this public website (hands-on scenes with the company emblem on his polo included). The Hebrew record is `Media Studio/page-images/refs/betonplus/CONSENT.md`, outside git | relayed by the user in chat 2026-10-29 — **a signed copy is still open** (§K Q15). Revocation = a people-free twin under a new slug, the old entry retired                                                                                                                                                                                                                    |
| Technician in AI illustrations       | **אביעד** — the surname `בניה` is never published. Face shown in illustrations; his **first name appears only in captions or notes placed on `/about/`**; never in another caption, alt, schema or metadata                                                                                         | relayed by the user in chat 2026-10-29 — **a signed copy is still open** (§K Q15). Same revocation rule                                                                                                                                                                                                                                                                       |
| His years in trade                   | "למעלה מעשור בענף הבנייה" (his phrasing, a fragment)                                                                                                                                                                                                                                                | owner-supplied 2026-08-30; asked again 2026-10-25 — he said "yes" but supplied no sentence                                                                                                                                                                                                                                                                                    | ✅ conflict gone 2026-10-25 (the 20-year claim is off) — 🔶 **still only the fragment on record**; the bio stays as published until the exact sentence arrives |
| His ממ״ד scope                       | "פתיחת חלונות ודלתות בקירות בטון, כולל ממ״דים" (bio)                                                                                                                                                                                                                                                | his own words, 2026-08-30 — echoed as "פתחים … לממ״דים" in the wall-sawing meta description (`lib/site.ts`), the home meta description (`app/page.tsx`) and `public/llms.txt` (summary + service list)                                                                                                                                                                        | 🔶 **what "כולל ממ״דים" covers is still unknown** (2026-10-25 — the user does not know). Q1 is answered (existing ממ״ד walls: yes); no page interprets the bio |
| Address                              | region only (`מרכז`, `IL`)                                                                                                                                                                                                                                                                          | roster `schema.address`                                                                                                                                                                                                                                                                                                                                                       | 🔶 street address? or deliberate?                                                                                                                              |
| Hours                                | א׳–ה׳ 07:00–18:00 · ו׳ 07:00–13:00                                                                                                                                                                                                                                                                  | `hoursLines` in `lib/site.ts`                                                                                                                                                                                                                                                                                                                                                 | 🔶 marked confirm in code                                                                                                                                      |

**✅ The anonymity problem is solved (2026-08-30).** אור שוורץ, בעלים, is named on `/about/` in his own
words, with a `Person` node in the graph (`#owner`, `worksFor` the business — deliberately **not**
`founder`, see below). He consented to publishing his name and photographs. His four biographical
paragraphs are first-person claims by a real, identifiable person: **nothing in them may be
embellished, extended or "improved".**

**✅ The founding-year conflict is closed (2026-10-25, owner via the user, Q7).** The site used to
claim the business had run **"מעל 20 שנה"** / **"משנת 2005"** (from `foundedYear: 2005`), while he
describes himself as being in construction **"למעלה מעשור"**. The owner says the 2005 / 20-year claim
is **not true**, so it came off every surface the same day: the hero chip and stat tile, the trust
bar, the "why us" card, the `/about/` hero lead, about answer, first paragraph and `AboutPage`
description; `site.foundedYear` and `site.yearsLabel` were deleted from `lib/site.ts`; and the roster
`foundedYear` was set to `null` and synced (`ops/sync-manifest.ps1 -Confirm`), so `site.config.json`
carries `"foundedYear": null` and the business JSON-LD no longer emits `foundingDate`. **Never
reintroduce a founding year or a years-in-business figure** unless the owner supplies a new, true one
and it is recorded here first.

His own **"למעלה מעשור בענף הבנייה"** no longer conflicts with anything. But only that fragment is on
record — not a sentence. Asked again in the 2026-10-25 second round, he answered "yes" without
supplying the text, so it is **still open**: the bio stays exactly as published until he sends the
**exact sentence**, which then ships word for word.

**✅ Q1 answered 2026-10-25 (owner, via the user): he drills into and cuts existing ממ״ד walls.**
In the second round the same day:

1. **Passage system — he uses a Home Front Command-approved passage system, but did not name it.**
   That he works with an approved system is confirmed; **which** one is not. No page may name a
   system, a product or an approval route.
2. **What "כולל ממ״דים" in his bio means** — unknown (the user does not know). The bio stays as
   published — his own words, never "improved" — and **no page interprets it**: nothing may say what
   that phrase covers.

Home Front Command's own FAQ sets the rules for an **existing** ממ״ד: "אסור לחצוב בקירות הממ״ד. יש
להעביר צנרת במעבר תקני", and "אסור לבצע שינויים בחלון הממ״ד"; an AC goes on the inner wall only (per
ת״י 994 part 5), its piping through an HFC-approved passage
([oref.org.il protected-space FAQ](https://www.oref.org.il/heb/questions-answers/protected-space-faq/),
read 2026-10-22/24). The owner also confirmed (2026-10-22) **the opening that connects a new ממ״ד** to
the home (§H).

What this means for copy:

- **The four S1 job pages keep the 2026-10-24 rule** — since 2026-10-26 each also links to the S2
  ממ״ד guide (and the AC page to the ממ״ד job page), with no new claim. Where they mention a ממ״ד they
  carry at most **one neutral sentence** — "בממ״ד חלים כללי פיקוד העורף; בכל שאלה על פתח או קידוח בממ״ד —
  פנו לפיקוד העורף" — linked to oref.org.il, and the AC page may cite reg 19(4) (an AC in a ממ״ד is
  installed per ת״י 994 part 5).
- **S2 ממ״ד pages built 2026-10-26** (built unsigned, signed 2026-10-27, live 2026-10-27 — Pages `ab365e48`) — the guide "האם מותר לקדוח בקיר ממ״ד? כללי פיקוד העורף" and a job
  page for drilling/cutting existing ממ״ד walls (e.g. `/services/core-drilling/mamad/`, H1 "קידוח
  בקיר ממ״ד — למזגן ולמעבר צנרת"). Both must state HFC's rules with the official link — no chiselling
  ממ״ד walls; pipes only through an HFC-approved standard passage; an AC only on the ממ״ד's inner wall
  per ת״י 994 part 5; no change to the ממ״ד window or blast door without HFC approval — **name Home
  Front Command as the decider**, and name no passage system or product (item 1 above: he did not
  name it). Both also say a passage hole is drilled **only on a structural engineer's written
  instruction** — the site's existing ממ״ד rule (`engineer-approval`); 🔶 Q13 asks whether that holds
  for every passage hole.
- **The new-ממ״ד connection page (S3 `connect-new-mamad`) is unchanged** — §I still governs it.

---

## B. Proof & authority — the site's biggest liability

| Fact                | Current value                                                                                                                                                                       | Source                                                  | Status                                                                                                                                                              |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Customer reviews    | none published — the 3 invented testimonials + `/reviews/` route **removed 2026-08-17**                                                                                             | —                                                       | ✅ resolved; real GBP reviews still needed                                                                                                                          |
| Google rating       | —                                                                                                                                                                                   | none                                                    | 🔶 does a GBP exist at all? Asked 2026-10-22 — the owner does not know (Q11)                                                                                        |
| Project count       | ~~`+1,000 פרויקטים בוצעו`~~ — **removed 2026-10-25** from `trustStats` in `lib/site.ts`                                                                                             | was owner-asserted, never evidenced                     | ❌ **not true** (owner, 2026-10-25, Q7) — never reintroduce                                                                                                         |
| Insurance (צד ג׳)   | ~~claimed 4×~~ — **removed 2026-10-25**: `trustStats` and the "why us" card in `lib/site.ts`, the hero chip in `components/Hero.tsx`, and the general FAQ "יש לכם ביטוח?" (deleted) | `grep -rn "צד ג" lib app components` must print nothing | ❌ **not true** (owner, 2026-10-25, Q7) — never claim insurance                                                                                                     |
| Licences / תעודות   | —                                                                                                                                                                                   | nowhere                                                 | 🔶 any certification to show?                                                                                                                                       |
| `schema.sameAs`     | `[]`                                                                                                                                                                                | roster                                                  | 🔶 no off-site profile at all                                                                                                                                       |
| Photos of real work | **none** — the page images are AI illustrations under one site-wide note (§D); `public/images/` holds renderings only                                                               | owner decision 2026-10-29                               | 🔶 real phone photos are still wanted — for a Google Business Profile and to replace renderings one for one; they would be `owner-supplied` entries in the manifest |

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

**✅ Removed 2026-10-25 (owner, via the user, Q7): "+1,000 פרויקטים" and "ביטוח צד ג׳" are not
true.** Both came off every visible surface, together with "משנת 2005" / "מעל 20 שנה" (§A). The
trust items that replaced them (hero chips and stats, trust bar, "why us" cards) use confirmed facts
only: the diamond method, the owner's own engineer rule from his bio (no cut in a load-bearing
element without an engineer), the confirmed area (גוש דן והמרכז) and a "הבעלים בשטח" item resting on
his bio ("אני איש שטח, לא מנהל מרחוק"). A trust-bar item "פינוי — של הבטון שנחתך — כלול" added the
same morning was **replaced in the second round** by "ללא מינימום — גם לקידוח בודד" (Q2), because
removal is not included on every job (Q12, §C). **None of the three removed claims may return** — not
in copy, metadata, schema, `llms.txt` or the live surfaces.

---

## C. Commercial terms

| Fact                                    | Current value                                                                                       | Source                                  | Status                                                                               |
| --------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------ |
| **Price figures on the site**           | **none** — no figure anywhere: copy, titles, descriptions, FAQs, schema, `llms.txt`                 | owner decision 2026-10-22, via the user | ✅ **decided** — a figure returns only with a new owner decision recorded here first |
| ניסור קירות — price from                | ~~`₪150 למ״ר`~~ — **removed 2026-10-24**                                                            | was `services[].priceFrom`              | ✅ off the site (was 🔶, never confirmed)                                            |
| קידוח יהלום — price from                | ~~`₪190 למ׳`~~ — **removed 2026-10-24**                                                             | was `services[].priceFrom`              | ✅ off the site (was 🔶, never confirmed)                                            |
| Pricing unit — **drilling**             | **per hole** — "מחיר לכל קידוח"                                                                     | owner, 2026-10-25 (Q2), via the user    | ✅ **confirmed** — may be stated in "we" form; still no figure                       |
| Pricing unit — **sawing**               | — per running metre? per opening? per m²?                                                           | nowhere                                 | 🔶 open (Q2 answered for holes only) — `/pricing/` keeps sawing in trade wording     |
| Minimum charge / minimum visit charge   | **none** — "ללא מינימום הזמנה", "גם לקידוח בודד"                                                    | owner, 2026-10-25 (Q2), via the user    | ✅ **confirmed** — may be stated                                                     |
| Multi-hole discount                     | —                                                                                                   | nowhere                                 | 🔶 open (Q2 follow-up) — never imply one                                             |
| Removal of the cut concrete (פינוי)     | **not included on every job** — set in the quote ("נקבע בהצעת המחיר")                               | owner, 2026-10-25 (Q12), via the user   | ✅ **confirmed** — never write "פינוי כלול"                                          |
| Warranty / אחריות                       | not claimed                                                                                         | —                                       | ✅ nothing to substantiate                                                           |
| Payment terms, VAT inclusion            | —                                                                                                   | nowhere                                 | 🔶                                                                                   |
| Response speed ("מענה מהיר", "במהירות") | **removed 2026-10-24** from `CtaBanner`, the CTA card, `ContactSection`, `/contact/`, `/thank-you/` | no policy on record                     | 🔶 Q8 — returns only if the owner confirms a real policy                             |
| "ללא התחייבות"                          | **removed 2026-10-24** from the same surfaces                                                       | no policy on record                     | 🔶 Q8                                                                                |

**✅ Decided 2026-10-22 (owner, via the user): no price numbers on the site.** Shipped 2026-10-24 on
branch `seo-job-pages-wave-1` (commit `039f28e`; deployed 2026-10-25, `42b1aa49`): `services[].priceFrom` and the
`priceOf()` / `priceLabel()` / `priceAmount()` helpers deleted; the hero's two price tiles replaced
by confirmed facts ("5 שירותי ניסור וקידוח", "14 ערים באזור השירות"); the sidebar price block, the
`/services/` card prices and the guide's price mention removed; the FAQ "כמה עולה ניסור בטון?"
rewritten. `/pricing/` is now **"כמה עולה ניסור בטון? ממה מורכב המחיר"** — cost factors per service
and a pricing-basis column (`pricingBasis` in `lib/site.ts`); the nav label is "כמה זה עולה?".
`public/llms.txt` states that the site publishes no prices. The old "מחירי התחלה להמחשה בלבד"
disclaimer went with the table it qualified.

**✅ Q2 answered 2026-10-25 (owner, via the user): drilling is priced per hole, and there is no
minimum charge.** Done in code the same day (deployed 2026-10-25, `42b1aa49`; the AC job page with S1
on 2026-10-27): the
`/pricing/` column is now "איך מתמחרים"; the core-drilling row reads "אצלנו: מחיר לכל קידוח, ללא
מינימום הזמנה" while the other rows stay trade practice ("בענף"), and the footnote says which is
which; the `/pricing/` answer block and the general FAQ "כמה עולה ניסור בטון?" say drilling is priced
per hole with no minimum; the trust bar shows "ללא מינימום — גם לקידוח בודד"; the AC job page's first
price factor says the same. **Still open:** the unit he quotes for **sawing** (the answer was about
holes — sawing stays in trade wording) and whether there is a **discount for several holes**. Still
**no figure** — the 2026-10-22 decision stands.

**✅ Q12 answered 2026-10-25 (owner, via the user): removal of the cut concrete is not included on
every job.** It is set in the quote. Done in code the same day: every "included" claim was rewritten
— the pillar bullets, process steps and included lists, with a new first line in each pillar's
excluded list ("פינוי הבטון שנחתך מהאתר — לא כלול בכל עבודה; נקבע בהצעת המחיר"); the two meta
descriptions that said "פינוי כלול" (wall sawing, demolition); `/pricing/` (the "עבודות נלוות" factor,
removal moved from the included list to the extras); the `/faq/` answer "האם אתם מפנים את פסולת
הבטון?"; the `/about/` process paragraph; the "ניקיון ומסירה" process step; and the four job pages.
**Taking the cut piece out of the wall or room is still described** — that is the cut itself; it is
disposal **off site** that is conditional. The trust-bar item "פינוי — כלול" was replaced (§B).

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

| Asset                                                            | Status                                                                                                                                                                                           |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `public/brand/*`                                                 | ✅ the owner's own logo and mark (raster, supplied 2026-10-29) — header/footer `<img>`, JSON-LD `image`/`logo`, the share card and the favicons all derive from his two files                    |
| OG card (`imgquarry.com`)                                        | ✅ in the manifest with sha256 + dimensions                                                                                                                                                      |
| `app/opengraph-image.tsx`                                        | ✅ build-time 1200×630, used by every page via `lib/seo.ts`                                                                                                                                      |
| Photos of completed work                                         | 🔶 **none exist** — see the page images below; the owner's shot lists stay in `docs/photo-briefs/`                                                                                               |
| Team / equipment photos                                          | 🔶 none — the team figure on `/`, `/about/`, `/contact/` is an AI illustration of the two consented people                                                                                       |
| Page images (`public/images/**`, `content/images/manifest.json`) | ✅ from the first approved batch on: AI illustrations made by the Media Studio `page-images` toolkit, approved by the owner on the local site first, written only by the toolkit (CLAUDE.md §15) |
| Disclosure note (`content/images/notice.json`)                   | ✅ owner-approved wording, rendered word for word: a footer line on every page (linking to `/gallery/`), a line under the team figure on `/about/`, the intro of `/gallery/`                     |

**The gap that remains:** a concrete-cutting site with no photograph of concrete being cut. Before/after
openings, core-drilled penetrations and the diamond kit itself are the proof this trade sells on, and
competitors all show them. Real photographs are an owner-supply item. **Never use a stock image, and never
present any image — rendered or photographed — as evidence of a specific job unless it is a real photograph
of that job:** that is the same class of error as the fake reviews.

**✅ Page images — owner decision 2026-10-29 (the user, in chat).** Every content page carries two or more
AI-made illustrations of cutting and drilling in the look of a phone snapshot, instead of waiting for photographs:

1. **Disclosure:** one site-wide Hebrew note, no per-image label — a footer line on every page, a line on
   `/about/`, the intro of `/gallery/` (texts in `content/images/notice.json`, approved with the prompt digest).
2. **What the words may say:** alt text and captions never claim a specific job, city, date, customer, size with a
   unit, rating, price, warranty or duration; they describe what is visible.
3. **People:** only אור שוורץ and אביעד (the table in §A); faces shown; the two other portrait sets the owner
   supplied (איציק מלכי, אלי שמשון) are **not used**; the technician's first name only on `/about/`.
4. **The company emblem** (the round blade and copper plus, text-free) on the technician's polo in about half the
   frames with a person; the lettered logo is never drawn on clothing.
5. **Scope:** all content routes plus the new `/gallery/`; not `/privacy/`, `/accessibility/`, `/thank-you/`, `/404/`.
6. **Limits:** never in `og:image`, JSON-LD or a Google Business Profile; spend cap US$60.

Renderings carry zero Experience weight in the E-E-A-T audit (`docs/eeat-and-trust.md` §6); the honesty rule
moved from the pixels to the words.

---

## E. Coverage

| Fact                  | Current value                       | Source        | Status                  |
| --------------------- | ----------------------------------- | ------------- | ----------------------- |
| `schema.areaServed`   | `גוש דן והמרכז, ישראל`              | roster        | ✅                      |
| Area list (14 cities) | תל אביב … ראש העין                  | `lib/site.ts` | ✅ confirmed 2026-08-30 |
| Area groups           | 3 groups, all inside גוש דן והמרכז  | `lib/site.ts` | ✅ confirmed 2026-08-30 |
| FAQ coverage answer   | names the real area, no wider claim | `lib/site.ts` | ✅ confirmed 2026-08-30 |
| Hero coverage stat    | `גוש דן` / אזור הפעילות             | `Hero.tsx`    | ✅ confirmed 2026-08-30 |
| Minimum job           | none — "ללא מינימום הזמנה"          | owner (Q2)    | ✅ confirmed 2026-10-25 |

**✅ Resolved 2026-08-30 (owner decision).** The service area is **גוש דן והמרכז**, matching
`schema.areaServed` exactly. All four surfaces were aligned in one pass:

1. **ירושלים and מודיעין removed** from `serviceAreas` (16 → 14 cities), and the fourth area group
   ("מחוץ לגוש דן — בתיאום מראש") was deleted.
2. **"פריסה ארצית" removed** from the FAQ answer, replaced by the real city list.
3. **The hero stat "ארצי" replaced** with `גוש דן`.

Rationale, recorded so it is not silently re-widened: a coverage claim wider than the business can
service does nothing for proximity-weighted local ranking, and it generates leads that have to be
declined. Re-widening requires an owner decision and an update to this row.

**✅ Answered 2026-10-25 (Q2): there is no minimum charge** — a single hole is a job ("גם לקידוח
בודד"). That matters for the location silo (`/new-city`) and for `/pricing/`, and it is a selling
point for single-hole jobs (an AC, a dryer vent, a hood duct). **Still open:** whether to publish a
street address for directories (Q11).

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

| Job / capability                                                                                                                     | Status                                                                                                         | Source                                 | Still open                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- | -------------------------------------- | ----------------------------------------------------------------- |
| The five services (wall, core, floor/ceiling, wire saw, demolition)                                                                  | ✅                                                                                                             | roster + `lib/site.ts`                 | —                                                                 |
| Door and window openings, AC drilling, wall removal (S1 job pages)                                                                   | ✅ inside the confirmed services (doors, windows and AC passages are named in his bio)                         | owner bio 2026-08-30                   | typical durations (Q6)                                            |
| Quiet hydraulic demolition                                                                                                           | ✅ **confirmed 2026-10-22**                                                                                    | owner, via the user                    | which tool — splitter/burster, crusher jaws, robot? (Q4)          |
| Elevator shafts in existing buildings                                                                                                | ✅ **confirmed 2026-10-22**                                                                                    | owner, via the user                    | methods beyond wire saw, wall saw and core drilling (Q4)          |
| Openings for **new** ממ״ד rooms (the cut that connects them)                                                                         | ✅ **confirmed 2026-10-22**                                                                                    | owner, via the user                    | the builder builds the ממ״ד to an HFC-approved plan; watch row §I |
| Drilling into and cutting **existing** ממ״ד walls                                                                                    | ✅ **confirmed 2026-10-25** (Q1); uses an HFC-approved passage system (round 2)                                | owner, via the user                    | the system's name — not given; pages name none (§A)               |
| Concrete core samples                                                                                                                | ✅ **confirmed 2026-10-22**                                                                                    | owner, via the user                    | scope against accredited labs (who tests the sample)              |
| Anchor drilling                                                                                                                      | ✅ **confirmed 2026-10-22**                                                                                    | owner, via the user                    | the maker-approved method he uses                                 |
| Asphalt sawing                                                                                                                       | ❌ **not offered** — never target it                                                                           | owner, 2026-10-22                      | —                                                                 |
| Floor-joint sawing (תפרים)                                                                                                           | ❌ **not offered** — never target it                                                                           | owner, 2026-10-22                      | —                                                                 |
| Stitch drilling                                                                                                                      | 🔶                                                                                                             | —                                      | Q4                                                                |
| Block walls (קירות בלוקים)                                                                                                           | ✅ **confirmed 2026-10-25** (Q5)                                                                               | owner, via the user                    | — block-wall sections and a block-wall page are allowed (planned) |
| Vent holes — range hood, bathroom exhaust fan (ונטה), vented dryer (S2 pages `core-drilling/range-hood`, `core-drilling/dryer-vent`) | ✅ inside the confirmed core-drilling service (a round diamond-drilled hole); page-level approval pending (§J) | roster + `lib/site.ts` (core drilling) | the owner confirms when he reads the two pages                    |
| Apartment merging · post-tensioned slab work                                                                                         | 🔶                                                                                                             | —                                      | Q5                                                                |
| Concrete scanning — in-house or a partner?                                                                                           | 🔶 the core-drilling page says scanning is ordered separately                                                  | `lib/site.ts`                          | Q5                                                                |
| Core bits he carries (mm), maximum depth                                                                                             | 🔶                                                                                                             | —                                      | Q3 — blocks the hole-sizes page                                   |

---

## I. Legal watch rows — rules that expire

A rule with an end date gets a row here. **Re-check it at source before every deploy that touches
copy relying on it**, and update the row with the date of the check.

| Rule                                        | What it says                                                                                                                                                                                                                                                                                                                                                                       | Valid                                                                                                                                                                                                                                                                                                                                                                                  | Source                                                                                                                                                                                 | Last checked                                     |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| ממ״ד permit exemption — **temporary order** | Exempt-works regulations (תקנות התכנון והבנייה (עבודות ומבנים הפטורים מהיתר), התשע״ד–2014, sign ו׳1, regs 30א–30ו): one ממ״ד per unit in low-rise or detached housing without a building permit, with Home Front Command approval. The completion notice (45 days) includes a registered structural engineer's confirmation that the frame and stability were not harmed (30ד(4)). | **26.10.2023 – 26.10.2026.** Reg 30ו: requests filed during the period stay covered after it ends. **Re-checked on Nevo 2026-10-27, before the S1+S2 deploy: still "מיום 26.10.2023 עד יום 26.10.2026", no extension listed — lapsed unless extended.** No extension found as of 2026-10-24 — HFC's page says an extension "may be examined"; one undated media piece predicts a year. | [Nevo, the regulations](https://www.nevo.co.il/law_html/Law01/501_065.htm) · [HFC article](https://www.oref.org.il/heb/articles/emergency-preparedness/shelters-protected-rooms/2305/) | 2026-10-24 (research) — 🔶 **expires in 2 days** |

**Consequence for copy:** any page about the opening for a new ממ״ד (S3 `connect-new-mamad`) is
written for the state **after** 26.10.2026 — "expired unless extended", the 30ו carry-over for
requests filed in time, a dated status line — and re-checked on Nevo and oref.org.il before every
deploy that touches ממ״ד copy.

---

## J. Byline sign-off log

A page shows "מאת אור שוורץ" (and `author` / `Person` in its schema) only after he has read and
approved **that page** (content-standards §6). Log each approval here with its date and how it was
given; for a job page, set `ownerApproved` in `lib/jobs/<name>.ts` to the same date.

**✅ Q9 answered 2026-10-25 (owner, via the user): אור שוורץ will approve each page under his name.**
In the second round the same day he **reviewed the pages that exist** — the four job pages, the four
guides and the five service pages — so every current byline is now covered. The four job pages carry
`ownerApproved: "2026-10-25"` (byline, `author` and `Person` now show; live since 2026-10-27, Pages
`ab365e48`, two days after wave 0). **Every new page still needs its own dated row
here** — and, for a job page, its own `ownerApproved` — after he has read it.

| Page(s)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Byline shown?                                            | Owner approval                                                                                        | Status                                             |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| 4 job pages (door-opening, window-opening, air-conditioner, wall-removal)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | **yes** — `ownerApproved: "2026-10-25"` in each job file | ✅ 2026-10-25 — reviewed by him, via the user; the 2026-10-26 changes re-read and approved 2026-10-27 | ✅ signed                                          |
| 4 guides (`/guides/*`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | yes, since 2026-09-06 (`Article.author`)                 | ✅ 2026-10-25 — reviewed by him, via the user                                                         | ✅ signed (2026-10-26 changes approved 2026-10-27) |
| 5 service pages (`/services/<pillar>/`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | yes, since 2026-09-06 (`WebPage.author`)                 | ✅ 2026-10-25 — reviewed by him, via the user                                                         | ✅ signed (2026-10-26 changes approved 2026-10-27) |
| `/about/` bio                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | his own words                                            | ✅ 2026-08-30                                                                                         | ✅                                                 |
| 6 S2 pages: guides `exterior-wall-permit`, `mamad-drilling`, `noise-hours`; jobs `core-drilling/mamad`, `dryer-vent`, `range-hood`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | **yes** — `ownerApproved: "2026-10-27"` in each file     | ✅ 2026-10-27 — read and approved by him, via the user                                                | ✅ signed                                          |
| **Re-read — approved pages changed 2026-10-26** to match the S2 pages (no new claim; each fixes a missing condition or decider, or removal read as included): `engineer-approval` (small-window FAQ adds the permit + local committee; shared-building consent = general assembly / the affected owner, model bylaws s.2; table cell; checklist line; a sources list with the two Nevo laws) · `opening-and-stability` (a ממ״ד opening only if HFC allows it, and the local committee if a permit is needed — answer block and FAQ; a sources list) · `wet-vs-dry-drilling` (scan "in sensitive places, ordered separately"; core removal set in the quote) · `window-opening` (two H2s reworded so the permit guide owns those queries; s.170 condition on unregistered houses) · `air-conditioner` ("per hole, no minimum" replaces the trade wording; one price factor) · `lib/site.ts` (core-drilling: engineer for bearing / stiffening / ממ״ד walls and when in doubt; a post-tensioned slab needs the tendon plan and an engineer; removal set in the quote; drilling is heard next door — wall-sawing FAQ removal wording; HFC decides on a ממ״ד opening in the wall-sawing copy, `/about/` policy and `/faq/`) | unchanged — signed                                       | ✅ re-read and approved 2026-10-27, via the user                                                      | ✅                                                 |
| Any **new** page (S2 onward)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | only after its own approval                              | per page, after he reads it                                                                           | ⏳ log a dated row before ship                     |

---

## K. Owner questions (asked 2026-10-24; Q1, Q2, Q5, Q7, Q9 and Q12 answered 2026-10-25, two rounds; Q10, Q13 and Q14 answered 2026-10-27)

Each answer unblocks named pages. Record the answer in the row it settles, with the date. Send the
"still open" list under the table as one message.

| #   | Question                                                                                                                                                                                                                                                                                                                                                            | Unblocks                                                                                                                                                                                                                                                            | Status                                                                                                                                                                                                                                                                                           |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Q1  | **ממ״ד:** (a) do you drill AC or pipe passages through **existing** ממ״ד walls — with which HFC-approved system? (b) saw openings in existing ממ״ד walls under an HFC-approved plan? (c) only the cut that connects a **new** ממ״ד? What does "כולל ממ״דים" in your bio mean?                                                                                       | the ממ״ד guide, ממ״ד lines on the AC and window pages, any ממ״ד job page (§A)                                                                                                                                                                                       | ✅ **answered 2026-10-25: yes** — he drills into and cuts existing ממ״ד walls (§H); S2 ממ״ד guide + job page unblocked under HFC's rules (§A). Round 2: he **uses an HFC-approved passage system** but did not name it — pages name none. "כולל ממ״דים" — meaning unknown; no page interprets it |
| Q2  | **Pricing:** which unit do you quote — per hole by diameter × thickness, per running metre, per m²? A minimum visit charge? A discount for several holes?                                                                                                                                                                                                           | `/pricing/` wording ("we" instead of "the trade"), the drilling pages                                                                                                                                                                                               | 🟡 **answered 2026-10-25 (round 2): drilling per hole, no minimum charge** — in code the same day (§C). **Still open:** the sawing unit, a multi-hole discount                                                                                                                                   |
| Q3  | **Core bits** you carry (mm) and the maximum drilling depth.                                                                                                                                                                                                                                                                                                        | the hole-sizes page (`core-drilling/4-inch`)                                                                                                                                                                                                                        | ⬜ open                                                                                                                                                                                                                                                                                          |
| Q4  | **Quiet demolition tool** — splitter/burster, crusher jaws, a demolition robot? Do you do **stitch drilling**?                                                                                                                                                                                                                                                      | demolition pages, the elevator-shaft page                                                                                                                                                                                                                           | ⬜ open                                                                                                                                                                                                                                                                                          |
| Q5  | **Block walls? Apartment merging? Post-tensioned slab work? Concrete scanning in-house or by a partner?**                                                                                                                                                                                                                                                           | wave 2 pages; block-wall lines on door and wall-removal pages                                                                                                                                                                                                       | 🟡 **answered 2026-10-25 (round 2): block walls yes** (§H) — block-wall sections on the door and wall-removal pages and a block-wall page are allowed (planned, not built). **Still open:** apartment merging, post-tensioned work, scanning                                                     |
| Q6  | **Typical durations** — an AC hole, a door opening — as ranges.                                                                                                                                                                                                                                                                                                     | answer blocks on the job pages                                                                                                                                                                                                                                      | ⬜ open                                                                                                                                                                                                                                                                                          |
| Q7  | **Insurance, +1,000 projects, founded 2005** (roadmap 1.6–1.8) — keep with proof, or remove?                                                                                                                                                                                                                                                                        | §A, §B; the hero and trust bar                                                                                                                                                                                                                                      | ✅ **answered 2026-10-25: none of the three is true** — all removed from every visible surface, roster `foundedYear: null` synced, no `foundingDate` (§A, §B). Never reintroduce                                                                                                                 |
| Q8  | **Response time and "ללא התחייבות"** — is there a real policy?                                                                                                                                                                                                                                                                                                      | CTA wording (§C)                                                                                                                                                                                                                                                    | ⬜ open                                                                                                                                                                                                                                                                                          |
| Q9  | Will you **review each new page** — and the four guides and five service pages already under your name — before it goes live signed by you?                                                                                                                                                                                                                         | bylines (§J)                                                                                                                                                                                                                                                        | ✅ **answered 2026-10-25: yes**, page by page — and the same day he reviewed the 4 job pages, 4 guides and 5 service pages (§J). New pages: one approval each                                                                                                                                    |
| Q10 | Should the ממ״ד pages be **"calm"** — no seasonal pop-up card?                                                                                                                                                                                                                                                                                                      | `live.config.mjs` calm-page list, when ממ״ד pages exist                                                                                                                                                                                                             | ✅ **yes, 2026-10-27 (owner, via the user)** — both ממ״ד pages stay on the calm list in `live.config.mjs`                                                                                                                                                                                        |
| Q11 | **Google Business Profile** — does one exist? If not, create it. Publish a street address for directories?                                                                                                                                                                                                                                                          | city pages (hard gate), `sameAs`, reviews (§B, §F)                                                                                                                                                                                                                  | ⬜ open                                                                                                                                                                                                                                                                                          |
| Q12 | **What does the price include?** The site said removal of the concrete cut from the job is included (`/pricing/` "כלול במחיר", the `/faq/` answer and, briefly on 2026-10-25, the trust bar "פינוי — של הבטון שנחתך — כלול"). Is that true for every job?                                                                                                           | trust bar, `/pricing/`, `/faq/`, pillar and job pages                                                                                                                                                                                                               | ✅ **answered 2026-10-25 (round 2): no** — removal is not included on every job; it is set in the quote. Every "included" claim rewritten and the trust-bar item replaced the same day (§C, §B). Never write "פינוי כלול"                                                                        |
| Q13 | **Engineer before a ממ״ד passage hole:** in an existing ממ״ד, do you drill the hole for an HFC-approved passage (up to 8″) only with a structural engineer's written instruction — always, or only when the wall, the rebar or the position is uncertain? (HFC says only that one "can" consult a certified engineer — FAQ id 3382; no official text requires one.) | `/guides/mamad-drilling/` and `/services/core-drilling/mamad/` (every line marked `🔶 Q13`), the AC row of the `exterior-wall-permit` table, the ממ״ד note in `public/llms.txt`, and the ממ״ד clause of `serviceDepth["core-drilling"].structural` in `lib/site.ts` | ✅ **2026-10-27 (owner, via the user): always** — the pages' wording approved as written; the Q13 comments in the code now record the answer                                                                                                                                                     |
| Q14 | **The passage itself:** in an existing ממ״ד, do you only drill the hole, or do you also supply or install the HFC-approved passage (and are you certified by its maker)?                                                                                                                                                                                            | `/services/core-drilling/mamad/` — its included / not-included list                                                                                                                                                                                                 | ✅ **2026-10-27 (owner, via the user): the page's wording approved** — we drill the hole; the passage, its installation and sealing are not included. Whether he also supplies or installs passages was not said, so no page claims it                                                           |
| Q15 | **Signed consent for the AI illustrations:** a signed copy from **אור שוורץ** and from **אביעד** agreeing that synthetic likenesses of them appear in illustrations of work on this website (the Hebrew text is in `Media Studio/page-images/refs/betonplus/CONSENT.md`), and — for אביעד — that his first name appears on `/about/`                                | the page images (CLAUDE.md §15); any revocation is a swap, not a delete                                                                                                                                                                                             | 🔶 consent relayed by the user in chat 2026-10-29; **signed copies not yet received**                                                                                                                                                                                                            |

**Still open — send as one list:**

1. **Q2** — the unit he quotes for **sawing** (per running metre, per opening, per m²?), and whether
   there is a **discount for several holes**.
2. **Q3** — the core bits he carries (mm) and the maximum drilling depth.
3. **Q4** — the quiet hydraulic demolition tool (splitter/burster, crusher jaws, robot?), and whether
   he does **stitch drilling**.
4. **Q5** — **apartment merging**? **Post-tensioned slab work**? **Concrete scanning** — in-house or a
   partner?
5. **Q6** — typical durations (an AC hole, a door opening) as ranges.
6. **Q8** — a real response-time policy, and "ללא התחייבות"?
7. **Q11** — does a Google Business Profile exist (create one if not)? Publish a street address?
8. **§A** — the **exact sentence** for "למעלה מעשור בענף הבנייה" (he said "yes" but sent no text).
9. **Q15** — signed consent copies from אור and אביעד for the AI illustrations (the text is in `Media Studio`, `refs/betonplus/CONSENT.md`).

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
