# Keyword map — בטון פלוס

The search model for a diamond-cutting contractor in גוש דן. Titles, H1s and descriptions are all
generated from the formulas in §3–§5; the `seo-metadata` skill is the mechanics.

**§8 is the query-ownership table — the only place that says which URL owns which query.** Write a
page's row there before anyone drafts the page. The research behind it lives in
[keyword-universe.md](keyword-universe.md) (every searched phrase, no ownership), the competitors and
the watchlist in [competitors.md](competitors.md), and the order of work in
[content-calendar.md](content-calendar.md).

> Evidence: WebSearch tool / Google autocomplete, 2026-10-22/24, not a Google.co.il SERP. No search
> volumes or rankings are claimed anywhere in this file — autocomplete presence is the demand signal.

---

## 1. The head term

**ניסור בטון** is the head. It carries the volume, and it is the term contractors and homeowners both
use. **קידוח בטון** is a near-equal second head with a different buyer — plumbers, electricians and
HVAC installers looking for a penetration, not an opening.

The site's own framing is `ניסור וקידוח בטון`, which is right: the two heads sit together in the root
title and split at the service level.

Note the vocabulary split that matters for matching:

- **ניסור** / **חיתוך** בטון — used interchangeably by searchers (`חיתוך בטון ביהלום` autocompletes).
  Cover both.
- **קידוח בטון** is what people type. **קידוח יהלום** works only next to `בטון` or a job
  (`קידוח יהלום בבטון`, `קידוח יהלום למזגן`); next to a city it means the diamond trade (§6).
  **קידוח ליבות** / **קידוח קורים** are trade words with no autocomplete — copy, not titles.
- **הריסה מבוקרת** has no autocomplete. Searchers say `הורדת` / `שבירת` / `הריסת קיר בטון` and
  `פירוק בטון` — so the pillar title changed on 2026-10-24 (§3.1) and `הריסה מבוקרת` stays in copy.
- **פתיחת פתח** — the _outcome_ homeowners search for. Since 2026-10-24 the outcome is served at job
  level: `פתיחת דלת בקיר בטון`, `פתיחת חלון בקיר בטון` (§2, Tier 1b).
- **צול** — hole sizes are searched in inches (`קידוח בטון 4 צול`, `כמה זה 4 צול בס״מ`). The word is
  absent from the site until the S2 4-inch page, which waits for the owner's bit sizes.
- **קבלן** only in neutral use (`מחפשים קבלן ניסור בטון?`) — never as a claim about the business.

---

## 2. Keyword tiers

**Tier 1 — head/commercial.** The home page and the five pillars own these.

| Term                                                    | Route                             |
| ------------------------------------------------------- | --------------------------------- |
| ניסור בטון · קבלן ניסור בטון · חברת ניסור בטון          | `/`                               |
| ניסור קירות בטון · ניסור קיר בטון · פתיחת פתח בקיר בטון | `/services/wall-sawing/`          |
| קידוח בטון ביהלום · קידוח יהלום בבטון                   | `/services/core-drilling/`        |
| ניסור תקרת בטון · ניסור רצפת בטון                       | `/services/floor-ceiling-sawing/` |
| ניסור בכבל יהלום · כבל יהלום                            | `/services/wire-saw/`             |
| פירוק בטון · פירוק והריסת אלמנטי בטון                   | `/services/demolition/`           |

**Tier 1b — jobs (built since 2026-10-24, live since 2026-10-27).** One real job per URL under its
pillar, the searched phrase as the `<h1>`. This is the layer every contractor site we deep-read runs
(12–36 job pages each) and the site had none of. Route: `app/services/[slug]/[job]/page.tsx`; data:
`lib/jobs/`. Each job links up to its pillar, to 2–3 sibling jobs and to 1–3 guides.

| Term                   | Route                                      |
| ---------------------- | ------------------------------------------ |
| פתיחת דלת בקיר בטון    | `/services/wall-sawing/door-opening/`      |
| פתיחת חלון בקיר בטון   | `/services/wall-sawing/window-opening/`    |
| קידוח בטון למזגן       | `/services/core-drilling/air-conditioner/` |
| הורדת קיר בטון בדירה   | `/services/demolition/wall-removal/`       |
| קידוח בממ״ד            | `/services/core-drilling/mamad/`           |
| קידוח חור למייבש כביסה | `/services/core-drilling/dryer-vent/`      |
| קידוח חור לקולט אדים   | `/services/core-drilling/range-hood/`      |

