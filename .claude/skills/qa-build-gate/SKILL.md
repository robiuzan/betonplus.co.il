---
name: qa-build-gate
description: The release gate before any deploy — clean build, lint, typecheck and format:check, a route-count assertion, title/canonical/H1/JSON-LD greps on out/, sitemap parity with the emitted tree, the fabricated-review stop-ship check, orphans, output weight, and the auditor sweep. Use before every deploy or when asked whether the site is ready to ship. Triggers: "run the build gate", "is this ready to ship", "pre-deploy check", "QA the site", "verify the build".
---

# Build gate

Everything here runs against `out/` — the artifact that actually ships. A passing `npm run build` is
the start of this gate, not the end of it.

## 1. Clean build

```bash
rm -rf .next out
npm run lint && npm run typecheck && npm run format:check && npm run build
```

**The `rm -rf .next` matters.** The fleet has repeatedly shipped multi-MB dev-only chunks (`main.js`,
`fallback/main.js`, `fallback/amp.js`) from a polluted `.next/` — a `next dev` run's artifacts
surviving into the export. betonplus is currently clean (§9 below); the `rm -rf` is what keeps it that
way. Deleting files from `out/` afterwards is NOT the fix.

All four commands must pass. `format:check` is included because a Stop hook formats changed files — an
unformatted file means something bypassed it.

`npm run build` is itself several gates. `prebuild` runs the live-kit checks (`check-live-copy` →
`check-live-register` → `check-live-schedule`); loading `lib/jobs/index.ts` validates the job registry
(unknown pillar, non-ASCII slug, missing related job or guide, misplaced answer/faq block, an in-copy
link to an unbuilt route — each throws); `postbuild` runs `check-titles.mjs`, **`check-links.mjs`**
(any `href="/…"` in `out/` whose target page is not in the export fails the build) and
`check-live-out`. Never build with `LIVE_DRAFT=1` for a deploy.

## 2. Route count

```bash
find out -name index.html | wc -l          # expect 33: 30 content routes (incl. /gallery/) + /thank-you/ + /404/ + /_not-found/
find out -name '*.html' | wc -l            # expect 34: the 33 above + out/404.html
ls out/services/*/*/index.html | wc -l     # expect 7 job pages
grep -c '<url>' out/sitemap.xml            # expect 30: 11 static (incl. /guides/ and /gallery/) + 5 services + 7 guides + 7 jobs
test -f out/robots.txt && echo ok
test -f out/_headers && test -f out/_redirects && echo ok   # edge files ship with the export
```

