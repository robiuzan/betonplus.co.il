# Content standards — the acceptance bar for Hebrew copy

Every page on betonplus.co.il is judged against this file. It is the gate the `hebrew-copywriter`
agent writes to and the bar the `seo-auditor` and `eeat-trust-auditor` measure against.

---

## 1. The depth bar

Unique **body** words, excluding the ~110 words of site chrome (header nav, footer, sticky CTA,
CTA banner).

| Page type                               | Floor | Current state                                                                                                                      |
| --------------------------------------- | ----- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Service page (pillar)                   | 450   | ✅ 456–574 unique-to-page words since 2026-08-17 (`serviceDepth` in `lib/site.ts`)                                                 |
| Job page (`/services/<pillar>/<job>/`)  | 600   | ✅ 7 live since 2026-10-27 (`lib/jobs/`) — 4 built 2026-10-24 (`check:depth` 1,051–1,086), 3 on 2026-10-26 (1,770–1,904)           |
| Location page                           | 350   | — the silo does not exist yet (Sprint 9 wave 3, gated — roadmap)                                                                   |
| Index (`/services/`, `/service-areas/`) | 250   | ✅ 377 / 434 unique words (waves 3–4)                                                                                              |
| `/pricing/` `/about/` `/faq/`           | 300   | ✅ 602 / 525 / 850 unique words (waves 3–4); `/pricing/` rewritten 2026-10-24                                                      |
| Article (`/guides/`)                    | 900   | ✅ hub + 4 articles shipped 2026-09-06, each over the floor (`lib/articles/`); 3 more (S2, built 2026-10-26) live since 2026-10-27 |
| Legal pages                             | none  | ✅ `/privacy/`, `/accessibility/` are fine as they are                                                                             |

`/pricing/` lost its price table on 2026-10-24 (§6) and became "ממה מורכב המחיר" — re-measure it
against its 300 floor before the next deploy.

**The job-page floor is measured on the export, not on the data.** `npm run check:depth` (after
`npm run build`) reads every `out/services/<pillar>/<job>/index.html`, splits the text inside `<main>`
into its text runs, and drops every run that also appears on another job page or on a pillar page —
the CTA card, the shared checklist headings, the sibling-job cards, the breadcrumb. What remains is the
copy only that page carries; it must reach 600 words. The script exits 1 below the floor. Run it before
every deploy that adds or edits a job page.

Word count alone is not the bar — **generic reassurance does not count toward it.** "מקצועיים,
אמינים, בזמן" is chrome wearing the costume of content. What counts: tolerances, concrete thickness
and reinforcement, access constraints, equipment choice, dust and water management, noise, what a
neighbour experiences, what gets left behind, what the customer must prepare.

---

## 2. The doorway test — mandatory for every service, job and location page

> Replace the service name (or the city name) with a different one. Is the page now correct and
> publishable for that other service/city? **If yes, it does not ship.**

The 5 service pages **pass** as of 2026-08-17: each `serviceDepth` entry carries substance that is
only true for that service (a lintel and a bearing-wall decision for openings; wet/dry and
post-tensioned cables for coring; two-floor work and the piece-that-must-not-fall for slabs; the
no-depth-limit cable and pulley safety zone for wire sawing; separate-then-dismantle for demolition).
Re-run the swap test whenever a page is edited — it is easy to regress into shared reassurance.

For a **job** page, the swap is against its **sibling jobs**: replace "פתיחת דלת" with "פתיחת חלון"
(or "קידוח בטון למזגן" with a dryer vent). If the page still reads as correct, it is a template, not a
page. Each job page must carry substance that is only true for that job — for a door, the rough
opening against the door leaf and the threshold cut; for a window, the facade as common property; for
an AC hole, the installer's lines and the outward slope; for a wall removal, the partition-or-bearing
check and the debris route.

For a **location** page (none exist yet), passing requires **three or more** true, specific items:

- Named neighbourhoods, streets or industrial zones.
- Building-stock reality — 1960s reinforced shear walls versus new post-tensioned slabs, and how that
  changes the cut.
- Access reality — crane access, parking, lift dimensions, water supply for wet cutting, permitted
  working hours in that municipality.
- A real job reference from that city (with permission).
- Travel and scheduling reality for that distance.
- A city-specific FAQ that would read oddly anywhere else.

**If none of those can be said truthfully about a city, that city does not warrant a page.** Record it
in [business-facts.md](business-facts.md) §E rather than padding.

---

## 3. Required blocks per page type

### Service page