The first four are S1, the last three S2 (§8.1). The next jobs (the S2 4-inch page, S3) are reserved
in §8.2 so nothing else takes their queries first.

**Tier 2 — local commercial.** `<service> ב<city>`. **No page targets these today** — there is no
location silo, only a chip list on `/service-areas/`, which owns the one regional phrase that
autocompletes (`ניסור בטון במרכז`). Demand is narrower than the 14-city list suggests (§6). See
`/new-city` and `/local-seo-il` before building it.

**Tier 3 — informational / long tail.** The AEO targets. Since 2026-09-06 the `/guides/` hub answers
four of them at article depth (marked ✅); the rest are owned in §8 or planned:

- כמה עולה ניסור בטון למ״ר? → `/pricing/` answers _what builds the price_, with no figure — an
  expected loss (§8.4)
- ✅ ניסור בטון או הריסה — מה מתאים לפתח שלי? → `/guides/sawing-vs-demolition/`
- ✅ האם פתיחת פתח בקיר פוגעת ביציבות המבנה? → `/guides/opening-and-stability/`
- ✅ איך יודעים אם קיר תומך (נושא)? → an H2 in `/guides/opening-and-stability/` (built 2026-10-24,
  live 2026-10-27)
- ✅ מתי צריך אישור קונסטרוקטור לפתיחת פתח? → `/guides/engineer-approval/`
- ✅ קידוח יבש או רטוב — מה ההבדל? → `/guides/wet-vs-dry-drilling/`
- ✅ עד איזו שעה מותר לקדוח ולנסר בטון? → `/guides/noise-hours/` (built 2026-10-26, live 2026-10-27)
- ✅ האם מותר לקדוח בקיר ממ״ד? → `/guides/mamad-drilling/` (built 2026-10-26, live 2026-10-27; Q1 answered
  2026-10-25: the business drills into and cuts existing ממ״ד walls)
- ✅ פתיחת חלון או דלת בקיר חיצוני — צריך היתר? → `/guides/exterior-wall-permit/` (built 2026-10-26, live
  2026-10-27)
- כמה רעש ואבק יש בניסור בטון בדירה מאוכלסת? → Wave 2 guide (noise, dust and water)
- כמה זמן לוקח לפתוח פתח לדלת בקיר בטון? → the door-opening job, once the owner gives ranges (Q6)
- מה ההבדל בין ניסור דיסק לניסור בכבל יהלום? → candidate

Several are also the questions a B2B buyer uses to qualify a contractor, which makes them commercial
as well as informational. New Tier-3 questions get an owner row in §8 first, then an article or a job
section, then a `/faq/` entry.

---

## 3. Title formulas

The root `template` in `app/layout.tsx` appends `| בטון פלוס`. **Never append the brand yourself**
unless you also set `absoluteTitle: true`, which is what the pillar pages and the homepage do (their
`metaTitle` already carries the brand). Job pages use the template: `Job.metaTitle` is bare.

| Route    | Formula                                 | Example                                  |
| -------- | --------------------------------------- | ---------------------------------------- |
| Home     | brand + head terms, absolute            | `בטון פלוס \| ניסור וקידוח בטון ביהלום`  |
| Service  | `<service term>` (+ one differentiator) | `ניסור קירות בטון ופתיחת פתחים`          |
| Job      | the searched job phrase, bare           | `קידוח בטון למזגן`                       |
| Location | `ניסור בטון ב<city>`                    | `ניסור בטון ברמת גן`                     |
| Static   | the page's own subject                  | `כמה עולה ניסור בטון? ממה מורכב המחיר`   |
| Article  | the question, verbatim                  | `מתי צריך אישור קונסטרוקטור לפתיחת פתח?` |

Keep the **rendered** title under ~60 characters. Nothing currently exceeds it — the longest are two
guide titles at 56 characters, the homepage is 36 and the job pages are 28–32 — so this is a
constraint to preserve, not a defect to fix.

