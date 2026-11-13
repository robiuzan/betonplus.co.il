---
name: new-article
description: Publish a Hebrew knowledge-hub article under /guides/[slug]/ — the typed block model, author attribution and dates, Article + BreadcrumbList + FAQPage schema derived from the blocks, the answer-block opening, and internal links into services and areas. Use when adding editorial content for topical authority and AEO. Triggers: "write an article", "blog post", "knowledge hub", "מדריך", "topical authority", "guide".
---

# Publish an article

The guides hub **exists since 2026-09-06** (backlog §6.7): `app/guides/page.tsx` (index) and
`app/guides/[slug]/page.tsx`, the typed block model in `lib/articles/types.ts`, the registry and
helpers in `lib/articles/index.ts`, one file per article (`lib/articles/<name>.ts`), the renderer
`components/ArticleBody.tsx`, and `articleJsonLd()` in `lib/seo.ts`. Seven articles are built (four
deployed and signed; three from S2, built unsigned 2026-10-26, signed 2026-10-27, not deployed
yet); the remaining
Tier-3 questions in `docs/keyword-map.md` §2 are the next ones. Adding an article = one new file +
one line in the registry; the route, sitemap, schema, hub card and service-page cross-links follow.

## Route

`/guides/` (index) and `/guides/[slug]/` (detail). Fully static-export compatible:
`export const dynamic = "force-static"`, `dynamicParams = false`, `generateStaticParams`.

Betonplus's emitted routes are ASCII, but the location slugs reserved in `serviceAreas` are Hebrew
(`תל-אביב`), so `/guides/` would match the silo's convention rather than depart from it. Either way,
Hebrew params arrive **percent-encoded** during static export:

```ts
const { slug } = await params; // Next 16: params is a Promise
const target = decodeURIComponent(slug).normalize("NFC");
return articles.find((a) => a.slug.normalize("NFC") === target);
```

The decision was forced to **ASCII** (`/guides/<ascii-slug>/`): the static export of Next 16.2.9
base64-encodes dynamic param values with `btoa` (Latin-1 only) while writing the segment cache, so a
Hebrew slug fails the build with `InvalidCharacterError: Invalid character` (hit 2026-09-06). Hebrew
lives in the `<h1>`, the breadcrumbs and the copy; the URL is Latin. `getArticle()` keeps the
decode+NFC and `lib/seo.ts`/`app/sitemap.ts` keep `encodeURI` as a no-op safety net.

## Typed blocks, not MDX

Articles live in `lib/articles/<name>.ts` as typed data and are registered in `lib/articles/index.ts`.
The canonical `Block`/`Article` types are in `lib/articles/types.ts` — this is the shape (keep it in
sync with that file):

```ts
export type Block =
  | { kind: "paragraph"; text: string }
  | { kind: "paragraphLinks"; parts: (string | { text: string; href: string })[] } // inline links
  | { kind: "heading"; level: 2 | 3; text: string }
  | { kind: "list"; ordered?: boolean; items: string[] }
  | { kind: "table"; caption: string; head: string[]; rows: string[][] } // → CompareTable
  | { kind: "answer"; q: string; a: string } // → the AEO block, exactly one, first
  | { kind: "faq"; items: { q: string; a: string }[] } // → FAQPage, exactly one
  | { kind: "image"; src: string; alt: string; width: number; height: number; caption?: string } // legacy, unused
  | { kind: "figure"; slot: "detail" | "mid" | "end" } // a manifest-placed illustration (CLAUDE.md §15)
  | { kind: "callout"; tone: "note" | "warn"; text: string }
  | { kind: "cta"; text: string };

export interface Source {
  label: string;
  href: string; // an official text — never a competitor or a directory
}

export interface Article {
  slug: string; // ASCII
  title: string;
  description: string;
  datePublished: string;
  dateModified: string; // ISO
  authorId: "owner"; // resolves to `owner` in lib/site.ts
  blocks: Block[];
  relatedServices: readonly string[];
  sources?: readonly Source[]; // official sources cited in the body
}
```

The job pages (`lib/jobs/`, `/new-service`) reuse this exact block model, so an `ArticleBody` change
lands on both. `paragraphLinks` with an `href` starting `https` opens in a new tab; internal `href`s
must point at a built route (`check-links` fails the build otherwise).

Why typed blocks rather than MDX: no new dependency and no second build step in a repo whose build is
already the release gate; strict TS stays meaningful; and — the real reason — **`FAQPage` and the
answer block are derived from the `faq` and `answer` blocks**, so the schema cannot drift from the copy
as it is edited.

There is no `content/` directory any more — the WordPress snapshot that lived there was deleted
2026-08-31 (`58d0749`, `/legacy-wordpress-layer`). Don't recreate it; typed data lives in `lib/`
next to `site.ts` and `seo.ts`, and the hub route reads it at build time like every other route.

## Structure