1. `<h1>` = the service, matching the title's intent.
2. **Answer block** (§5) — 40–60 words under a question-form `<h2>`.
3. What the service is, and on what substrate — reinforced vs plain concrete, block, stone.
4. **What's included and what isn't** — the most-asked pre-purchase question in this trade.
5. Equipment and method — disc vs wire vs core bit, wet vs dry, and _why_ for this job type.
6. Dust, water, noise and vibration — what the customer and the neighbours actually experience.
7. Safety and structure — when a קונסטרוקטור sign-off is required. **Never imply one isn't needed.**
8. Process (already present — keep).
9. **No price figure** (§6). What drives the price is answered on `/pricing/` and in each job page's
   checklist; link there.
10. 3–5 service-specific FAQs → `FAQPage`.
11. **"עבודות נפוצות"** — a card for each of its job pages, in the static HTML (`jobsForService()`).
12. Related services + (once they exist) related locations.
13. CTA — the `ServiceCtaCard` keeps the `sidebar-*` ids.

### Job page (`/services/<pillar>/<job>/`, since 2026-10-24)

One page per real job people search for, under the pillar it belongs to. Data in
`lib/jobs/<name>.ts`, registered in `lib/jobs/index.ts`, which **fails the build** on an unknown
pillar, a non-ASCII slug, an answer block that is not first, a missing or second `faq` block, an
unknown related job or guide, or an in-copy link to a page that is not built.

1. `<h1>` = the searched phrase this page owns. The phrase is recorded in the query-ownership table in
   [keyword-map.md](keyword-map.md) **before drafting** — one URL owns each query.
2. `metaTitle` is the **bare** subject; the layout template adds `| בטון פלוס`. Never append the
   brand and never pass `absoluteTitle`.
3. **Answer block first** (§5) — its first sentence states the scope: which job, in what element, and
   what this page does not cover.
4. **One decision table** (`table` block → `CompareTable`) — the choice this job turns on, e.g.
   partition vs bearing wall. One table per question; never repeat a table another page already owns.
5. **Rules section** — permits, consent, Home Front Command, noise — written under the legal-content
   policy in §6.
6. **Method for this job** — not the pillar's method restated.
7. **Included / not included.**
8. **Prep, "what to send us" and price factors** — `quoteChecklist` and `priceFactors`, rendered by
   the shared `JobQuoteChecklist` ("מה לשלוח לנו כדי לקבל הצעה" · "ממה מורכב המחיר"). Qualitative
   only — **never a figure**.
9. **4–6 FAQs** (one `faq` block) → `FAQPage`.
10. **Sources** — `sources` → `SourcesList` ("מקורות"), rendered after the FAQ with the fixed line
    "מידע כללי ולא ייעוץ משפטי, נכון ל-dd/mm/yyyy" (§6).
11. **Related** — up to its pillar (breadcrumb, the "חלק מהשירות" line under the hero, and at least
    one in-copy anchor); sideways to every sibling job under the same pillar (the «עוד עבודות באותו
    שירות» grid, built from the registry, up to 4) plus the cross-pillar `relatedJobs` («עבודות
    קשורות») — since 2026-11-13 the build fails below 2 sideways links when the pillar offers 2 or
    more siblings, below 1 otherwise; out to 1–3 guides (`relatedGuides`; the guide shows the job back
    under "עבודות קשורות").
12. **CTA** — `ServiceCtaCard` with the `jobcard-*` ids, body CTAs `job-*`, the final banner
    `finalcta-*`; the WhatsApp link is prefilled with the job (`whatsappText`), so the lead says which
    page it came from.
13. Visible dates (`datePublished`, `dateModified`) — and the byline **only after the owner signs the
    page off** (§6).

### Location page (when the silo is built)

Answer block → city-specific intro → local notes (§2) → the service list → nearby locations →
city FAQ → CTA.

### Index pages

A real introduction, not just a grid. `/services/` should explain how to choose between ניסור and
קידוח; `/service-areas/` should say something true about working across גוש דן — traffic, access,
municipal hours — and link contextually into its children.

---

## 4. Brand voice

- **Tone:** מקצועי · ענייני · רגוע · מדויק. This is a B2B-first trade — contractors and engineers read
  it before homeowners do. Confidence comes from specificity, never from adjectives.
- **Person:** "אנחנו" / בטון פלוס, addressing the reader as "אתם".
- **Favour:** חיתוך מדויק ביהלום · בלי לפגוע ביציבות המבנה · מינימום רעש ואבק · עמידה בלוחות זמנים ·
  מסירה נקייה · הצעת מחיר ברורה.
- **Avoid:** "זול", unevidenced superlatives ("המובילים בישראל"), exclamation spam, and — specifically
  for this trade — any phrasing that implies structural work can skip engineering approval.