✅ `/about/` used to render `אודות בטון פלוס | בטון פלוס`; its subject has been the bare `אודות` since
2026-08-17. The subject never contains the brand when the template is going to add it.

### 3.1 Title changes of 2026-10-24 — the rollback record

Wave 0 (commit `039f28e`; deployed 2026-10-25, `42b1aa49`) moved these titles to the words people search. The URLs did not
change, so a rollback is a string edit in the file named, with no redirect. Judge them in Search
Console at 30/60/90 days after the deploy (§8, rule 5).

| Surface (file)                                 | Before (until 2026-10-24)                      | After                                                  |
| ---------------------------------------------- | ---------------------------------------------- | ------------------------------------------------------ |
| Home `<title>` (`app/page.tsx`, absolute)      | `בטון פלוס \| ניסור בטון וקידוח יהלום מדויק`   | `בטון פלוס \| ניסור וקידוח בטון ביהלום`                |
| core-drilling `title` (`lib/site.ts`, = H1)    | `קידוח יהלום / קידוח ליבות`                    | `קידוח בטון ביהלום`                                    |
| core-drilling `metaTitle`                      | `קידוח יהלום וקידוח ליבות בבטון \| בטון פלוס`  | `קידוח בטון ביהלום וקידוח ליבות \| בטון פלוס`          |
| demolition `title` (`lib/site.ts`, = H1)       | `הריסה מבוקרת ופירוק אלמנטי בטון`              | `פירוק והריסת אלמנטי בטון`                             |
| demolition `metaTitle`                         | `הריסה מבוקרת ופירוק אלמנטי בטון \| בטון פלוס` | `פירוק והריסת אלמנטי בטון — הריסה מבוקרת \| בטון פלוס` |
| `/service-areas/` title (`app/service-areas/`) | `אזורי שירות — ניסור בטון בגוש דן והמרכז`      | `ניסור בטון במרכז ובגוש דן — אזורי שירות`              |
| `/service-areas/` H1                           | `אזורי שירות`                                  | `ניסור בטון במרכז ובגוש דן`                            |
| `/pricing/` title and H1 (`app/pricing/`)      | `מחירון ניסור וקידוח בטון`                     | `כמה עולה ניסור בטון? ממה מורכב המחיר`                 |
| Nav label for `/pricing/` (`lib/site.ts`)      | `מחירון`                                       | `כמה זה עולה?`                                         |

---

## 4. H1 formulas

One `<h1>` per page, matching the title's intent — not necessarily its words.

| Route    | H1                                           |
| -------- | -------------------------------------------- |
| Home     | the value proposition, containing ניסור בטון |
| Service  | `services[].title` — already correct         |
| Job      | `Job.title` — the searched phrase            |
| Location | `ניסור וקידוח בטון ב<city>`                  |
| Static   | the page name                                |
| Article  | the question                                 |

The H1 may be longer and more human than the title. It should never be a bare keyword — the job pages
are the exception by design: their H1 _is_ the searched job phrase, and the answer block under it
carries the human sentence.

---

## 5. Description formulas

150–160 characters, unique per route:

> `<service> <where>` + one **true** differentiator + an action with the phone.

```
ניסור קירות בטון ופתיחת פתחים לדלתות, חלונות ומזגנים — חיתוך מדויק ביהלום, נקי ובטוח.
עבודה נקייה ושקטה בבניין מאוכלס. חייגו 055-6601006.
```

Rules:

- Only claim what [business-facts.md](business-facts.md) confirms. "+1,000 פרויקטים", ביטוח צד ג׳
  and "משנת 2005" / "מעל 20 שנה" are **not true** (owner, 2026-10-25) and were removed from the site —
  never in metadata or anywhere else.
- Include the phone. This is a call-first business and the SERP snippet is a conversion surface.
- **No price in any description** — owner decision 2026-10-22: the site publishes no price figures
  anywhere (`services[].priceFrom` and its helpers were deleted on 2026-10-24). A description may say
  what builds the price; it never gives a number.
- No unsourced promise words — `מענה מהיר`, `במהירות`, `ללא התחייבות` — unless the owner confirms the
  policy behind them.