1. `<h1>` = the question, verbatim.
2. **An `answer` block within the first 60 words** — the complete answer before any preamble
   (`docs/content-standards.md` §5).
3. Body with **question-form `<h2>`s**. Each section answerable on its own.
4. At least one `table` or `list` a reader would screenshot. For this trade that means a real
   comparison — ניסור מול הריסה (עלות, שעות, רעש, אבק, סיכון מבני), or a thickness→method table. This
   is what makes the page citable rather than merely correct.
5. A `faq` block, 3–5 questions.
6. Author byline, `datePublished`, `dateModified`.
7. 2–3 in-copy links to services and to the job pages that fit, with descriptive Hebrew anchors.
   (The `/service-areas/` hub may be linked; there are no city pages to link yet.)
8. A `cta` block.
9. **Sources**, when the article states a rule — see below.

900-word floor. Depth is the point; a 900-word article that repeats the service page cannibalises it.
**One URL owns each query** — check the ownership table in `docs/keyword-map.md` before choosing the
question, and never write a guide on a query `/pricing/`, a pillar or a job page already owns.

**No price figures** — the owner decided on 2026-10-22 that the site publishes none. A cost question
is answered with what drives the cost.

### Legal and regulatory statements

A guide that answers a permit, noise, shared-building or Home Front Command question follows the
legal-content policy (`docs/content-standards.md` §6): each rule **with its conditions**, **who
decides** (הוועדה המקומית, פיקוד העורף, האסיפה הכללית), the official text linked in `sources` (Nevo or
the Knesset legislation database, oref.org.il, gov.il, a municipal page), and the line "מידע כללי ולא
ייעוץ משפטי, נכון ל-dd/mm/yyyy". `components/SourcesList.tsx` renders the list and that line; since
S2 (2026-10-26) `app/guides/[slug]/page.tsx` renders `<SourcesList sources={a.sources}
asOf={formatDateIL(a.dateModified)} />` after the FAQ whenever a guide sets `sources` — the three S2
guides do. A time-limited rule (a temporary order) also gets a watch row in
`docs/business-facts.md`.

### Frozen sentences

Six of the eight sentences quoted by the owner-approved announcement-bar lines live in guides
(`sawing-vs-demolition`, `engineer-approval`, `opening-and-stability`), two of them as titles. Never
edit, split or move them; add new blocks beside them, and run
`node scripts/live/check-live-register.mjs` after any guide edit. The full list is in the
`hebrew-copywriter` agent and `/qa-build-gate` §7b.

## Schema

`Article` with `headline`, `description`, `image`, `datePublished`, `dateModified`, `author`
(`{ "@id": "…/#owner" }` — only once `ownerApproved` is set), `publisher` (`@id` → the site-wide business node), `mainEntityOfPage`.
Plus `BreadcrumbList` (`בית › מדריכים › {title}` — `breadcrumbJsonLd()` prepends בית itself) and
`FAQPage` derived from the `faq` blocks. See `docs/schema-graph.md` §6.

`articleJsonLd(article, path)` in `lib/seo.ts` builds the node; on an approved guide the route also
emits `personJsonLd()` on the same page so `#owner` resolves without a cross-page lookup, exactly as
`app/services/[slug]/page.tsx` does. An unsigned guide emits `Article` without `author` and no
`Person` node.

**The author is a real named person, and one exists:** אור שוורץ, בעלים — `owner` and
`ownerJobTitle` in `lib/site.ts`, the `Person` node `#owner` from `personJsonLd()`, and the visible
byline in `components/Byline.tsx` (the visible surface and the markup must name the same person).
Any biographical fact beyond what `owner` holds is 🔶 unconfirmed. **Never invent a second byline** —
this repo shipped three fabricated customers once, removed 2026-08-17 (backlog §7.1); don't add a
fictional person.

**A page carries his name only after he has read and approved it** (owner policy 2026-10-24, logged in
the byline sign-off log in `docs/business-facts.md` §J). He agreed on 2026-10-25 to approve each page
under his name, and the same day he **reviewed the 4 guides that existed then** (`ownerApproved:
"2026-10-25"`, logged in §J), so their bylines are covered; on 2026-10-27 he approved the three S2
guides (built unsigned 2026-10-26), so all seven are signed. **Every new guide still needs its own
dated approval.** Since S2 (2026-10-26) the guide route has the same switch the job pages use:
`ownerApproved` on the `Article` turns on `<Byline showAuthor />`, `author` and `personJsonLd()`
together; without it the guide ships with its dates and no name.

**Pricing and removal in an article:** no price figure, ever. Drilling is priced **per hole** with
**no minimum charge** (owner, 2026-10-25) and may be stated; the sawing unit is still unconfirmed, so
sawing stays in trade wording. **Removal of the cut concrete is not included on every job** — it is
set in the quote; never write "פינוי כלול".