Before the job pages (wave 0 alone) the numbers were 22 / 23 / 0 / 19, with only the four S1 job
pages (before S2's three guides and three jobs, 2026-10-26) 26 / 27 / 4 / 23, and before `/gallery/`
(2026-10-29) 32 / 33 / 7 / 29. If the counts move, something
was added or dropped. Reconcile before shipping. The sitemap derives from `staticRoutes` in
`lib/site.ts`, `services`, `articles` (`lib/articles`) and `jobs` (`lib/jobs`) — a new static page must
be added to `staticRoutes` or it silently misses the sitemap; this parity check is what catches that.

## 3. Titles — uniqueness and the brand count

```bash
grep -rho '<title>[^<]*</title>' out --include=index.html | sort | uniq -c | sort -rn
grep -rl 'בטון פלוס | בטון פלוס' out --include=index.html
```

The second command must return **nothing** — the historical `/about/` doubled-brand case was fixed
2026-08-17 (backlog §2.1). Any hit is a regression. Also confirm no two content routes share a
`<title>` or a description.

Note the homepage title legitimately appears three times: `/`, `/404/` and `/_not-found/` inherit the
layout default — so the 33 `index.html` files carry 31 unique titles (what `check-titles` reports).

**The search-language titles of 2026-10-24 must hold.** The retired titles are kept in
`docs/keyword-map.md` for a deliberate rollback only; none may reappear by accident:

```bash
grep -rhoE '<title>[^<]*</title>|<h1[^>]*>[^<]*</h1>' out --include=index.html \
  | grep -F -e 'ניסור בטון וקידוח יהלום מדויק' -e 'קידוח יהלום / קידוח ליבות' \
            -e 'הריסה מבוקרת ופירוק אלמנטי בטון' -e 'אזורי שירות — ניסור בטון בגוש דן' \
            -e 'מחירון ניסור וקידוח בטון'                      # expect nothing
grep -o '<title>[^<]*</title>' out/index.html                  # בטון פלוס | ניסור וקידוח בטון ביהלום
```

Job pages use the layout template (their `metaTitle` is bare); pillar pages use `absoluteTitle`.
The longest rendered title is 58 characters (`core-drilling/air-conditioner`, 2026-10-26) — keep new
ones under ~60.

## 4. Canonicals

```bash
grep -rL 'rel="canonical"' out --include=index.html      # expect only /404/ and /_not-found/
```

Every content route needs exactly one self-referencing canonical with a trailing slash.

## 5. One H1

```bash
for f in $(find out -name index.html); do
  n=$(grep -o '<h1' "$f" | wc -l); [ "$n" -ne 1 ] && echo "$f: $n";
done
```

Expect no output.

## 6. Structured data

```bash
grep -rL 'application/ld+json' out --include=index.html   # expect empty
grep -rl 'BreadcrumbList' out --include=index.html | wc -l  # expect 29 (all 30 content routes but /)
grep -o '"@type":"ListItem"' out/services/wall-sawing/door-opening/index.html | wc -l  # expect 4 (בית › שירותים › pillar › job)
grep -rl 'aggregateRating\|"@type": *"Review"' out --include=index.html  # expect NONE
grep -rl 'FAQPage' out --include=index.html | wc -l       # expect 20 (/faq/ + 5 services + 7 guides + 7 jobs)
grep -l 'FAQPage' out/index.html out/pricing/index.html   # expect NONE — never / or /pricing/
grep -rlE 'OfferCatalog|"@type":"Offer"|priceSpecification' out --include=index.html  # expect NONE — no prices
```

Any `Review` or `AggregateRating` without a verifiable public source is a **stop-ship**, not a warning
(`docs/schema-graph.md` §4).

**Bylines follow approval.** A page may show "מאת אור שוורץ" — and carry `author` + the `Person` node —
only after the owner has approved it (logged in `docs/business-facts.md` §J; on a job page or a
guide, `ownerApproved` in `lib/jobs/<slug>.ts` or `lib/articles/<slug>.ts`, set only after he has
read that page). He agreed on 2026-10-25 to approve each page under his name and approved every page
that carried it that day; each **new** page still needs its own dated approval. The visible byline and the schema `author` must
cover exactly the same pages:

```bash
diff <(grep -rlF 'href="/about/">אור שוורץ</a>' out --include=index.html | sort) \
     <(grep -rlF '"author":{"@id"' out --include=index.html | sort)   # expect no output
grep -n 'ownerApproved' lib/jobs/*.ts lib/articles/*.ts   # each hit needs a matching row in the sign-off log
```

Today 19 pages carry the byline — every bylined page is signed (business-facts §J): the 5 pillars,
the first 4 guides and the 4 S1 job pages approved 2026-10-25 (guides and jobs via `ownerApproved:
"2026-10-25"`), and the 6 S2 pages (3 jobs, 3 guides, built unsigned 2026-10-26) approved
2026-10-27 (`ownerApproved: "2026-10-27"`). Each side of the diff should find 19 pages (13 on the
unsigned-S2 build of 2026-10-26, 9 on a wave-0 build without the job pages), the diff prints
nothing, and `Person` (`#owner`) ships on 20 pages — those 19 plus `/about/`. A new page with a byline and no §J row is a stop-ship.

## 7. The fabricated-review check — betonplus-specific

```bash
grep -rl 'אבי כהן\|מאיה לוי\|דניאל אזולאי' out --include=index.html
```

These are the three **invented** testimonials that were removed 2026-08-17 together with the
`/reviews/` route (backlog §7.1). The grep must return **nothing** — any hit means fabricated content
came back, which is a **stop-ship**, full stop. A fabricated review is a Google spam-policy violation
and a consumer-protection exposure; reviews may only return as real, attributed quotes.

## 7b. Frozen sentences

Eight sentences are quoted by the owner-approved announcement-bar lines (`content/live/`, CLAUDE.md
§14). `check-live-out` fails the build if one disappears, but run this after any content edit so the
miss is named — every line must print `ok`:

```bash
check() { if grep -qF -- "$1" "out$2index.html"; then echo "ok   $2"; else echo "MISS $2 :: $1"; fi; }
check 'שלחו תמונה של הקיר בוואטסאפ ונגיד לכם אם זה ניסור, הריסה, או קודם מהנדס.' /guides/sawing-vs-demolition/
check 'מתי צריך אישור קונסטרוקטור לפתיחת פתח?' /guides/engineer-approval/
check 'במחיצה שאינה נושאת אין צורך במהנדס, אבל כשיש ספק אם הקיר נושא, הספק עצמו הוא הסיבה להזמין אותו.' /guides/engineer-approval/
check 'ניסור יהלום שקט יחסית ובלי רעידות, אבל הוא עדיין עבודה שנשמעת, ותיאום מראש חוסך תלונות באמצע היום.' /guides/engineer-approval/
check 'אמרו לנו מה צריך לעבור בחור ואנחנו נתאים את קוטר הקידוח, כולל מרווח לשרוול ולאיטום.' /services/core-drilling/
check 'מקטרים קטנים למעבר כבל או צינור בודד ועד קטרים גדולים למעברי תעלות מיזוג ואוורור.' /services/core-drilling/
check 'תוכנית קודם, ניסור לפיה, ואז המבנה בטוח.' /guides/opening-and-stability/
check 'ניסור בטון או הריסה — מה מתאים לפתח שלי?' /guides/sawing-vs-demolition/
node scripts/live/check-live-register.mjs
```

A `MISS` means a sentence was edited, split by a link or moved off its page. Restore it verbatim —
never edit `content/live/*.mjs` to match new copy; that needs a new owner approval.

## 7c. No prices, no unsourced promises

The owner decided on 2026-10-22 that the site publishes **no price figures** (`docs/business-facts.md`
§C); `public/llms.txt` tells answer engines so. A figure anywhere contradicts both. Every command must
print **nothing** — currency before the number, currency after it, the starting-price phrases, then
the promise words removed 2026-10-24:

```bash
grep -rlE '₪ ?[0-9]|[0-9] ?(₪|ש״ח|ש"ח|שקל)' out --include=index.html
grep -rnE '₪ ?[0-9]|[0-9] ?(₪|ש״ח|ש"ח|שקל)' app components lib
grep -rnE 'החל מ-|מחיר התחלתי|מחירי פתיחה|מחירי התחלה|המחיר ההתחלתי' app components lib
grep -rnE 'מענה מהיר|ללא התחייבות' app components lib
```

`במהירות` is not in the last grep because the copy uses it descriptively ("הכבל נע במהירות"); review
it by hand (`grep -rn 'במהירות' app components lib`) — it is a defect only where it promises our
response or turnaround. The business node's `priceRange: "₪₪"` comes from the roster manifest and is a
price-level symbol, not a figure; it does not match these greps.

**Removal is not included on every job** (owner, 2026-10-25, Q12) — it is set in the quote. This must
print nothing (it catches the old wording: two meta descriptions and the trust-bar item):

```bash
grep -rnF -e 'פינוי כלול' -e 'פינוי — כלול' -e 'שנחתך — כלול' app components lib public
```

Then read every `grep -rn 'פינוי' app components lib` hit: removal off site appears only as "לפי
הסיכום בהצעת המחיר" / "נקבע בהצעת המחיר" / "לא כלול בכל עבודה", never in an "included" list as a
promise. "מחיר לכל קידוח" and "ללא מינימום" are **confirmed** (Q2) — not a defect, as long as no
figure sits beside them.

## 8. Sitemap parity

```bash
find out -name index.html | sed 's|^out||; s|index.html$||' | sort > /tmp/emitted.txt
grep -o '<loc>[^<]*</loc>' out/sitemap.xml | sed 's|</\?loc>||g; s|https://betonplus.co.il||' \
  | sort > /tmp/sitemap.txt
diff /tmp/emitted.txt /tmp/sitemap.txt
```

`/404/`, `/_not-found/` and `/thank-you/` (noindex) are expected to differ — all three are correctly
excluded from the sitemap. Nothing else should.

## 9. Orphans

```bash
# The live surfaces (CLAUDE.md §14) are sitewide chrome: the announcement bar and the seasonal
# cards sit on every page, hidden until their season, so their links are boilerplate, not context.
# Strip both regions before collecting links, or a seasonal line would mask a real orphan.
find out -name index.html -print0 \
  | xargs -0 perl -0777 -ne 's/<div class="live-topbar".*?<\/div><\/div>//gs; s/<div class="live-dialogs".*?<\/dialog><\/div>//gs; print' \
  | grep -o 'href="/[^"]*"' | sed 's|href="||; s|"$||' | sort -u > /tmp/linked.txt
comm -23 /tmp/emitted.txt /tmp/linked.txt
```

Currently prints only `/404/`, `/_not-found/` and `/thank-you/` (reached by form navigation, not
links — by design), which is correct. Anything else is a new orphan.

The opposite direction — a link to a page that does not exist — is already a build failure:
`check-links.mjs` runs in `postbuild` and reads every `href="/…"` in `out/`. If you build some other
way, run it by hand: `node scripts/check-links.mjs` (expect `every target exists`).

## 10. Output weight

```bash
find out -name '*.js' -size +1M -exec ls -lh {} \;    # expect nothing
du -sh out                                            # ~3.9 MB baseline before page images; +≈7–9 MB with them
du -sh out/images                                     # ≤ 12 MB (gates.maxTotalBytes)
```

## 10b. Page images (CLAUDE.md §15)

`check-images-out.mjs` is the last `postbuild` step and does the real work; this section is what to
read in its output and what to spot-check by hand after the images are installed.

```bash
npm run images:check                                  # the gate on the current out/ — must end "all checks passed"
npm run images:status                                 # plan vs manifest: 0 missing once installed
test -f out/.images-draft && echo "DRAFT BUILD — never ship"     # expect nothing; also check out/.live-draft
ls out/images/_candidates 2>/dev/null                 # expect nothing — candidates never ship
grep -c 'fetchpriority="high"' out/services/wall-sawing/index.html   # expect exactly 1 on any image-bearing page
grep -o '<img[^>]*/images/[^>]*>' out/services/core-drilling/mamad/index.html | wc -l    # expect 2 (main + detail)
grep -rl 'data-images-notice="footer"' out --include=index.html | wc -l  # expect every page (33) once an image is approved
grep -c 'data-images-notice="about"' out/about/index.html             # expect 1 while the team figure renders
grep -c 'data-images-notice="gallery"' out/gallery/index.html         # expect 1, always
grep -rl '/images/' out --include=index.html | xargs grep -l 'application/ld+json' \
  | xargs grep -cE '"image"|ImageObject'              # expect no image in any JSON-LD block
grep -o 'og:image[^>]*' out/index.html                # still the build-time share card, never /images/
git status --short | grep -E 'assets/|_candidates/'   # expect nothing
```

After install: every content route carries ≥ 2 `<img src="/images/…">` with numeric `width`/`height`
and a Hebrew `alt`; the gate's per-route table shows a priority image on each (`ok`); `/gallery/`
shows 18 and stays under its 2 MB budget; the footer note links to `/gallery/`; `npm run check:depth`
still passes (a caption never pads a job page's 600 unique words — figures are stripped).

## 11. Content floors

Spot-check that no page regressed below `docs/content-standards.md` §1. Every content page cleared its
floor in waves 2–4 (service pages 456–574, `/faq/` 850, `/pricing/` 602, `/about/` 525, `/service-areas/`
434, `/services/` 377 — measured before the 2026-10-24 rewrites of `/pricing/` and `/faq/`;
re-measure those two). Measure **unique-to-page** words — strip tags, then subtract the vocabulary
common to every page — because raw counts flatter a shared template.

**Job pages are measured by script** — floor 600 unique-to-page words (text shared with any other job
page or any pillar is dropped):

```bash
npm run check:depth        # node scripts/check-depth.mjs; exits 1 if any job page is under 600
```

Then do the swap test by reading: put a sibling job's noun in place of this one's ("חלון" for
"דלת"). If the page still reads true, it fails the doorway test whatever the count says.

## 12. No hard-coded font preloads

Two gstatic `woff2` preloads shipped 2026-08-25 and were **removed 2026-09-01**: Google Fonts serves a
different file per user-agent class, so a fixed pair matched desktop only and cost every mobile
visitor ~19 KB of unused downloads. The correct state is **zero** preloads until the fonts are
self-hosted under a stable URL.

```bash
grep -o '<link[^>]*rel="preload"[^>]*woff2[^>]*>' out/index.html | wc -l   # expect 0
```

A non-zero count means someone reinstated the desktop-only preload — fail the gate.

## 13. Live checks after deploy

```bash
curl -sSI https://betonplus.co.il/ | grep -iE 'strict-transport|content-security|x-frame|server'
curl -sS https://betonplus.co.il/robots.txt | head -40
curl -o /dev/null -w '%{http_code}\n' "https://www.googletagmanager.com/gtm.js?id=GTM-KWGGH438"
```

The GTM check must return **200**. The live `robots.txt` must match `out/robots.txt` **byte for byte** —
Cloudflare's managed AI-crawler block is gone since 2026-08-25, and a zone change could silently
re-inject it with no repo change (`/aeo-answer-content`). Diff, don't assume.

After the deploy that carries the old-WordPress 301s (`public/_redirects`, 2026-10-24), check one
redirect per target and that `/reviews/` still redirects — each must print `301` and the new path:

```bash
for p in /%D7%9E%D7%97%D7%99%D7%A8%D7%95%D7%9F/ /%d7%90%d7%95%d7%93%d7%95%d7%aa /services/%D7%A9%D7%99%D7%A8%D7%95%D7%AA-1/ /locations/%D7%AA%D7%9C-%D7%90%D7%91%D7%99%D7%91/ /reviews/; do
  curl -s -o /dev/null -w "%{http_code} %{redirect_url}  $p\n" "https://betonplus.co.il$p"
done
```

New pages (job URLs) must answer **200**; then request indexing for them in Search Console.

## 14. Auditor sweep

For a substantive change, run the relevant agents against the fresh `out/`:

| Changed                         | Run                                                                         |
| ------------------------------- | --------------------------------------------------------------------------- |
| metadata, routes, sitemap       | `seo-auditor`                                                               |
| JSON-LD                         | `schema-auditor`                                                            |
| copy, claims, imagery           | `eeat-trust-auditor`                                                        |
| a batch of job pages or guides  | `seo-auditor`, `schema-auditor`, `eeat-trust-auditor`, `aeo-geo-strategist` |
| CTAs, the form, quote checklist | `cro-conversion-auditor`                                                    |
| components, images, colours     | `perf-a11y-auditor`                                                         |
| headers, form, deps             | `security-auditor`                                                          |
| any TS/React                    | `ts-react-reviewer`                                                         |

## Stop-ship list

- A doubled brand suffix in any `<title>` (there are none — fixed 2026-08-17).
- A missing or non-self-referencing canonical on a content route.
- Zero or multiple `<h1>` on any page.
- `Review` / `AggregateRating` markup without a source.
- **A new fabricated testimonial, name or quote.**
- A route in `out/` missing from `sitemap.xml`.
- Any unreferenced file over 1 MB under `out/_next/`.
- `lint`, `typecheck`, `format:check` or `build` failing (which includes `check-links` and the job
  registry validation).
- A live claim that `docs/business-facts.md` marks 🔶.
- **Any of the three claims the owner said are not true** (2026-10-25) — "ביטוח צד ג׳" or other
  insurance wording, "+1,000 פרויקטים", "משנת 2005" / "מעל 20 שנה" — in rendered copy, metadata,
  `llms.txt`, or a `foundingDate` in the JSON-LD.
- **Any price figure or starting-price phrase** (§7c), or `Offer`/`OfferCatalog` markup.
- **A frozen sentence missing or changed** (§7b).
- **A byline or `author` on a page the owner has not approved**, or the two lists disagreeing (§6).
- A job page under 600 unique words (`npm run check:depth`) or failing the swap test.
- A retired title back in a `<title>` or `<h1>` (§3).
- **Any `/images/_candidates/` reference, `.images-draft` or `.live-draft` marker in an export that is
  about to ship**; an `/images/` path inside JSON-LD or `og:image`; a page with two (or no)
  `fetchpriority="high"` images; an `<img>` without `width`/`height`/alt; an alt or caption with a
  banned stem (a city, a size with a unit, a customer, a rating, a price, the technician's first name
  outside `/about/`); a disclosure marker that is missing, doubled or not word for word
  `content/images/notice.json`; any file under `public/images/` the manifest does not vouch for; a
  deployed image file deleted (§15).

## Then

`/deploy-betonplus` — dry run first. **Pushing to `main` does not deploy.**