- Job pages: name the job, one true detail of the method for _this_ job, and the phone.

---

## 6. The service × location matrix

5 services × 14 areas = 70 possible cells. **Do not build them.** Order of operations:

1. ✅ The 5 **service** pages reach the 450-word bar in [content-standards.md](content-standards.md) §1
   (456–574 unique-to-page words since 2026-08-17).
2. ✅ The coverage contradiction is resolved (owner decision 2026-08-30, [business-facts.md](business-facts.md)
   §E): ירושלים and מודיעין left the list, and the area is גוש דן והמרכז.
3. **City pages only where demand and real local proof exist (Wave 3).** Autocomplete completes
   `ניסור בטון` + city for only six of the 14 areas: תל אביב, רמת גן, פתח תקווה, ראשון לציון, חולון
   (only the no-ב form `ניסור בטון חולון`) and נתניה. It completes nothing, in any form, for גבעתיים,
   בני ברק, בת ים, גבעת שמואל, הרצליה, רעננה, כפר סבא or ראש העין. Hard gates per city: a verified
   Google Business Profile, one real local job, and three or more _city-specific_ procedures (building
   file archive, debris rules, renewal or preservation plans — not national rules restated). Order:
   תל אביב, רמת גן, פתח תקווה, חולון → ראשון לציון → נתניה. ASCII slugs. Each must pass the doorway
   test.
4. **No service × location cells.** Autocomplete completed no sub-service × city phrase in the 8 cities
   tested; `קידוח בטון` + city completes only for פתח תקווה and נתניה. Revisit only with Search Console
   evidence, never on competitor supply alone.

Two phrasing rules for any local copy: write `קידוח בטון ב<city>`, never `קידוח יהלום ב<city>` (that
phrase returns the diamond exchange and prospecting news); and `ניסור בטון במרכז` is the regional
phrase — `גוש דן` and `השרון` have no autocomplete, so they are body copy.

Scaling a thin pattern multiplies risk, not reach.

---

## 7. Route → primary keyword

| Route                                      | Primary keyword                                      |
| ------------------------------------------ | ---------------------------------------------------- |
| `/`                                        | ניסור בטון                                           |
| `/services/`                               | שירותי ניסור וקידוח בטון                             |
| `/services/wall-sawing/`                   | ניסור קירות בטון / פתיחת פתח בקיר בטון               |
| `/services/wall-sawing/door-opening/`      | פתיחת דלת בקיר בטון                                  |
| `/services/wall-sawing/window-opening/`    | פתיחת חלון בקיר בטון                                 |
| `/services/core-drilling/`                 | קידוח בטון ביהלום                                    |
| `/services/core-drilling/air-conditioner/` | קידוח בטון למזגן                                     |
| `/services/core-drilling/mamad/`           | קידוח בקיר ממ״ד                                      |
| `/services/core-drilling/dryer-vent/`      | קידוח חור למייבש כביסה                               |
| `/services/core-drilling/range-hood/`      | קידוח חור לקולט אדים (+ חור לוונטה)                  |
| `/services/floor-ceiling-sawing/`          | ניסור תקרת בטון / ניסור רצפת בטון                    |
| `/services/wire-saw/`                      | ניסור בכבל יהלום                                     |
| `/services/demolition/`                    | פירוק והריסת אלמנטי בטון                             |
| `/services/demolition/wall-removal/`       | הורדת קיר בטון בדירה                                 |
| `/pricing/`                                | כמה עולה ניסור בטון (no figures — §8.4)              |
| `/service-areas/`                          | ניסור בטון במרכז                                     |
| `/faq/`                                    | Tier-3 short answers (interim host)                  |
| `/guides/`                                 | מדריכים לניסור וקידוח בטון (hub)                     |
| `/guides/sawing-vs-demolition/`            | ניסור בטון או הריסה                                  |
| `/guides/opening-and-stability/`           | פתיחת פתח ויציבות המבנה + איך יודעים אם קיר תומך     |
| `/guides/engineer-approval/`               | מתי צריך אישור קונסטרוקטור                           |
| `/guides/wet-vs-dry-drilling/`             | קידוח יבש או רטוב                                    |
| `/guides/exterior-wall-permit/`            | פתיחת חלון בקיר חיצוני היתר                          |
| `/guides/mamad-drilling/`                  | האם מותר לקדוח בקיר ממ״ד                             |
| `/guides/noise-hours/`                     | עד איזו שעה מותר לקדוח                               |
| `/about/` `/contact/`                      | brand / navigational                                 |
| `/privacy/` `/accessibility/`              | none (legal pages)                                   |
| `/thank-you/`                              | none (noindex conversion target, not in the sitemap) |