- **Avoid promises nobody has confirmed:** "מענה מהיר", "במהירות", "ללא התחייבות" — removed from
  `CtaBanner`, the CTA card, `ContactSection`, `/contact/` and `/thank-you/` on 2026-10-24. They return
  only if the owner confirms a real policy ([business-facts.md](business-facts.md) §C, Q8).
- **"קבלן"** only in neutral use — "מחפשים קבלן ניסור בטון?" — never a claim about licensing or
  registration the business has not documented.
- Emoji: a `✓` inside a UI element is fine; never in body copy.
- **Register reference:** _"פותחים את הפתח בדיוק במקום ובמידה — חיתוך יהלום נקי, בלי סדקים ובלי לסכן
  את יציבות הקיר."_

---

## 5. The answer block (AEO)

Every service page, job page, location page and article opens with one:

- Directly under a **question-form heading** (`<h2>כמה עולה ניסור בטון?`).
- **40–60 words.** Shorter reads thin; longer stops being liftable.
- **Complete in the first sentence.** No "יש כמה גורמים" preamble.
- Self-contained — no pronouns pointing outside the block.
- Contains the concrete number, range or duration where one exists **and is confirmed** — never a
  price (§6).

The example shows the **format** only. Its duration is not a confirmed fact about this business —
typical durations are owner question Q6 ([business-facts.md](business-facts.md) §K). Do not copy it.
(It no longer lists "פינוי" as part of the job: removal of the cut concrete is **not included on every
job** — owner, 2026-10-25, Q12.)

```
## כמה זמן לוקח לפתוח פתח בקיר בטון?
פתח סטנדרטי לדלת בקיר בטון בעובי 20 ס״מ נפתח בדרך כלל תוך 2–4 שעות עבודה, כולל סימון,
ניסור והוצאת האלמנט. עובי גדול יותר, זיון צפוף או גישה מוגבלת מאריכים את הזמן,
ואת ההערכה המדויקת נותנים בבדיקה בשטח.
```

**Rendering rule:** the answer must be in the HTML at first paint — not behind a tab, not
client-fetched. An accordion is acceptable **only** if the content ships in the DOM and is merely
hidden. `components/Faq.tsx` renders every answer unconditionally today — keep that property.

---

## 6. Claims — what may be stated as fact

**Free to state** (identity and NAP from the roster manifest, ✅ in
[business-facts.md](business-facts.md)):

- The brand name, the phone, the email, the hours as published.
- The services offered and what each one is — and the jobs the owner has confirmed (business-facts
  §H).
- The service area as `schema.areaServed` states it.

**Not true — removed 2026-10-25, never to be reintroduced:** "משנת 2005" / "מעל 20 שנה" (or any
founding year or years-in-business figure), "+1,000 פרויקטים", and "ביטוח צד ג׳". The owner said none
of the three is true (business-facts §A and §B, Q7). They were taken off every visible surface, and
the roster `foundedYear` is now `null`, so no `foundingDate` is emitted. These are not 🔶 claims
waiting for proof — they are false, and any reappearance in copy, metadata, schema, `llms.txt` or the
live surfaces is a stop-ship. The owner's own "למעלה מעשור בענף הבנייה" may return only in the exact
sentence he supplies (business-facts §A).

### No price figures (owner decision 2026-10-22)

The site publishes **no price figure anywhere** — not in copy, titles, meta descriptions, FAQs,
tables, schema, `llms.txt` or a WhatsApp prefill. The two 🔶 prices that used to ship
(`₪150 למ״ר`, `₪190 למ׳`) were removed 2026-10-24 together with `services[].priceFrom` and the
`priceOf` / `priceLabel` / `priceAmount` helpers.

What a page **may** say about price:

- **What drives it** — thickness, reinforcement, access, water and power, the number of openings —
  qualitatively (job pages: `priceFactors`).
