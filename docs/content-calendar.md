# Content calendar — בטון פלוס

What gets published, in what order, and what each piece is waiting for. `hebrew-copywriter` writes each
page from a brief; `seo-auditor`, `schema-auditor`, `eeat-trust-auditor` and `aeo-geo-strategist`
review once per batch against `out/`; pages ship through `/new-service` (job pages), `/new-article`
(guides) and `/new-city` (Wave 3).

**Every page's owned query is reserved in [keyword-map.md](keyword-map.md) §8 before it is drafted.**
The phrases come from [keyword-universe.md](keyword-universe.md); the competitor evidence from
[competitors.md](competitors.md). Nothing here overrides [content-standards.md](content-standards.md)
or [business-facts.md](business-facts.md).

**Sequencing rationale:** the job layer first, because it is where the demand is and where the site had
nothing; guides next, because they answer the trade's questions with sources and feed every job page;
cities last, and only where demand and real local proof exist.

---

## Status key

✅ live · 🏗️ built in the repo, not deployed · ✍️ waiting for the owner's byline sign-off · ⬜ queued ·
🔶 blocked on an owner answer (Q-number below) · ⏳ a time-limited rule to re-check before deploy ·
🚧 blocked on a code change

---

## The owner question round (asked 2026-10-24; Q1, Q2, Q5, Q7, Q9 and Q12 answered 2026-10-25)

Each answer unblocks specific pages. Record every answer in business-facts.md, dated, before using it.
The 2026-10-25 answers (two rounds) are recorded in business-facts §A, §B, §C, §E, §H, §J and §K; the
list of what is still open sits under the §K table.

| #   | Question                                                                                                                                                                                                                                                            | Unblocks                                                                             | Status                                                                                                                                                                                                                                           |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Q1  | ממ״ד: (a) drilling AC or pipe passages through _existing_ ממ״ד walls (with which HFC-approved system)? (b) sawing openings in existing ממ״ד walls under an HFC-approved plan? (c) only the cut that connects a _new_ ממ״ד? What does "כולל ממ״דים" in the bio mean? | the ממ״ד guide, ממ״ד lines on the AC and window pages, any ממ״ד job page             | ✅ **yes, 2026-10-25** — he drills into and cuts existing ממ״ד walls → the S2 ממ״ד guide and job page are unblocked. Round 2: he uses an HFC-approved passage system, **unnamed** — pages name none. "כולל ממ״דים" — unknown, never interpret it |
| Q2  | Pricing: which unit he quotes (per hole by diameter × thickness / per running metre / per m²); a minimum visit charge, yes or no; a multi-hole discount, yes or no                                                                                                  | `/pricing/` wording, the drilling pages, the installers' page                        | 🟡 **2026-10-25: drilling per hole, no minimum charge** — on `/pricing/`, the FAQ, the trust bar and the AC page. Still open: the sawing unit, a multi-hole discount                                                                             |
| Q3  | Which core bits he carries (mm) and the maximum depth                                                                                                                                                                                                               | the 4-inch page, the diameter lines on every drilling page                           | ⬜ open                                                                                                                                                                                                                                          |
| Q4  | The quiet-demolition tool (splitter / burster, crusher jaws, robot); stitch drilling, yes or no                                                                                                                                                                     | demolition copy, the elevator-shaft page                                             | ⬜ open                                                                                                                                                                                                                                          |
| Q5  | Block-wall jobs? Apartment merging? Post-tensioned slab work? Concrete scanning in-house or by a partner?                                                                                                                                                           | block-wall sections, apartment merging, the PT-slab guide, floor-and-ceiling         | 🟡 **2026-10-25: block walls yes** → block-wall sections (door, wall removal) and a block-wall page are allowed. Still open: apartment merging, PT slabs, scanning                                                                               |
| Q6  | Typical durations as ranges (an AC hole, a door opening)                                                                                                                                                                                                            | answer blocks on the job pages                                                       | ⬜ open                                                                                                                                                                                                                                          |
| Q7  | Insurance, "+1,000 projects", founded 2005 — keep with proof, or remove (roadmap 1.6–1.8)                                                                                                                                                                           | any trust line, the "who is liable if a pipe is hit" block                           | ✅ **2026-10-25 — none is true**; all three removed from the site. Never reintroduce                                                                                                                                                             |
| Q8  | Response time and "ללא התחייבות" — a real policy?                                                                                                                                                                                                                   | CTA wording everywhere                                                               | ⬜ open                                                                                                                                                                                                                                          |
| Q9  | Will אור שוורץ review each new page (and the 4 existing guides) before it goes live under his name?                                                                                                                                                                 | every byline                                                                         | ✅ **yes, 2026-10-25** — and the same day he reviewed the 4 job pages, 4 guides and 5 service pages (business-facts §J). New pages: one approval each                                                                                            |
| Q10 | Should the ממ״ד pages be "calm" (no seasonal pop-up)?                                                                                                                                                                                                               | the ממ״ד guide, the existing-ממ״ד job page and connect-new-mamad (`live.config.mjs`) | 🟡 **default 2026-10-26:** both S2 ממ״ד pages are on the calm list in `live.config.mjs`, pending the owner (business-facts §K)                                                                                                                   |
| Q11 | Google Business Profile status; publish a street address for directories?                                                                                                                                                                                           | Wave 3, `sameAs`, the directories                                                    | ⬜ open                                                                                                                                                                                                                                          |
| Q12 | Is removal of the cut concrete included on every job?                                                                                                                                                                                                               | `/pricing/`, `/faq/`, the trust bar, every "included" list                           | ✅ **no, 2026-10-25** — it is set in the quote; every "included" claim was rewritten and the trust-bar item replaced. Never "פינוי כלול"                                                                                                         |
| Q13 | Before a passage hole in an existing ממ״ד: always a structural engineer's written instruction, or only when the wall, rebar or position is uncertain?                                                                                                               | the two S2 ממ״ד pages (lines marked `🔶 Q13`)                                        | ⬜ open — both say **always** (the site's existing ממ״ד rule in `engineer-approval`)                                                                                                                                                             |
| Q14 | In an existing ממ״ד, does he only drill the hole, or also supply / install the approved passage?                                                                                                                                                                    | `core-drilling/mamad` included / not-included list                                   | ⬜ open — the page says only that we drill the hole                                                                                                                                                                                              |