`/reviews/` is gone (301 to `/` since 2026-08-17). `/faq/` carries the short Tier-3 answers and the two
comparison tables; `/guides/` (since 2026-09-06) carries the long-form answers; the job pages (since
2026-10-24) carry the job-specific ones.

---

## 8. Query ownership

**One URL owns each query.** The rules:

1. The owner is the only page that uses the query's wording in its `<title>`, `<h1>` or an `<h2>`.
   Every other page that touches the subject links to the owner, with that wording in the anchor.
2. A page's row goes in this table **before anyone drafts the page**. Planned owners (§8.2) and
   candidates (§8.3) are written now, so earlier pages do not take their queries.
3. An _interim holder_ may answer a reserved query briefly until its owner ships. When the owner ships,
   the interim page links to it and drops the wording from its headings in the same commit.
4. Price variants follow the query: the `מחיר` / `כמה עולה` form of a **job** query belongs to that job
   page (answered with "ממה מורכב המחיר", no figure); the price form of a **head or pillar** query
   belongs to `/pricing/`. All of them are tracked as an expected loss (§8.4).
5. Measured in Search Console at 30/60/90 days after each deploy: two URLs ranking for one query →
   merge, or re-point one of them; impressions without clicks → a new title (old one recorded in §3.1);
   a job page with no leads by day 90 → review it.
6. Links are added only when the target exists — `scripts/check-links.mjs` fails the build on an
   internal link to a page that was not built.

### 8.1 Live and built

`live` = deployed (wave 0 on 2026-10-25; S1 + S2 on 2026-10-27, `ab365e48`). `built` = in the repo,
not deployed — none today: S1 (built 2026-10-24) and S2 (built 2026-10-26) are live since 2026-10-27.

