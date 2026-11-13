---
name: page-imagery
description: Which image belongs in which slot on בטון פלוס — the measured inventory of every position that holds a picture (rendered width, ratio, size class, DOM order and which one is the single priority image), the rules for Hebrew alt and captions on AI illustrations, and the honesty rules that make them illustrations and never evidence of a job. Use before writing or editing content/images/plan.json, adding an image to a page, or judging whether a picture or its caption fits. Triggers "what image goes here", "which aspect ratio", "add a photo", "gallery", "why is this image cropped", "alt text", "caption", "srcset".
---

# Page imagery

**What ships.** Every content page carries two or more **AI-made illustrations** of concrete cutting
and drilling (owner decision 2026-10-29, CLAUDE.md §15): Gemini renders in the look of a phone
snapshot, made by the Media Studio `page-images` toolkit, approved by the owner on the local site
first, installed under `public/images/<group>/<slug>.webp`, described in
`content/images/manifest.json`, watermarked with the owner's logo bottom-right. Besides those the
site has the logo (`Logo` in `components/ui.tsx`: `public/brand/betonplus-logo-header.webp`, with
`betonplus-logo.png` + `betonplus-mark.png` for the JSON-LD and the share card) and the CSS-gradient
heroes (`.hero-grad`). The authoritative inventory of slots is `lib/images.ts` (`SlotId`) and the plan
`content/images/plan.json`; **this file is the measured layout spec behind them.** Every width below
is derived from the code, not chosen.

The container is the constant: `.container-x` is `max-width: 72rem` (1152px) with `padding-inline:
1.25rem`, so the widest content column is **1112px**, and at a 360px viewport it is **320px**.
Pillar, job and guide pages share `lg:grid-cols-[1.6fr_1fr]` with a 40px gap: the main column is
**~660px** at `lg`, capped at `max-w-3xl` (768px) below it. The aside (sticky quote card) never gets
an image — it competes with the conversion action.

## The slot inventory

| Route             | Slot · ratio · class                             | Where it sits                                                             | Widest rendered            | Notes                                                                                              |
| ----------------- | ------------------------------------------------ | ------------------------------------------------------------------------- | -------------------------- | -------------------------------------------------------------------------------------------------- |
| `/`               | `strip-1..3` · 4:3 · tile 960                    | `FieldStrip band` between `<Hero>` and `<TrustBar>`                       | ~360px (2 across on phone) | Renders only with ≥ 2 tiles; tile 1 is the page's priority image; tile 3 is hidden on phones       |
| `/`               | `team` · 3:2 · half 1200                         | `TeamTeaser` between `<WhyUs>` and `<ServiceAreasSection>`                | ~536px                     | One entry, three placements (`/`, `/about/`, `/contact/`) → its caption never names the technician |
| `/services/`      | `pair-1..2` · 4:3 · half                         | `FieldStrip cols={2}` after the answer block                              | ~376px                     |                                                                                                    |
| 5 pillars         | `main` · 4:3 · large 1400 · priority             | under the `depth.answer` paragraph                                        | ~660px                     | The page's single eager image                                                                      |
| 5 pillars         | `detail` · 3:2 · half                            | after the `depth.method` paragraph («ציוד ושיטת העבודה»)                  | ~660px                     |                                                                                                    |
| 5 pillars         | `work` · 3:2 · half                              | after the process list («איך אנחנו עובדים»)                               | ~660px                     | The finished result                                                                                |
| 7 jobs            | `main` · 4:3 · half · priority                   | `ArticleBody route leadSlot="main"`, under the `answer` block             | ~660px                     |                                                                                                    |
| 7 jobs            | `detail` · 3:2 · half                            | a `{ kind: "figure", slot: "detail" }` block in `lib/jobs/<job>.ts`       | ~660px                     | Placed at the end of the section it illustrates                                                    |
| `/guides/`        | derived 480×360 thumbnail of each guide's `lead` | start side of each card (`SiteImage`, not a `<figure>`)                   | 112–144px                  | Not a plan slot of its own; the first card that has one is the priority image                      |
| 7 guides          | `lead` · 4:3 · half · priority; `mid` = reuse    | `ArticleBody leadSlot="lead"`; `{ kind: "figure", slot: "mid" }` block    | ~660px                     | `mid` is another page's entry placed here by the plan's `reuse`                                    |
| `/about/`         | `team` (reuse) · `story` 4:3 · `work` 3:2        | under the answer · inside the owner card · after «איך עבודה מתנהלת אצלנו» | 768px column               | The team figure carries `data-images-notice="about"` right under it                                |
| `/contact/`       | `main` 3:2 + `team` reuse, no captions           | **below** the form (a conversion endpoint)                                | ~376px each                | Never above the form                                                                               |
| `/pricing/`       | `survey` 3:2 · `layers` 3:2                      | under the answer · under the «ששת הגורמים» heading (`max-w-2xl`)          | 768 / 672px                | Nothing legible: no digits                                                                         |
| `/faq/`           | `strip-1..2` (reuse of two pillar mains)         | `FieldStrip cols={2}` under the answer                                    | ~376px                     | No render of its own                                                                               |
| `/service-areas/` | `strip-1..3` · 4:3 · tile                        | `FieldStrip` after the intro section                                      | ~360px                     | Building-stock archetypes (older walk-up flat, private house, industrial hall) — **never a city**  |
| `/gallery/`       | `generated-1..18` · 4:3 · half                   | a 3-column grid with caption and a link to the illustrated page           | ~355px                     | 6 made for it + 12 reuse; the page carries `data-images-notice="gallery"`                          |
| every page        | footer note `data-images-notice="footer"`        | `Footer` bottom bar                                                       | —                          | Present exactly when a rendering is approved                                                       |