---

## Wave 0 — fixes, before any new page — ✅ deployed 2026-10-25

**Deployed 2026-10-25** from branch `deploy/wave-0` (commit `6908bbc` = wave 0 + only the files that
correct live copy; no job pages), `deploy-site.ps1 -Confirm`, Pages deployment `42b1aa49`, gate 206
files. Live-verified: new titles on `/`, `/pricing/`, the two retitled pillars and `/service-areas/`;
0 price figures, 0 false claims, no `foundingDate`; "מחיר לכל קידוח, ללא מינימום" on `/pricing/`; the
insurance FAQ gone; sitemap 19; GTM 200; HSTS/XFO/CSP-RO intact; `/reviews/` 301. Old WordPress URLs:
the upper-case percent-hex rules (what browsers and Google send) 301 correctly; the lower-case hex rules
do not fire on Cloudflare Pages (404) — harmless, recorded, no redeploy. `deploy/wave-0` merged back into
`seo-job-pages-wave-1` (`8c4bc31`).

Commit `039f28e` (prices off everywhere, search-language titles, honest CTA copy, the 4 guides in
`llms.txt`, the duplicate FAQ removed) and the redirects commit `e3c6235` (exact 301s for the old
WordPress URLs). Old titles are recorded for rollback in keyword-map §3.1. **Scope widened
2026-10-25 (the user):** wave 0 also carries the false-claim removals (`e51716f` — insurance, +1,000, 2005) and the second-round fixes of the same day (removal of the cut concrete "set in the quote", not
included; drilling per hole, no minimum) — **without the job pages**, which followed on 2026-10-27
(S1 + S2, `ab365e48`).

**Deploys first and alone**, on the user's OK, **after a Search Console export** (page × query, and
indexing) that becomes the baseline for the watchlist in competitors.md §7. After the deploy:
`curl -sI` every redirect, and `/reviews/` still 301.

---

## S1 — the first four job pages — ✅ live 2026-10-27 · ✅ owner-approved 2026-10-25