| Query (searched wording, with its close variants)                                                                                                                               | Owner                                      | Status                                                                             |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ---------------------------------------------------------------------------------- |
| ניסור בטון · חיתוך בטון ביהלום · קבלן ניסור בטון · חברת ניסור בטון · בטון פלוס (brand)                                                                                          | `/`                                        | live                                                                               |
| שירותי ניסור וקידוח בטון                                                                                                                                                        | `/services/`                               | live — hub, links to every pillar and job                                          |
| ניסור קירות בטון · ניסור קיר בטון · פתיחת פתח בקיר בטון                                                                                                                         | `/services/wall-sawing/`                   | live                                                                               |
| פתיחת דלת בקיר בטון · ניסור דלת בטון · פתיחת קיר לדלת · הרחבת / הגדלת פתח דלת · פתח בניה לדלת 80 · כמה עולה לפתוח דלת בקיר בטון                                                 | `/services/wall-sawing/door-opening/`      | live 2026-10-27                                                                    |
| פתיחת חלון בקיר בטון · פתיחת חלון בקיר · ניסור חלון בטון · הגדלת / הרחבת חלון · הפיכת חלון לדלת · עלות פתיחת חלון בקיר חיצוני                                                   | `/services/wall-sawing/window-opening/`    | live 2026-10-27                                                                    |
| קידוח בטון ביהלום · קידוח יהלום בבטון · קידוח בטון · מה זה קידוח יהלום                                                                                                          | `/services/core-drilling/`                 | live                                                                               |
| קידוח בטון למזגן · קידוח חור למזגן · קידוח יהלום למזגן · קוטר קידוח למזגן · חור בקיר למזגן · כמה עולה קידוח בטון למזגן                                                          | `/services/core-drilling/air-conditioner/` | live 2026-10-27 — not the `…בממ״ד` variants (they belong to `core-drilling/mamad`) |
| ניסור תקרת בטון · ניסור תקרה · ניסור רצפת בטון                                                                                                                                  | `/services/floor-ceiling-sawing/`          | live                                                                               |
| ניסור בכבל יהלום · כבל יהלום · מסור כבל יהלום                                                                                                                                   | `/services/wire-saw/`                      | live                                                                               |
| פירוק בטון · פירוק והריסת אלמנטי בטון · הריסה מבוקרת · קבלן הריסה (neutral use)                                                                                                 | `/services/demolition/`                    | live                                                                               |
| הורדת קיר בטון (בדירה) · שבירת קיר בטון · הריסת קיר בטון · פירוק קיר בטון · שבירת קיר בין המטבח לסלון · הריסת קירות פנימיים · כמה עולה להוריד / לשבור קיר בטון · הורדת קיר תומך | `/services/demolition/wall-removal/`       | live 2026-10-27; since 2026-11-13 also שבירת / הריסת / פירוק קיר בלוקים (§8.3)     |
| כמה עולה ניסור בטון · ניסור בטון מחיר (למטר / למ״ר) · מחירון ניסור בטון · קידוח בטון מחיר · קידוח יהלום מחיר                                                                    | `/pricing/`                                | live — no figures (§8.4)                                                           |
| ניסור בטון במרכז · `ניסור בטון ב<city>` (interim, until Wave 3)                                                                                                                 | `/service-areas/`                          | live — city chips are not links                                                    |
| ניסור בטון או הריסה · לנסר או לשבור בטון                                                                                                                                        | `/guides/sawing-vs-demolition/`            | live                                                                               |
| האם פתיחת פתח בקיר פוגעת ביציבות המבנה · איך יודעים אם קיר תומך · איך יודעים אם אפשר לשבור קיר · מה זה קיר נושא                                                                 | `/guides/opening-and-stability/`           | live — the `קיר תומך` H2 built 2026-10-24, live 2026-10-27                         |
| מתי צריך אישור קונסטרוקטור · אישור מהנדס לשבירת קיר · האם צריך אישור קונסטרוקטור לקידוח בטון                                                                                    | `/guides/engineer-approval/`               | live — title is a frozen sentence                                                  |
| קידוח יבש או רטוב · קידוח רטוב · מה זה קידוח יבש                                                                                                                                | `/guides/wet-vs-dry-drilling/`             | live                                                                               |
| פתיחת חלון בקיר חיצוני היתר · פתיחת חלון / דלת בקיר חיצוני בבניין משותף · האם צריך היתר לפתיחת פתח בקיר                                                                         | `/guides/exterior-wall-permit/`            | live 2026-10-27; `engineer-approval` keeps the engineer queries                    |
| האם מותר לקדוח בקיר ממ״ד · האם מותר לקדוח חורים בממ״ד · מזגן בממ״ד פיקוד העורף · חציבה בקיר ממ״ד                                                                                | `/guides/mamad-drilling/`                  | live 2026-10-27 — calm page                                                        |
| קידוח בממ״ד · קידוח בקיר ממ״ד · קידוח יהלום בממ״ד · קידוח חור למזגן בממ״ד · קידוח בממ״ד למזגן · פתח מזגן לממ״ד · ניסור קיר ממ״ד                                                 | `/services/core-drilling/mamad/`           | live 2026-10-27 — calm page                                                        |
| עד איזו / איזה שעה מותר לקדוח · שעות מותרות לקידוח / לשיפוצים · האם מותר לקדוח בין 14 ל-16 · האם מותר לקדוח בשישי · חוק רעש שיפוצים                                             | `/guides/noise-hours/`                     | live 2026-10-27                                                                    |
| קידוח חור למייבש כביסה · חור בקיר למייבש כביסה · פתח יציאה למייבש כביסה · מייבש כביסה בלי צינור (section)                                                                       | `/services/core-drilling/dryer-vent/`      | live 2026-10-27                                                                    |
| קידוח לקולט אדים · קידוח חור לקולט אדים · קידוח לונטה / חור לוונטה (H2) · האם צריך חור לקולט אדים                                                                               | `/services/core-drilling/range-hood/`      | live 2026-10-27                                                                    |
| Tier-3 questions that have no guide or job yet                                                                                                                                  | `/faq/`                                    | live — interim host, owns nothing reserved                                         |