Not slots: the page heroes (`PageHero`, gradient — a photo there would move the LCP element off the
`<h1>`), the home hero card, the aside, the owner's avatar on `/about/` (it stays an initial — a
rendering is never a portrait), the share card (`app/opengraph-image.tsx`), the icons and the logo.

Two layout facts that are easy to get wrong:

- **There is no focal-point mechanism and no resizer.** `images.unoptimized` + `output: "export"` means the
  file in `public/images/` is the file every device downloads. That is why the toolkit's `finish`
  step writes one WebP per slot at a fixed long edge and byte budget (large ≤ 200 KB, half ≤ 170 KB,
  tile ≤ 120 KB, thumb ≤ 45 KB) and the plan keeps **one ratio per row** (nothing crops).
- **Priority is computed, not hard-coded.** The first content image in DOM order carries
  `fetchpriority="high"` and everything else `loading="lazy"`; `leadSlotOf`, `FieldStrip`'s first tile,
  `TeamTeaser priority` and `ArticleBody` derive it from what actually renders, so a rejected `main`
  moves the eager image to the next slot instead of leaving none. The postbuild gate fails a page with
  two or none.

## Adding or changing an image

1. Edit `content/images/plan.json` (agent `image-art-director`, never the manifest): one entry per
   render slot, `reuse` entries for placements of an existing image on another route. `plan lint` in
   the toolkit must be clean.
2. Run the pipeline (skill `page-images-pipeline`). The owner approves the digest, then the candidates
   on the board.
3. A new slot kind needs code first: add the id to `SLOT_IDS` in
   `scripts/images/lib/manifest-rules.mjs` and `SlotId` in `lib/images.ts`, wire the page (a
   `Figure`, `FieldStrip` or a `figure` block), and let the gate prove it renders.
4. Never an `<img>` written by hand for a content image; never a file dropped into `public/images/`.

## Alt text and captions (Hebrew)

Hebrew is what ships — the document is `lang="he-IL" dir="rtl"` and the alt is read aloud in Hebrew.
The toolkit's `alt` step writes both; `scripts/images/lib/manifest-rules.mjs` and the toolkit's
`validateAlt` enforce them, and the postbuild gate re-checks the built HTML.

- **Alt: 40–160 characters, one sentence, only what is visible**, mostly Hebrew. Never `תמונה של`,
  never `הדמיה` / `AI` (the note carries that), never a detail the camera cannot see.
- **Caption: 40–200 characters, optional** — it adds the trade context the picture supports (what
  the step is for, how it is done), never a finding, a result or a claim about this business.
- Forbidden everywhere in an alt or caption: a city or area name, a date, a customer, a count, a
  rating, a price, a warranty, a duration, a size with a unit (`ס״מ`, `מ״מ`, `אינץ׳`, `מ״ר`, `ק״ג`) and
  `קוטר` followed by digits, insurance or licence words, an ASCII quote touching Hebrew.
- **Names:** `אור שוורץ`, `שוורץ`, `אביעד בניה` never; the technician's first name `אביעד` only in a
  caption or note placed on `/about/`; `אור` (also "light") is not a banned word on its own.
- Hebrew punctuation: גרש `׳`, גרשיים `״` — `ממ״ד`, `אינץ׳`. A numeric or Latin run inside Hebrew
  needs the `.ltr` helper (skill `rtl-hebrew`).
- Trade words come from the toolkit's GLOSSARY block (`Media Studio/sites/betonplus/style.md`):
  מסור קיר על מסילה, מקדח ליבה, ליבה, דיסק יהלום, בוצה, שואב רטוב, יריעת ניילון, תמיכה, ממ״ד …

## Honesty — the gate this site is built around

- **An image here is an illustration of how the work is done, never a record of a job.** That is the
  whole defence against the error class that removed three invented testimonials (2026-08-17): the
  words around a picture never turn it into evidence. The site-wide note says so; the alt and
  caption rules above keep it true.
- **Never** a stock photograph, a competitor's image, a rendering in `og:image` / JSON-LD / a Google
  Business Profile, a certificate, licence, rating, badge or review, a before/after split, a named
  or identifiable customer, readable text or a brand in frame.
- **People:** only **אור שוורץ** (owner) and **אביעד** (technician), from their consented
  references; faces shown; never a third person, never a customer, never a face in a reflection.
  The two other portrait sets the owner supplied are not used. The company emblem (round blade and
  copper plus, text-free) appears on the technician's polo in about half the frames with a person;
  the lettered logo never appears on clothing.
- **Kit and safety realism** (what the judges reject): wet cutting shows water and grey slurry, never
  sparks; a rail saw is anchored; a core rig stands on an anchored stand; eye and ear protection
  while a blade or bit runs; props under a bearing opening; a ממ״ד frame shows drilling only; a
  demolition frame shows saw-cut blocks being lifted, never a breaker or a hammer; no machine carries
  a brand or text.
- Never imply a crew, a fleet or coverage beyond גוש דן והמרכז. A `strip` on `/service-areas/` shows a
  type of building, never a named city.
- If the owner later supplies real phone photos they enter the same manifest as `owner-supplied`
  and replace renderings one for one (docs/photo-briefs/ keeps the shot lists).

## Related

`.claude/agents/image-art-director` authors the plan · `.claude/agents/image-qa-reviewer` is the
second opinion on candidates · `.claude/skills/page-images-pipeline` runs the pipeline ·
`docs/eeat-and-trust.md` §6 · `docs/performance-guidelines.md` §1 and §4 ·
`.claude/skills/performance-web-vitals` and `.claude/skills/responsive-accessibility` for the
mechanics · `Media Studio/page-images/docs/contract.md` for the toolkit contract.