**Deployed 2026-10-27 together with S2** from branch `seo-job-pages-wave-1` (commit `f468fdc`, not
merged into `main`), Pages deployment `ab365e48`. Two `-Confirm` builds failed on a machine-wide
out-of-memory error; the verified 11:23 build of the same commit was shipped with
`deploy-site.ps1 -DeployOnly -Confirm`, which still runs the output gate. Live-verified: every new URL
200 with the brand once in the title, the byline and `Person`, no price figure; sitemap 29;
`FAQPage` 20, `BreadcrumbList` 28, `Person` 20; `llms.txt` lists 7 jobs + 7 guides; the ממ״ד pages
calm; GTM 200; HSTS/XFO/Permissions-Policy/CSP-RO intact; the old WordPress 301s (upper-case hex) and
`/reviews/` 301; `robots.txt` still allows every AI crawler. The 2026-10-26 re-read edits on older
pages (business-facts §J) went live with it. Still to do (the user): request indexing in Search
Console for the 10 new URLs and resubmit the sitemap (29 URLs).

Highest demand, the owner's most frequent jobs, and no unanswered owner fact in their scope. Job pages
show their dates and **no byline until אור שוורץ approves each page** (`ownerApproved` in the job's
data, set only after he has read that page, logged in business-facts §J); unsigned is the fallback,
never a byline he has not seen. **Q9 answered yes on 2026-10-25, and the same day he reviewed these
four pages** — each now carries `ownerApproved: "2026-10-25"` — together with the four guides and the
five service pages. They deployed **after** wave 0, not with it (2026-10-27). The second-round fixes are in them too:
removal of the cut concrete "לפי הסיכום בהצעת המחיר" in every "included" line, and "מחיר לכל קידוח,
ללא מינימום הזמנה" as the AC page's first price factor.

The ממ״ד lines on these four pages follow the **2026-10-24 rule as shipped** — at most one neutral
sentence pointing to Home Front Command, linked to oref.org.il (and reg 19(4) on the AC page). Q1's
answer does not widen them; the full ממ״ד treatment belongs to the S2 pages.