### 8.2 Planned — S2 (the 4-inch page) and S3

Reserved now; the six built S2 pages moved to §8.1 on 2026-10-26. Gates are the owner questions in [content-calendar.md](content-calendar.md) — Q1, Q2,
Q5, Q7, Q9 and Q12 answered 2026-10-25 (Q2 and Q5 in part), the rest open.

| Query                                                                                                                             | Planned owner                                                                           | Batch · gate                                                     |
| --------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| קידוח בטון 4 צול · קידוח יהלום 4 צול · קידוח בטון 2 / 3 / 6 / 8 / 10 צול · כמה זה 4 צול בס״מ · צול בממ                            | `/services/core-drilling/4-inch/` "קידוח בטון 4 צול — וכל הקטרים מ-2 עד 10 צול"         | S2 · Q3                                                          |
| ניסור פיר מעלית · פתיחת פיר מעלית · פיר מעלית בבניין קיים                                                                         | `/services/floor-ceiling-sawing/elevator-shaft/`                                        | S3 · Q4 (methods)                                                |
| הוספת מעלית לבניין קיים · התקנת מעלית בבניין קיים / ישן / משותף · מעלית חיצונית לבניין ישן                                        | guide "הוספת מעלית לבניין קיים" (`/guides/<slug TBD>/`)                                 | S3 · Land Law s.59ו checked at source                            |
| חיבור ממ״ד לבית קיים · הוספת ממ״ד לבית קיים / לדירה קיימת · תוספת ממ״ד לבית קיים · בניית ממ״ד בבניין קיים (the cutting side only) | `/services/wall-sawing/connect-new-mamad/` "חיבור ממ״ד חדש לבית קיים — פתיחת הפתח בקיר" | S3 · scope confirmed 2026-10-22 · temporary-order re-check · Q10 |
| קידוח ברצפה · קידוח בתקרה · קידוח חור בתקרה · קידוח תקרה                                                                          | `/services/core-drilling/floor-and-ceiling/` "קידוח ברצפה ובתקרה לצנרת ולחשמל"          | S3                                                               |
| פתח למדרגות בתקרה · פתח יציאה לגג · פתח עליה לגג                                                                                  | stair opening / roof exit (`/services/floor-ceiling-sawing/<slug TBD>/`)                | S3                                                               |

`engineer-approval` keeps the engineer queries and its title (a frozen sentence); the permit guide owns
only the exterior-wall permit wording.

### 8.3 Candidates — Wave 2 and Wave 3

Reserved so S1–S3 pages do not take them. A candidate becomes a planned row only when its gate clears.

| Query                                                                      | Candidate owner                              | Gate                                                    |
| -------------------------------------------------------------------------- | -------------------------------------------- | ------------------------------------------------------- |
| פירוק מדרגות · ניסור מדרגות בטון                                           | stairs-removal job                           | W2                                                      |
| הורדת / הסרת / הזזת עמוד תומך · ניסור עמוד בטון · ניסור קורת בטון          | column / beam removal job                    | W2 · engineer-led                                       |
| הזזת נקודת ביוב · הזזת אסלה · הזזת מיקום שירותים                           | floor cut to move a toilet or sewer point    | W2                                                      |
| שבירת קיר מרפסת שירות · פתיחת מרפסת שירות · שבירת / פתיחת מסתור כביסה      | service-balcony / laundry-screen opening job | W2                                                      |
| קבלן קידוח בטון                                                            | installers' page ("we drill, you install")   | W2 · Q8 (Q2 ✅); interim: core-drilling                 |
| פתיחת דלת / חלון בקיר בלוקים · פתח בקיר בלוקים (מחיר)                      | `/services/wall-sawing/block-wall-opening/`  | W2 · Q5 ✅ 2026-10-25 — gate cleared                    |
| שבירת / הריסת / פירוק קיר בלוקים (מחיר)                                    | `/services/demolition/wall-removal/`         | since 2026-11-13 — its block-wall section (geo plan D3) |
| קידוח עוגנים · עיגון ברזל · השרשת ברזל                                     | anchors                                      | W2 · method per the maker, from owner                   |
| בדיקת חוזק בטון · קידוח גלעין · קידוח גלילי בטון · דגימת בטון              | core samples                                 | W2 · scope vs accredited labs                           |
| ניסור בטון ללא אבק · קידוח ללא אבק · ניסור בטון ללא מים                    | guide: noise, dust and water at home         | W2                                                      |
| תקרה דרוכה · מה זה תקרה דרוכה · קידוח בתקרה דרוכה                          | guide: post-tensioned slabs                  | W2 · Q5, engineer-led                                   |
| סדק בקיר בטון · סדק בקיר ממ״ד                                              | guide: cracks                                | W2                                                      |
| מחשבון משקל בטון · כמה שוקל קוב בטון                                       | concrete weight by thickness (static table)  | W2                                                      |
| איך בוחרים קבלן ניסור בטון                                                 | guide: choosing a contractor                 | W2                                                      |
| איחוד דירות · חיבור שתי דירות סמוכות                                       | apartment merging                            | W2 · only if Q5 confirms                                |
| ניסור בטון בתל אביב / ברמת גן / בפתח תקווה / חולון / בראשון לציון / בנתניה | `/locations/<ascii-city>/`                   | W3 · §6 gates; interim `/service-areas/`                |
| קידוח בטון פתח תקווה · קידוח בטון נתניה                                    | the matching city page                       | W3                                                      |