**Never reintroduce** "ביטוח צד ג׳", "+1,000 פרויקטים" or "משנת 2005" / "מעל 20 שנה" in an article —
the owner said on 2026-10-25 that none is true, and they were removed from the site.

## Topic selection

Start from `docs/keyword-map.md` — the Tier-3 questions people actually type and the ownership table.
Published (2026-09-06): ניסור בטון או הריסה · מתי צריך אישור קונסטרוקטור · האם פתיחת פתח פוגעת
ביציבות המבנה (it also owns "איך יודעים אם קיר תומך (נושא)?" since 2026-10-24) · קידוח יבש או רטוב.
Built in S2 (2026-10-26, signed 2026-10-27, not deployed), each owning its own queries:

- פתיחת חלון או דלת בקיר חיצוני — צריך היתר? (`exterior-wall-permit`; exterior-wall permit queries;
  `engineer-approval` keeps the engineer queries and its title)
- עד איזו שעה מותר לקדוח ולנסר בטון? (`noise-hours`; written after reading the noise by-laws of the
  demand cities)
- האם מותר לקדוח בקיר ממ״ד? כללי פיקוד העורף (`mamad-drilling`) — unblocked 2026-10-25 (the owner
  confirmed drilling into and cutting existing ממ״ד walls). It states Home Front Command's rules with the official
  oref.org.il link — no chiselling ממ״ד walls; pipes only through an HFC-approved standard passage; an
  AC only on the ממ״ד's inner wall per ת״י 994 part 5; no change to the window or blast door without
  HFC approval — names HFC as the decider, names no passage system (he uses an HFC-approved one but
  did not name it), never interprets the bio's "כולל ממ״דים", states our own practice — a structural
  engineer's written instruction always before the passage hole (owner 2026-10-27, Q13) — and is a
  calm page (`live.config.mjs`, set 2026-10-26, confirmed by the owner 2026-10-27, Q10). It owns "האם מותר לקדוח
  בקיר ממ״ד" and "מזגן בממ״ד פיקוד העורף"; the drilling queries belong to the `core-drilling/mamad`
  job page.

Next in the approved plan:

- מה ההבדל בין ניסור דיסק לניסור בכבל יהלום — ובאיזה עובי עוברים ביניהם?

Not a guide: "כמה עולה ניסור בטון" — `/pricing/` owns it, and it carries no figures by owner
decision. Each guide should answer its question **better than the service page does**, then link to
the service page and the matching job pages for the commercial action.

## Steps

1. Pick a Tier-3 question; confirm no existing page already targets it.
2. Create `lib/articles/<name>.ts` exporting an `Article` (ASCII `slug`), and add it to `articles` in `lib/articles/index.ts`.
3. Write to the structure above; every claim free or 🔶 (`docs/content-standards.md` §6).
4. Register the slug so `generateStaticParams` picks it up, and add the article URLs to
   `app/sitemap.ts` beside `staticRoutes` + `services` (`encodeURI` for a Hebrew slug); date each
   in `routeUpdated`.
5. `Article` + `BreadcrumbList` + `FAQPage`, plus `personJsonLd()` and `<Byline>`, are wired by the
   route already — check they emit.
6. Related service pages link back automatically (`relatedServices`); jobs that list the guide in
   `relatedGuides` show on it as "עבודות קשורות". Add the URL to `public/llms.txt` by hand.
7. **Images (CLAUDE.md §15):** a new guide needs its two slots in `content/images/plan.json` — a
   `lead` (rendered under the `answer` block by `ArticleBody leadSlot="lead"`, which also feeds the
   `/guides/` card thumbnail) and a `mid` reuse placed by a `{ kind: "figure", slot: "mid" }` block at
   the end of the section it illustrates. Hand the plan entry to `image-art-director`, run the
   `page-images-pipeline`, never hand-write an `<img>` or an `image` block. Until its images are
   approved the guide renders correctly without them.
8. `npm run lint && npm run typecheck && npm run format:check && npm run build`; verify the route and
   the sitemap entry, and that the frozen sentences still pass (`/qa-build-gate` §7b).

## Checklist

- [ ] ≥900 unique words; answers the question better than any existing page.
- [ ] `answer` block in the first 60 words, complete in the first sentence.
- [ ] Question-form `<h2>`s; one `<h1>`.
- [ ] At least one table or comparison worth citing.
- [ ] Author is `#owner` (`personJsonLd()` + visible `<Byline>`) only with his logged approval; real
      dates.
- [ ] No price figure; every legal statement with its conditions, its decider and an official source.
- [ ] `Article` + `BreadcrumbList` + `FAQPage` emitted, FAQ derived from the blocks.
- [ ] 3+ contextual internal links with descriptive anchors; inbound links added from related pages.
- [ ] Present in `out/` and `out/sitemap.xml`.
- [ ] Two image slots planned (`lead`, `mid`); `{ kind: "figure", slot: "mid" }` placed; no hand-written `<img>`.