| Page                                                                                                              | Owned query            | Gate                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Status             |
| ----------------------------------------------------------------------------------------------------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `/services/wall-sawing/door-opening/`                                                                             | פתיחת דלת בקיר בטון    | approved 2026-10-25 · its **block-wall section was written 2026-11-13** (Q5 ✅; GEO plan §6.1 B4) and approved with GEO Wave B (business-facts §J; the owner's own re-read and the lintel point are §K Q16) — live with the next deploy · durations only after Q6 · exterior-wall legal lines re-checked at source before deploy                                                                                                                                     | ✅ live 2026-10-27 |
| `/services/wall-sawing/window-opening/`                                                                           | פתיחת חלון בקיר בטון   | approved 2026-10-25 · **ממ״ד: one neutral HFC pointer only** (the 2026-10-24 rule, as shipped) · Land Law s.52, model bylaws s.2 + s.64 and Planning & Building Law s.145(a)(2) checked at source                                                                                                                                                                                                                                                                    | ✅ live 2026-10-27 |
| `/services/core-drilling/air-conditioner/`                                                                        | קידוח בטון למזגן       | approved 2026-10-25 · "no minimum — even a single hole" (Q2 ✅) is its first price factor · not targeting `…בממ״ד` — those queries belong to the S2 `core-drilling/mamad` page; here one neutral HFC pointer + reg 19(4), no claim about our ממ״ד work · exempt-works reg 19 with its conditions (regs 2 and 4(a))                                                                                                                                                   | ✅ live 2026-10-27 |
| `/services/demolition/wall-removal/`                                                                              | הורדת קיר בטון בדירה   | approved 2026-10-25 · the hydraulic method stays out until Q4 · its **block-wall section was written 2026-11-13** (Q5 ✅; GEO plan §6.5 B4) together with the answer-block change (B5: the answer block no longer says block walls are not on this page), both approved with GEO Wave B (business-facts §J; the junction-line point is §K Q16); since then this page owns `שבירת / הריסת / פירוק קיר בלוקים` (keyword-map §8.3, plan D3) — live with the next deploy | ✅ live 2026-10-27 |
| `/guides/opening-and-stability/` — new H2                                                                         | איך יודעים אם קיר תומך | frozen sentence 7 untouched; the guide keeps its single answer block · the 4 guides were reviewed by אור on 2026-10-25 (§J)                                                                                                                                                                                                                                                                                                                                          | ✅ live 2026-10-27 |
| Linking: pillar "עבודות נפוצות" cards, `/services/` lists, the home row, footer, sitemap, guides' "עבודות קשורות" | —                      | `scripts/check-links.mjs` in `postbuild` (no internal link to an unbuilt page)                                                                                                                                                                                                                                                                                                                                                                                       | ✅ live 2026-10-27 |

### Before the S1 deploy — ✅ done 2026-10-27

1. Wave 0 is live, alone, for a few days first (it had two: 2026-10-25 → 2026-10-27).
2. `npm run lint && npm run typecheck && npm run format:check && npm run build` — green, with the
   live-kit gates, `check-titles` and `check-links`. Never `LIVE_DRAFT=1` for a deployable `out/`.
3. `npm run check:depth` — every job page ≥600 unique-to-page words; the swap test against its
   siblings passes.
4. On `out/` — **verified on the 2026-10-24 build with the four job pages** (before them: 23 HTML
   files, 19 sitemap URLs): 27 HTML files, 23 sitemap URLs, `BreadcrumbList` on 22 pages (4 items on
   job pages), `FAQPage` on 14 (`/faq/` + 5 pillars + 4 guides + 4 jobs — never `/` or `/pricing/`),
   one H1 each, self canonicals, no price figure, all 8 frozen sentences visible, `llms.txt` listing
   every URL. `npm run check:depth`: 1,051–1,086 unique words per job page.
5. Every legal sentence carries its conditions, who decides, the line "מידע כללי ולא ייעוץ משפטי,
   נכון ל-dd/mm/yyyy" and a link to the official text. ⏳ Time-limited rules re-checked the same day.
6. Bylines: shown only for pages אור has approved (a dated `ownerApproved` per page, logged in
   business-facts §J) — all four S1 pages carry `ownerApproved: "2026-10-25"`.
7. The user's OK → `deploy-site.ps1 -DryRun`, then `-Confirm`; then the new URLs return 200 and
   indexing is requested in Search Console. Done 2026-10-27 with S2 (`-DeployOnly -Confirm`, see
   above); every new URL 200; the indexing request is still open.

---

## S2 — guides and the small drilling jobs — ✅ live 2026-10-27 · ✅ owner-approved 2026-10-27

**Live 2026-10-27** with S1 (Pages `ab365e48`, commit `f468fdc` — see S1 above). `core-drilling/4-inch`
still waits for **Q3**.

**Built 2026-10-26** on `seo-job-pages-wave-1`: 3 guides and 3 job pages, each from the S2 research
(laws, HFC pages and makers' manuals read at source that day), written by `hebrew-copywriter`, fact-checked,
fixed, re-checked, then checked once more by independent per-page, cross-site and SEO/AEO reviewers.
Job pages 1,770–1,904 unique words (`check:depth`); answer blocks 49–60 words; every legal line with its
condition, its decider and the official link. **All six were built unsigned** (no `ownerApproved`)
until אור read them; he approved them on 2026-10-27 (`ownerApproved: "2026-10-27"`, business-facts §J). The ממ״ד pages say a passage hole is drilled only on a structural
engineer's written instruction — the site's existing ממ״ד rule — pending **Q13**; whether we supply or
install the passage is **Q14**. The S1 pages link to the new pages since the same day. The same day, lines on older approved pages that contradicted the new ones were
corrected — listed in business-facts §J for his re-read.

**The two ממ״ד pages are unblocked since 2026-10-25 (Q1: the business drills into and cuts existing
ממ״ד walls).** Both state Home Front Command's rules with the official oref.org.il link — no
chiselling ממ״ד walls; pipes only through an HFC-approved standard passage; an AC only on the ממ״ד's
inner wall per ת״י 994 part 5; no change to the ממ״ד window or blast door without HFC approval — and
name HFC as the decider. Neither names a passage system, product or approval route: the owner
confirmed on 2026-10-25 that he uses an HFC-approved passage system but did not name it. Neither
interprets the bio's "כולל ממ״דים". Q10 (calm page) was decided before they shipped — yes, 2026-10-27;
both are calm live. Each S2 page needs
its own `ownerApproved` / §J row before it is signed.

**"No minimum" is a selling point here (Q2 ✅ 2026-10-25).** The dryer-vent, range-hood and AC pages
are single-hole jobs: "מחיר לכל קידוח, ללא מינימום הזמנה — גם לקידוח בודד" may be stated (no figure)
as their first price factor, as the AC page already does.

| Page                                                                            | Owned query                 | Gate                                                                                                                                                                                                                                                                                                | Status                                             |
| ------------------------------------------------------------------------------- | --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Guide "פתיחת חלון או דלת בקיר חיצוני — צריך היתר?"                              | פתיחת חלון בקיר חיצוני היתר | legal policy; the sources read at source; `engineer-approval` keeps the engineer queries and its title (frozen sentence 2)                                                                                                                                                                          | ✅ live 2026-10-27 `/guides/exterior-wall-permit/` |
| Guide "האם מותר לקדוח בקיר ממ״ד? כללי פיקוד העורף"                              | האם מותר לקדוח בקיר ממ״ד    | **Q1 ✅ 2026-10-25** · the HFC rules above, read at source and quoted with the official link, never paraphrased into a looser rule · HFC named as the decider · no passage system named · Q10 (calm page) before it ships                                                                           | ✅ live 2026-10-27 `/guides/mamad-drilling/`       |
| `/services/core-drilling/mamad/` "קידוח בקיר ממ״ד — למזגן ולמעבר צנרת"          | קידוח בממ״ד                 | existing-ממ״ד work confirmed 2026-10-25 (Q1) · the same HFC rules and link as the guide, HFC as the decider · names no passage system or product (he uses an HFC-approved one, unnamed) · Q10 before it ships                                                                                       | ✅ live 2026-10-27                                 |
| Guide "עד איזו שעה מותר לקדוח ולנסר בטון?"                                      | עד איזה שעה מותר לקדוח      | the six demand cities' noise by-laws read first · reg 4 (20:00) and reg 5 with the 1979 schedule (19:00 for machines) side by side · 14:00–16:00 explained as covering music and sound devices nationally · "local by-laws or house rules can differ" · TA / RG items labelled as permit conditions | ✅ live 2026-10-27 `/guides/noise-hours/`          |
| `/services/core-drilling/dryer-vent/`                                           | קידוח חור למייבש כביסה      | includes "האם בכלל צריך חור?" · duct size written qualitatively ("the size is in your dryer's manual — we drill to it") unless Q3 answers · "no minimum — even a single hole" (Q2 ✅)                                                                                                               | ✅ live 2026-10-27                                 |
| `/services/core-drilling/range-hood/`                                           | קידוח חור לקולט אדים        | ונטה as an H2 · "האם בכלל צריך חור?" · sizes as for the dryer page · "no minimum — even a single hole" (Q2 ✅)                                                                                                                                                                                      | ✅ live 2026-10-27                                 |
| `/services/core-drilling/4-inch/` "קידוח בטון 4 צול — וכל הקטרים מ-2 עד 10 צול" | קידוח בטון 4 צול            | **Q3** (the bits he carries, the maximum depth) · the exact conversion, 25.4 mm per inch                                                                                                                                                                                                            | 🔶                                                 |
| Links from the S1 pages to these                                                | —                           | added only once each target exists                                                                                                                                                                                                                                                                  | ✅ live 2026-10-27 (built 2026-10-26)              |

---

## S3 — B2B and slabs — ⬜ queued

| Page                                                                                    | Owned query             | Gate                                                                                                                                                                                                                                                                                                                                                         | Status |
| --------------------------------------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------ |
| `/services/floor-ceiling-sawing/elevator-shaft/`                                        | ניסור פיר מעלית         | owns only the shaft-cutting terms · methods are wire saw, wall saw and core drilling unless **Q4** adds stitch drilling or a hydraulic tool                                                                                                                                                                                                                  | 🔶     |
| Guide "הוספת מעלית לבניין קיים"                                                         | הוספת מעלית לבניין קיים | owns the ועד-בית queries · Land Law s.59ו read at source · legal policy                                                                                                                                                                                                                                                                                      | ⬜     |
| `/services/wall-sawing/connect-new-mamad/` "חיבור ממ״ד חדש לבית קיים — פתיחת הפתח בקיר" | חיבור ממ״ד לבית קיים    | ⏳ written for the state after 26.10.2026: the permit-exemption temporary order (26.10.2023–26.10.2026) has expired unless extended — re-check on the deploy day, with the reg 30ו carry-over and a dated status block · scope unchanged: "the builder builds the ממ״ד to an HFC-approved plan; we cut the opening" (confirmed 2026-10-22) · Q10 (calm page) | ⏳ 🔶  |
| `/services/core-drilling/floor-and-ceiling/` "קידוח ברצפה ובתקרה לצנרת ולחשמל"          | קידוח ברצפה             | for plumbers and electricians · scanning wording waits for **Q5** · the existing PT-slab policy (no drilling without the tendon plan) stays                                                                                                                                                                                                                  | 🔶     |
| Stair opening / roof exit                                                               | פתח למדרגות בתקרה       | one table per question — no duplicate of an existing table                                                                                                                                                                                                                                                                                                   | ⬜     |
| Block "מה בודקים לפני הקידוח — ומי אחראי אם פוגעים בצינור"                              | (a section)             | the owner's real practice only · **no insurance line, ever** — Q7: not true (2026-10-25)                                                                                                                                                                                                                                                                     | 🔶     |

---

## Wave 2 — the rest of the job layer and the guides — ⬜ candidates

Each needs its owner row moved from keyword-map §8.3 to §8.2 before drafting.

| Page                                                                             | Owned query                                | Gate                                                                                                                                                                                                                                                                                                                    |
| -------------------------------------------------------------------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Stairs removal                                                                   | פירוק מדרגות                               | —                                                                                                                                                                                                                                                                                                                       |
| Column / beam removal                                                            | הורדת עמוד תומך                            | engineer-led                                                                                                                                                                                                                                                                                                            |
| Floor cut to move a toilet or sewer point                                        | הזזת נקודת ביוב / הזזת אסלה                | —                                                                                                                                                                                                                                                                                                                       |
| Service-balcony / laundry-screen openings                                        | שבירת קיר מרפסת שירות                      | —                                                                                                                                                                                                                                                                                                                       |
| Installers' page ("we drill, you install")                                       | קבלן קידוח בטון                            | Q8 · Q2 ✅ (per hole, no minimum) · no same-day promise                                                                                                                                                                                                                                                                 |
| Block walls — door/window openings (`/services/wall-sawing/block-wall-opening/`) | פתיחת דלת בקיר בלוקים · פתח בקיר בלוקים    | **Q5 ✅ 2026-10-25** (block walls confirmed) · the page is planned, not built · the removal queries (`שבירת / הריסת / פירוק קיר בלוקים`) moved to `/services/demolition/wall-removal/` with its block-wall section, written 2026-11-13 (keyword-map §8.3, GEO plan D3); door-opening carries its own block-wall section |
| Anchors                                                                          | קידוח עוגנים                               | the maker-approved method, from the owner                                                                                                                                                                                                                                                                               |
| Core samples                                                                     | בדיקת חוזק בטון                            | scope against accredited labs; ת״י 26 part 6                                                                                                                                                                                                                                                                            |
| Apartment merging                                                                | איחוד דירות                                | **only if Q5 confirms**                                                                                                                                                                                                                                                                                                 |
| Guide: noise, dust and water at home                                             | ניסור בטון ללא אבק                         | no decibel number unless measured                                                                                                                                                                                                                                                                                       |
| Guide: post-tensioned slabs                                                      | תקרה דרוכה                                 | Q5 · engineer-led; "no Hebrew regulation found in two searches", labelled                                                                                                                                                                                                                                               |
| Guides: choosing a contractor · cracks · glossary                                | איך בוחרים קבלן ניסור בטון · סדק בקיר בטון | —                                                                                                                                                                                                                                                                                                                       |
| Concrete weight by thickness (a static table)                                    | כמה שוקל קוב בטון                          | a cited density                                                                                                                                                                                                                                                                                                         |

---

## Wave 3 — cities — ⬜ gated

**Hard gates per city:** a verified Google Business Profile (Q11) + one real local job (owner-supplied,
with photos) + three or more _city-specific_ procedures (the building-file archive, debris-container
rules, renewal or preservation plans — not national rules restated). **Never a service × city grid.**

| Order | City        | Owned query                                  |
| ----- | ----------- | -------------------------------------------- |
| 1     | תל אביב     | ניסור בטון בתל אביב                          |
| 2     | רמת גן      | ניסור בטון ברמת גן                           |
| 3     | פתח תקווה   | ניסור בטון בפתח תקווה · קידוח בטון פתח תקווה |
| 4     | חולון       | ניסור בטון חולון                             |
| 5     | ראשון לציון | ניסור בטון בראשון לציון                      |
| 6     | נתניה       | ניסור בטון בנתניה · קידוח בטון נתניה         |

ASCII slugs (`/locations/tel-aviv/`); the `/locations/תל-אביב/` redirect is re-pointed straight to the
new page; the chips on `/service-areas/` become links. נתניה only after its own research.

---

## Frozen sentences — never edit

Owner-approved live-kit lines quote these. The build fails if one is changed, split by a link, or no
longer visible on its page. Keep them verbatim; add new blocks _beside_ them; never edit
`content/live/*.mjs`; run `node scripts/live/check-live-register.mjs` after content edits.

| #   | Sentence                                                                                           | File                                    |
| --- | -------------------------------------------------------------------------------------------------- | --------------------------------------- |
| 1   | שלחו תמונה של הקיר בוואטסאפ ונגיד לכם אם זה ניסור, הריסה, או קודם מהנדס.                           | `lib/articles/sawing-vs-demolition.ts`  |
| 2   | מתי צריך אישור קונסטרוקטור לפתיחת פתח? (title)                                                     | `lib/articles/engineer-approval.ts`     |
| 3   | במחיצה שאינה נושאת אין צורך במהנדס, אבל כשיש ספק אם הקיר נושא, הספק עצמו הוא הסיבה להזמין אותו.    | `lib/articles/engineer-approval.ts`     |
| 4   | ניסור יהלום שקט יחסית ובלי רעידות, אבל הוא עדיין עבודה שנשמעת, ותיאום מראש חוסך תלונות באמצע היום. | `lib/articles/engineer-approval.ts`     |
| 5   | אמרו לנו מה צריך לעבור בחור ואנחנו נתאים את קוטר הקידוח, כולל מרווח לשרוול ולאיטום.                | `lib/site.ts` (core-drilling FAQ)       |
| 6   | מקטרים קטנים למעבר כבל או צינור בודד ועד קטרים גדולים למעברי תעלות מיזוג ואוורור.                  | `lib/site.ts` (core-drilling FAQ)       |
| 7   | תוכנית קודם, ניסור לפיה, ואז המבנה בטוח.                                                           | `lib/articles/opening-and-stability.ts` |
| 8   | ניסור בטון או הריסה — מה מתאים לפתח שלי? (title)                                                   | `lib/articles/sawing-vs-demolition.ts`  |

---

## The standing rules

- **One URL owns each query.** Its row is in keyword-map §8 before the first draft.
- **Job pages:** ≥600 unique-to-page words (measured on `out/`), the swap test against sibling jobs, the
  answer block first with its scope in the first sentence, one decision table, a rules section, the
  method for _this_ job, included / not included, the prep and "what to send us" checklist and the
  price factors (shared component, no numbers), 4–6 FAQs, sources, related links, the CTA.
- **Sources:** facts only from ✅ rows of business-facts.md, primary sources cited by URL, or the owner —
  never from an unconfirmed line in `lib/site.ts`, a competitor or a directory. A number without a
  primary source is written qualitatively.
- **Legal content:** every rule with its conditions, who decides, the "מידע כללי ולא ייעוץ משפטי, נכון
  ל-…" line and a link to the official text. Time-limited rules get a watch row in business-facts.md
  and a re-check before every deploy.
- **No prices, no unsourced promises.** No figure anywhere (owner decision 2026-10-22); no
  "מענה מהיר", "במהירות" or "ללא התחייבות" unless Q8 confirms the policy. Confirmed 2026-10-25 and
  free to state: drilling is priced **per hole** with **no minimum charge** (Q2) — the sawing unit
  stays in trade wording. **Removal of the cut concrete is not included on every job** (Q12) — "set
  in the quote", never "פינוי כלול".
- **Owner-confirmed work only.** A 🔶 page waits; a 🔶 sentence is left out rather than guessed.
- **Bylines:** "מאת אור שוורץ" only after he has read and approved the page — he agreed to approve
  each page (Q9, 2026-10-25) and reviewed every existing signed page that day; each new page's
  approval is dated in business-facts §J.
- **Never reintroduce** "ביטוח צד ג׳", "+1,000 פרויקטים" or "משנת 2005" / "מעל 20 שנה" — the owner
  said none is true (Q7, 2026-10-25).
- **Deploys:** each one needs the user's OK; Wave 0 first and alone (since 2026-10-25 including the
  false-claim removals and the removal/pricing fixes, without the job pages); S1 two days later,
  together with S2 (2026-10-27, `ab365e48`).
- **At 30/60/90 days after each deploy:** the Search Console rules in keyword-map §8 — two URLs for one
  query → merge; impressions without clicks → a new title; a job page with no leads by day 90 → review.