**Block walls (Q5 ✅ 2026-10-25; split 2026-11-13).** The opening queries (`פתיחת דלת / חלון בקיר
בלוקים · פתח בקיר בלוקים`) are reserved for the planned block-wall opening page. The removal queries
(`שבירת / הריסת / פירוק קיר בלוקים`) moved to `/services/demolition/wall-removal/` on 2026-11-13,
when its block-wall section shipped together with the answer-block change (it no longer says block
walls are not on that page) — [geo-framework-plan.md](geo-framework-plan.md) D3. The door-opening
job carries a block-wall section written as support for its own query; both link to the block-wall
opening page once it exists.

### 8.4 Price queries — an expected loss

Every job has a strong `מחיר` / `כמה עולה` variant in autocomplete, and competitors take them with
numbers in titles and tables. **The site publishes no price figures (owner decision 2026-10-22)**, so
these queries are tracked, not claimed: the owner pages answer _what builds the price_ and how the trade
commonly prices (per running metre, per opening, per hole by diameter × thickness), with a "what to send
us for a quote" checklist. **For drilling the business's own terms are confirmed (owner, 2026-10-25,
Q2): per hole, no minimum charge** — `/pricing/`, the FAQ and the drilling job pages say so, still
without a figure; "no minimum — even a single hole" is the angle for the single-hole jobs (AC, dryer
vent, range hood). The sawing unit stays in trade wording until the owner names it. Watch their
impressions and clicks in Search Console; never infer a number from a competitor. If the owner later
decides to publish prices, that is a new decision recorded in business-facts §C first; the figures
then come from one source in `lib/site.ts` and this section is rewritten.

### 8.5 Not targeted on purpose

- **`…בממ״ד` drilling and AC variants on the S1 AC job** — they belong to `core-drilling/mamad`
  (live 2026-10-27, §8.1). The AC job keeps one neutral Home Front Command pointer (plus reg 19(4)),
  makes no claim about ממ״ד work, and since 2026-10-26 links to the ממ״ד guide and job page.
- **Removing a ממ״ד wall** (`שבירת קיר ממ״ד`, `הורדת קיר הדף`) — the owner confirmed drilling and
  cutting, not removal; any change to a ממ״ד is Home Front Command's to approve.
- **Whole-project prices** (`כמה עולה להוסיף ממ״ד`, `מחיר התקנת מעלית בבניין קיים`) — the cut is one
  line of someone else's project; the business does not price the ממ״ד or the elevator.
- **Quiet / hydraulic demolition terms** (`ביקוע בטון`, `הריסה שקטה`) — no autocomplete; a differentiator
  in demolition copy once Q4 names the tool, not a target.
- **Wrong intent and work not offered** — the avoid list in
  [keyword-universe.md](keyword-universe.md#avoid--wrong-intent-or-not-offered).