- **How this business prices drilling — confirmed 2026-10-25 (Q2):** **per hole** ("מחיר לכל
  קידוח") and **no minimum charge** ("ללא מינימום הזמנה" — "גם לקידוח בודד"). These two are facts
  in "we" form, on `/pricing/`, in the FAQ, the trust bar and the drilling job pages — **still without
  a figure**. Never invent a discount for several holes (still 🔶).
- **Everything else as trade practice** — the sawing unit (per running metre / per opening / per m²)
  and the other `pricingBasis` rows stay worded "בענף", never "we": the unit this business quotes for
  sawing is still 🔶 (business-facts §C).
- **Removal of the cut concrete (פינוי) is not included on every job** — owner, 2026-10-25 (Q12). It
  is "set in the quote" ("נקבע בהצעת המחיר" / "לפי הסיכום בהצעה") and belongs in the "not included"
  or "priced separately" lists. **Never write "פינוי כלול"** or list removal off site as included —
  taking the cut piece out of the wall or room is part of the cut and may be described.
- **What to send for a quote** (job pages: `quoteChecklist`).

A figure comes back only with a **new owner decision recorded in business-facts §C first**. Both
greps must print nothing:

```bash
grep -rnE '₪ ?[0-9]|[0-9] ?(₪|ש״ח|ש"ח|שקל)' out/
grep -rnE 'החל מ-|מחיר התחלתי|מחירי פתיחה|מחירי התחלה|המחיר ההתחלתי' app components lib
```

### Where a new fact may come from (the sourcing rule)

A fact in a new or edited page comes from exactly one of three places:

1. A **✅ row** in [business-facts.md](business-facts.md).
2. A **primary source, cited by URL** — the law via Nevo or the Knesset legislation database,
   oref.org.il, gov.il, a municipal page, a manufacturer's manual.
3. **The owner**, recorded in business-facts before the copy ships.

**Never** from a 🔶 line in `lib/site.ts`, a competitor's page, a directory (Midrag, d.co.il, pro.co.il)
or a forum poll — the Sprint 9 research (2026-10-22/24) found competitors and directories
contradicting themselves on prices, wall thicknesses and ממ״ד rules. A number without a primary source
is written qualitatively: "the duct size is in your dryer's manual — we drill to it", not a guessed
diameter.

**Owner-confirmed jobs only.** Nothing may imply a hydraulic tool, stitch drilling, a sawing pricing
unit, a multi-hole discount, a list of bit sizes, apartment merging, post-tensioned slab work or
in-house scanning until the owner answers the matching question (business-facts §H and §K, Q2–Q5).
**Block-wall jobs are confirmed (2026-10-25, Q5)** — block-wall sections on the door and wall-removal
pages and a block-wall page may now be written, from primary sources and the owner, like any other
job.

**Existing ממ״ד walls — confirmed 2026-10-25 (Q1), under Home Front Command's rules.** The business
drills into and cuts existing ממ״ד walls. A page about that work states HFC's rules with the official
oref.org.il link — no chiselling ממ״ד walls; pipes only through an HFC-approved standard passage; an AC
only on the ממ״ד's inner wall per ת״י 994 part 5; no change to the ממ״ד window or blast door without
HFC approval — and names HFC as the decider. The owner confirmed on 2026-10-25 that he works with
an HFC-approved passage system but did not name it, so a page names **no** passage system, product or
approval route, and it never interprets the bio's "כולל ממ״דים" (meaning unknown). The four S1 job
pages, as shipped, keep the 2026-10-24 rule: at most one neutral sentence pointing to HFC.

### Legal content — rules, permits, Home Front Command, noise

Every sentence that states a rule has four parts:

1. **The rule with its conditions** — never the headline alone. The exempt-works regulations' AC
   opening (reg 19) is stated together with reg 2's general conditions and reg 4(a) (an exemption is
   no defence against a civil claim); the model bylaws' s.2 together with s.64 (they apply only where
   no registered bylaw covers the point).
2. **Who decides** — הוועדה המקומית, פיקוד העורף, האסיפה הכללית, the structural engineer. Never this
   business, and never the reader alone.
3. **The line "מידע כללי ולא ייעוץ משפטי, נכון ל-dd/mm/yyyy"** — rendered by `SourcesList` with the
   page's `dateModified` whenever the page has `sources`.
4. **A link to the official text** in the page's `sources` (Nevo, the Knesset legislation database,
   oref.org.il, gov.il, the municipality).

**Time-limited rules** (a temporary order, an expiring track) get a **watch row** in business-facts §I
and are re-checked at source **before every deploy that touches that copy**. The first one: the ממ״ד
permit-exemption temporary order, valid until 26.10.2026.

### The byline — sign-off before signature

A page shows **"מאת אור שוורץ"** — and carries `author` → `#owner` plus the `Person` node — **only
after he has read and approved that page**, logged in business-facts §J. Until then the page ships
**unsigned** with its dates, or waits. Job pages and guides implement this with `ownerApproved` in
`lib/jobs/<name>.ts` or `lib/articles/<name>.ts`, set only after he has read that page. On 2026-10-25
he agreed to approve each page under his name (Q9), and the same day he **reviewed the pages that
existed then**: the four S1 job pages and the four guides (`ownerApproved: "2026-10-25"`) and the five
service pages — logged in §J. The six S2 pages (three jobs, three guides), built unsigned
2026-10-26, he approved on 2026-10-27 (`ownerApproved: "2026-10-27"`), so every bylined page is
signed. **Every new page still needs its own dated approval** before it is
signed.

