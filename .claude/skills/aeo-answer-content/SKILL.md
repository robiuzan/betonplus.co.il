---
name: aeo-answer-content
description: Answer-engine and LLM-citability layer for betonplus — question-form H2s with a 40–60 word extractable answer first, the comparison and spec tables on /faq/, llms.txt, verifying the live Cloudflare-managed robots.txt (which can prepend an AI-crawler block no repo change overrides), and freshness/authorship signals. Use when optimizing a page to be quoted by AI Overviews, ChatGPT or Perplexity. Triggers: "AEO", "GEO", "AI Overviews", "llms.txt", "will an LLM cite this", "answer block", "AI crawlers".
---

# Answer-engine optimization

The question is not "does this rank" but **"can an assistant reach this page, parse it, and prefer to
quote it?"** Three separate gates, in that order.

## Gate 1 — reachability. Check this first.

`app/robots.ts` is **not necessarily what serves** — Cloudflare can prepend a managed block at the edge,
and did until 2026-08-25. Verified live on betonplus.co.il 2026-09-06: the file byte-matches the export. **As of 2026-08-25 this gate is OPEN** — the managed block is gone and the live
file is byte-identical to the export, allowing every AI crawler. `app/robots.ts` now states the allow
list explicitly so the stance is documented rather than implied.

It was closed as recently as 2026-08-17, when Cloudflare prepended:

```
User-agent: *
Content-Signal: search=yes, ai-train=no, use=reference
Allow: /

Amazonbot, Applebot-Extended, Bytespider, CCBot, ClaudeBot,
CloudflareBrowserRenderingCrawler, Google-Extended, GPTBot,
meta-externalagent          →  Disallow: /
```

**No repo change overrides an edge block** — it is prepended by Cloudflare (dashboard → the zone → AI
Crawl Control / managed robots.txt) and is the owner's setting. It can come back without warning, so
**never infer the live policy from `app/robots.ts`**. Check every time, cache-busted:

```bash
curl -sS -H 'Cache-Control: no-cache' "https://betonplus.co.il/robots.txt?cb=$RANDOM"
```

If the output is longer than the ~250-byte export, the edge is injecting rules again.

Understand the three permissions separately, because they have different consequences:

- **`ai-train`** — may the content train a model.
- **Retrieval bots** (OAI-SearchBot, PerplexityBot, ClaudeBot) — may an assistant fetch the page to
  answer a live question. **This is the one that produces citations.**
- **`use=reference`** — may the content be referenced with attribution.

Blocking training while allowing retrieval is a coherent position. Blocking everything — the state
until 2026-08-25 — means the site cannot be cited at all.

## Gate 2 — extractability

An answer engine lifts a **contiguous, self-contained span**. Structure for that.

**The answer block** — every service page, job page, location page and article opens with one. ✅
Every content page, the guides hub, every article and every job page carries one today (backlog §6.2
resolved; on job pages the registry fails the build unless the `answer` block is first); the spec:

- Directly under a **question-form heading** in the searcher's own wording (`<h2>כמה עולה ניסור
בטון?`, "איך יודעים אם קיר תומך (נושא)?").
- **40–60 words.** Shorter reads thin; longer stops being liftable.
- **Complete in the first sentence.** No "יש כמה גורמים שמשפיעים" preamble. On a job page the first
  sentence also **states the scope** — what the job is and what we do in it.
- Self-contained — no pronouns pointing outside the block, because that is how it gets quoted.
- Contains the concrete number, range or duration where one exists **and is confirmed** — and
  **never a price figure** (owner decision 2026-10-22: the site publishes none). A cost question is
  answered with what drives the cost.

```
## כמה זמן לוקח לפתוח פתח בקיר בטון?
פתח סטנדרטי לדלת בקיר בטון בעובי 20 ס״מ נפתח בדרך כלל תוך 2–4 שעות עבודה, כולל סימון,
ניסור והוצאת האלמנט. עובי גדול יותר, זיון צפוף או גישה מוגבלת מאריכים את הזמן,
ואת ההערכה המדויקת נותנים בבדיקה בשטח.
```

(No "ופינוי" in it: removal of the cut concrete is **not included on every job** — owner, 2026-10-25,
Q12 — so an answer never folds it into the job; it is "set in the quote".)

⚠️ **That example shows the shape only.** The duration in it is **not confirmed** — typical durations
are an open owner question — so it must not be copied onto a page until the owner gives the range.

Other liftable shapes worth using here: a **definition** ("ניסור יהלום הוא…"), a **comparison table**
(ניסור מול הריסה — עלות, זמן, רעש, נזק למבנה), and a **spec list** (איזה עובי בטון כל שיטה מתאימה לו).

**Rendering rules:** the answer must be in the HTML at first paint — not behind a tab, not
client-fetched. `components/Faq.tsx` renders every answer unconditionally today, which is exactly
right. Keep that property in any new accordion.

## Gate 3 — worth citing

An assistant picks the source that answers most precisely. Generic reassurance loses to a precise,
sourced answer. What this site offers an assistant today, and what is still worth building:

- ✅ **What drives the cost** — `/pricing/` ("כמה עולה ניסור בטון? ממה מורכב המחיר") and every job
  page's "ממה מורכב המחיר" block: wall thickness, reinforcement, access, number of openings, method —
  in words. **No figures, by owner decision (2026-10-22)**; the price searches ("…מחיר", "כמה עולה…")
  are an accepted partial loss, answered by factors and tracked, never claimed with a number. One
  pricing fact **is** confirmed and citable (owner, 2026-10-25, Q2): **drilling is priced per hole,
  with no minimum charge** ("מחיר לכל קידוח, ללא מינימום הזמנה") — the sawing unit stays in trade
  wording until the owner names it.
- ✅ **ניסור מול הריסה**, **קידוח יבש מול רטוב**, **מתי צריך אישור קונסטרוקטור**, **פתח ויציבות** — the
  first four guides; S2 (2026-10-26, not deployed) added **היתר לפתח בקיר חיצוני**, **קידוח בקיר
  ממ״ד** and **שעות עבודה רועשת** — seven guides.
- ✅ **Job-specific answers** — seven job pages (three added in S2), each with one decision table.
- **Cited official sources on legal questions** — the edge competitors leave open: no competitor we
  deep-read cites official sources on legal questions (competitor research 2026-10-22/24, WebSearch
  tool / Google autocomplete, not a Google.co.il SERP). A permit, noise or
  ממ״ד answer that states the rule **with its conditions**, says **who decides** and links the
  official text is the citable answer. The ממ״ד guide and job page were unblocked on 2026-10-25
  (the owner confirmed drilling into and cutting existing ממ״ד walls) and built in S2 on 2026-10-26,
  together with the permit and noise-hours guides (all four cite sources; signed 2026-10-27, not
  deployed).
  The ממ״ד pages carry Home Front Command's rules with the oref.org.il link, HFC as the decider, no passage system named (he uses an HFC-approved
  one but did not name it), and no reading of the bio's "כולל ממ״דים".
- **דיסק מול כבל יהלום** — the thickness threshold where a disc saw stops being an option.
- What goes wrong: cutting into rebar, hitting a live conduit, cracking at the corner of an opening.

**One honest comparison table earns more citations than ten reassuring pages** — and the
ניסור-מול-הריסה comparison is the one where saying "sometimes demolition is the right answer" is both
true and disproportionately trusted.

### The cited-sources block

Any page that states a rule — a permit, an exemption, a noise hour, a Home Front Command instruction —
carries its sources as data (`sources: { label, href }[]` on a `Job`, and on an `Article`) and
renders them with `components/SourcesList.tsx`, **after the FAQ**: a "מקורות" heading, one link per
official text (Nevo or the Knesset legislation database, oref.org.il, gov.il, a municipal page, a
maker's manual — never a competitor or a directory), and the fixed line **"מידע כללי ולא ייעוץ משפטי,
נכון ל-dd/mm/yyyy"** with the deciding bodies named (הוועדה המקומית, פיקוד העורף, האסיפה הכללית). The
date is the page's `dateModified`, so re-checking the rules means bumping that date. The job route
renders the block whenever a job sets `sources`, and since S2 (2026-10-26) `app/guides/[slug]/page.tsx`
renders `Article.sources` the same way — the three S2 guides cite theirs. The sentence in the body still carries
its own conditions and decider; the block is the evidence, not a substitute
(`docs/content-standards.md` §6).

## Freshness and authorship

Assistants discount undated, unattributed content. ✅ Every page node carries `dateModified` with a
visible `עודכן:` line (2026-08-31); service pages and approved articles carry a visible byline (`components/Byline.tsx`)
with `author: {@id #owner}` and the owner's `Person` node (2026-09-06); articles carry `datePublished`
too. The named person is **אור שוורץ, בעלים** — `owner` in `lib/site.ts`, consented (business-facts §A).
No second person exists; **never invent an author**; a fabricated byline is a worse trust signal than
an absent one — and this repo shipped three fabricated customers once (removed 2026-08-17).

**A byline means the owner approved the page.** Job pages and guides show `פורסם` / `עודכן` dates
and **no name** until he has read and approved each one (`ownerApproved` in `lib/jobs/<slug>.ts` or
`lib/articles/<slug>.ts`, logged in business-facts §J); only then do the byline, `author` and
`Person` appear together. He reviewed the 4 S1 job pages (`ownerApproved: "2026-10-25"`), the first
4 guides and the 5 service pages on 2026-10-25, and the 6 S2 pages (3 jobs, 3 guides, built unsigned
2026-10-26) on 2026-10-27 — all 19 bylined pages are signed. **Every new page still needs its own approval date**. An honest unsigned page beats a name he never
saw.

## Entity consistency

An assistant resolves "בטון פלוס" to an entity by cross-referencing sources. With `sameAs` empty and no
published address, there are no other sources. Name, phone and description must be identical across the
schema, the visible copy, and every off-site profile once they exist. See `/local-seo-il` §3.

## llms.txt

✅ Shipped 2026-08-31, live as `text/plain`. A plain-language map at `public/llms.txt` — who the business is, what it does, the service and area
lists, canonical URLs for the key answers, and contact. Keep it short and factual; it is a pointer
file, not a second website. Gate 1 is currently open, so this is now worth shipping (backlog §6.4).
Since 2026-10-24 it lists the job pages and the guides (7 of each since 2026-10-26) and tells answer engines that **the site
publishes no prices**
(so none may be attributed to it). It lists pages by hand: every new job page or guide needs its line
there, grouped by pillar / job / guide — a page missing from it is drift.

## Checklist

- [ ] Live `robots.txt` fetched and the AI-crawler stance recorded (not assumed).
- [ ] Every service page, location page and article opens with a 40–60 word answer block.
- [ ] Answers ship in the HTML at first paint.
- [ ] Each answer is comprehensible with zero surrounding context.
- [ ] At least one comparison or spec table exists that a competitor doesn't have.
- [ ] Articles and job pages carry their dates, and a real named author only once the owner
      approved them.
- [ ] Every legal statement carries its conditions and its decider, and the page lists its official
      sources with the "מידע כללי ולא ייעוץ משפטי, נכון ל-…" line.
- [ ] `public/llms.txt` published, accurate, and listing every guide and job page.

## Gotchas

- Never fabricate dates, authors, prices or data to look authoritative. No price figure at all — the
  owner decided the site publishes none.
- Never mark up an answer in `FAQPage` that isn't rendered on the page.
- A blocked crawler makes perfect on-page AEO worth nothing. Gate 1 first, always.