### Gated claims and hard nos

**Gated — needs a row in [business-facts.md](business-facts.md) and a `// 🔶 confirm` marker:**

- Any project count, any percentage, any "X לקוחות".
- Insurance, licences, certifications, association membership.
- Any founding year or years-in-business figure.
- Any review, testimonial, rating, or customer name.
- Any coverage claim beyond `areaServed` — especially "פריסה ארצית".
- Any warranty term.
- Any superlative or comparative against competitors.
- Any duration, response time or availability promise ("מענה מהיר", "ללא התחייבות" — §4).

**Never, under any circumstance:**

- Write a testimonial. The three invented ones this site once shipped were removed 2026-08-17, and
  the build gate greps for their names — any reappearance is a stop-ship.
- Present a stock image as this business's own work — or **any** image, rendered or photographed, as
  evidence of a specific job, place, date, customer or measurement unless it is a real photograph of
  that job. The page images are AI illustrations of how the work is done (owner decision 2026-10-29,
  CLAUDE.md §15), shown under one site-wide Hebrew note; their alt text and captions describe only what
  is visible and never state a job, a city, a date, a customer, a size with a unit, a rating, a price,
  a warranty or a duration. A caption is not evidence, and the only people ever shown are the two who
  consented (אור שוורץ, and אביעד by first name only on `/about/`).
- Fill a 🔶 with an industry-typical number because it "sounds right".
- Put the owner's name on a page he has not approved.
- Reintroduce "ביטוח צד ג׳", "+1,000 פרויקטים" or "משנת 2005" / "מעל 20 שנה" — the owner said none
  is true (2026-10-25).

### Page images and the content bar

An illustration adds no words to a page: a caption never counts toward the depth floors (`check-depth`
strips `<figure>`), and no page may lean on its picture to clear the doorway-page test — the swap test
is run on the copy with the figures removed. A page without its images still meets every bar here;
the images are an addition, never a substitute (CLAUDE.md §15).

---

## 7. Hebrew mechanics

- Hebrew only in user-facing strings; no mid-sentence language mixing. An English equipment term gets
  its own clause (as `ניסור בכבל יהלום (Wire Saw)` already does).
- Israeli formats: `055-6601006`, `dd/mm/yyyy`, en dashes in ranges (`2–4 שעות`). (`₪` goes with
  the number — but no price figure is published, §6.)
- Hebrew abbreviations use גרש `׳` and גרשיים `״` — `למ״ר`, `למ׳`, `ס״מ`, `צד ג׳`. Never ASCII `'` `"`.
- Write the plain value in the content file — the component adds `dir="ltr"` isolation. Never put
  markup in the content file.
- Copy lives in `lib/site.ts`, `lib/articles/` or `lib/jobs/` — never in JSX.

---

## 8. Before publishing

- [ ] Meets the §1 floor with **specific** content — job pages: `npm run check:depth` passes (≥600
      unique-to-page words on `out/`).
- [ ] Passes the §2 substitution test — job pages against their sibling jobs.
- [ ] Opens with a §5 answer block — job pages: the scope in its first sentence.
- [ ] Owns its query in the [keyword-map.md](keyword-map.md) §8 ownership table, and no other URL targets
      it.
- [ ] Every claim is either free (§6) or carries a 🔶 and a business-facts row; every new fact comes
      from a ✅ row, a primary source cited by URL, or the owner.
- [ ] **No price figure** — both §6 greps print nothing.
- [ ] No unconfirmed promise ("מענה מהיר", "במהירות", "ללא התחייבות").
- [ ] Every legal sentence has its conditions, who decides, the "מידע כללי ולא ייעוץ משפטי, נכון ל-"
      line and an official link; a time-limited rule has its business-facts §I watch row.
- [ ] A byline only if the owner's sign-off is logged in business-facts §J.
- [ ] No frozen sentence touched — the sentences the approved announcement-bar lines quote
      (`content/live/_campaigns.mjs`, each line's `source`) stay verbatim, unsplit by a link, and
      visible; `node scripts/live/check-live-register.mjs` passes after any content edit.
- [ ] 2–3 contextual in-copy links with descriptive Hebrew anchors — to pages that are built
      (`scripts/check-links.mjs` fails the build otherwise).
- [ ] Hebrew punctuation correct; LTR islands isolated.
- [ ] `npm run lint && npm run typecheck && npm run format:check && npm run build` clean.
