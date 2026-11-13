---
name: page-images-pipeline
description: The site-side runbook for putting AI page images on בטון פלוס — the policy that must already be in place, the authored slot plan, the Media Studio page-images toolkit in order (plan lint → brief → digest → the owner's one yes → approve → pilot and calibration → generate → qa → alt → finish → stage), review on npm run dev:images and the board, install, npm run gate, deploy (ask first) and the post-deploy image checks, the cost table, the chest-emblem and two-person fallbacks, the retire and revocation policy, and what is site-specific for the next fleet site. Use when adding, regenerating, replacing or retiring images, when a candidate needs review, or when images:check fails. Triggers "generate the images", "run the image pipeline", "approve the batch", "replace this image", "retire an image", "images:check failed", "stage the candidates", "the badge on the shirt".
---

# Page images — the pipeline, site side

Read first: `CLAUDE.md` §15 (the decisions), skill `page-imagery` (what the words may say, the slot
inventory) and the contract that fixes every path and command —
`C:\Users\robiu\antigravity\Projects\Media Studio\page-images\docs\contract.md`. Where this file and
the contract disagree, the contract wins.

The toolkit lives in Media Studio, not here. This repo contributes the slot plan
(`content/images/plan.json`), the components (`Figure`, `FieldStrip`, `TeamTeaser`, `ArticleBody`),
the validator (`lib/images.ts`) and the gate (`scripts/images/check-images-out.mjs`); it carries no
`sharp` and no new dependency. This site's configuration lives in
`Media Studio\sites\betonplus\` (`site.json`, `style.md`, `judge.json`, `brand\logo.png`); the
reference portraits, the chest emblem and the consent record live in
`Media Studio\refs\betonplus\` and never enter git.

## The owner's touches — everything else runs unattended

| #   | Touch                                                                                           | Where                                                  |
| --- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| 1   | Approve the plan (done 2026-10-29), including the emblem on the shirt in about half the frames  | chat                                                   |
| 2   | Keep the consent record for אור and אביעד (relayed in chat 2026-10-29; signed copies to follow) | `Media Studio\refs\betonplus\CONSENT.md` (outside git) |
| 3   | One "yes" on the prompt-batch digest — it carries the three Hebrew notes                        | `Media Studio\sites\betonplus\plan-digest.md` → chat   |
| 4   | One board session (56 cards: "approve all passing" + spot checks)                               | `http://localhost:4310` beside `npm run dev:images`    |
| 5   | Confirm the deploy                                                                              | `ops/deploy-site.ps1 -Domain betonplus.co.il -Confirm` |

Expected spend ≈ US$25 against a hard cap of US$60 (`runner.costCapUsd`).

## 0. Prerequisites

- Policy in place: `CLAUDE.md` §15, this skill, `page-imagery`, the agents, the docs
  (`docs/business-facts.md` §A/§D/§K, `docs/eeat-and-trust.md` §6, `docs/content-standards.md` §6).
- `npm run gate` is green with the manifest as it is (an empty `images[]` passes while
  `gates.minPerContentPage` is 0).
- Media Studio: `cd page-images && npm install && npm test` (102 tests); `secrets/.env` holds
  `GEMINI_API_KEY` (billing on) and `ANTHROPIC_API_KEY` — by name, never printed.
- `node page-images/cli.mjs doctor --site betonplus` is all green (keys, models, 3 + 3 portraits,
  the RGBA logo, the emblem, `judge.json`, the lists, the style blocks, and that
  `site.json disclosure.texts` equals this repo's `content/images/notice.json`).

Toolkit commands run from the Media Studio root:
`cd "C:\Users\robiu\antigravity\Projects\Media Studio"` then
`node page-images/cli.mjs <cmd> --site betonplus [--dry-run]`.

## 1. The slot plan

`content/images/plan.json` is authored by the `image-art-director` agent: 56 render slots + 23
`reuse` entries (inventory in `page-imagery`). Subjects are English scene briefs; `context` is a
Hebrew quotation from the page beside the image; `fileSlug` is subject-based and never a city;
`badge` marks the frames where the technician's polo carries the emblem. Then:

```powershell
node page-images/cli.mjs plan lint --site betonplus
```

It must print 0 violations and 0 warnings: 28 routes, every one ≥ 2 images counting reuse; exactly
one priority per route; one ratio per row; the badge share near half of the frames with a person
and alternating inside each service. A people-free subject must not contain man, men, person,
people, technician, worker, crew, he, him, his, hand or hands (the scene check rejects them).

## 2. Prompts and the digest

```powershell
node page-images/cli.mjs brief  --site betonplus     # prompts\betonplus\<slot-id>.md, approved: null
node page-images/cli.mjs digest --site betonplus     # sites\betonplus\plan-digest.md, prints batch <sha8>
```

`brief` asks Claude (the scene writer) for one paragraph per slot and retries a rejected one up to
four times; a slot that still fails is re-run with `--only <id>`. The digest is the owner's page: one
line per slot, the fixed blocks once (PEOPLE:none/one/one-badge/two/two-badge, TRADE per service,
CAMERA, ISRAEL, NO TEXT, COMPOSITION), the consent record, the three Hebrew notes, the emblem share,
the cost estimate and the batch fingerprint. Give it to the owner.

## 3. The owner's yes → approve

Only after the owner says yes **in chat** to that digest:

```powershell
node page-images/cli.mjs approve --site betonplus --batch <sha8> --by "owner in chat"
```

It stamps `approved:` into every prompt whose fingerprint matches and refuses any prompt edited
since. Nobody edits `approved:` by hand; a new scene is a new batch. The same yes approves the
`notice.json` wording; changing it later needs a new approval.

## 4. Pilot ten, calibrate, then the batches

1. **Pilot** (≈ US$1): `generate --only` ten slots — 3 owner, 3 aviad, 1 both, 3 people-free, three of
   the seven person frames with the emblem — then `qa`. Look at them at full size. Measure how often
   the emblem renders clean; below half, the share drops or the emblem file is re-prepared (larger,
   higher contrast). Measure the face-match rate and the `both` frame.
2. **Calibrate:** label the pilot (the `image-qa-reviewer` agent helps), add it to
   `calibration/manifest.json` under `betonplus`, then
   `node page-images/cli.mjs qa --site betonplus --calibrate`. Go only when every HARD code reaches
   ≥ 90 % recall — in particular `text`, `branding`, `extra-person`, `face-mismatch`, `missing-ppe`,
   `badge-mismatch` and `wrong-trade`.
3. **Batches:** pillars + jobs (29) → home, about, contact, pricing, areas, services hub (16) →
   guides + gallery (13). For each:

```powershell
node page-images/cli.mjs generate --site betonplus --only services-,guides- --dry-run
node page-images/cli.mjs generate --site betonplus --only services-,guides- --cap 60
node page-images/cli.mjs qa       --site betonplus
node page-images/cli.mjs alt      --site betonplus
node page-images/cli.mjs finish   --site betonplus
node page-images/cli.mjs stage    --site betonplus --dry-run
node page-images/cli.mjs stage    --site betonplus
```

- `generate` is idempotent by render key, runs 2 at a time with 6 s pacing, retries 429/5xx, writes
  every paid call to the ledger first and refuses past the cap. A failed request does not use an
  attempt (3 failures per prompt stop it). A Gemini refusal on a face prompt gets one framing retry
  (the man seen three-quarter from behind), then a people-free twin of the slot.
- `qa` = deterministic checks + two vision judges in **strict mode**: any HARD code from either
  judge blocks the frame. Auto-regenerate up to 3 attempts with the judges' positive fixes, then
  `needs-owner` with the best attempt kept. A slot whose emblem fails twice (`badge-mismatch`) is
  re-briefed without the emblem so the page keeps its image.
- `alt` writes the Hebrew alt, caption and English alt from the finished pixels; two re-asks, then
  `alt-needs-edit` on the board. Never type alt text into the manifest yourself.
- `finish` resizes to the slot's long edge (1400 / 1200 / 960 / 480), composites the owner's logo
  bottom-right (`brand\logo.png`, ~20 % of the width, 180–360 px), writes WebP q80 (down to q38 to
  meet the byte budget) and drops metadata.
- `stage` copies candidates to `public/images/_candidates/<group>/` (gitignored) and appends
  `status: "candidate"` entries to `content/images/manifest.json`.

Before the owner's session, run the `image-qa-reviewer` agent over the candidates and fix what it
finds (regenerate, or edit the alt on the board).

## 5. Review on the real pages

```powershell
npm run dev:images                                  # next dev with IMAGES_DRAFT=1, in this repo
node page-images/cli.mjs review --site betonplus    # the board at http://localhost:4310
```

Candidates render in place with the «טיוטה — ממתין לאישור» badge; each board card links to
`http://localhost:3000<route>#img-<id>`. Check `/`, a pillar, a job, a guide, `/about/` (the team
figure and its note), `/contact/`, `/gallery/` and the footer. Decisions persist to
`Media Studio\review\betonplus\decisions.json`.

Prove the draft markers once: `IMAGES_DRAFT=1 npm run build` leaves `out/.images-draft` and appends to
`out/.live-draft`, and `deploy-site.ps1 -Domain betonplus.co.il -DryRun` refuses that build. Then
rebuild without the variable before anything else.

## 6. Install, status, gate

```powershell
node page-images/cli.mjs install --site betonplus --dry-run
node page-images/cli.mjs install --site betonplus
npm run images:status          # plan vs manifest per route
npm run gate                   # lint · typecheck · format:check · build (+postbuild) · check:depth
```

Approved → `public/images/<group>/<file>`, `status: "approved"`, the owner's edited text; rejected →
deleted from `_candidates/` (never entered git), a copy kept under
`Media Studio\finished\betonplus\rejected\`; regenerate → queued for the next batch. `git status` must
show only `public/images/**` and `content/images/manifest.json` (plus the dates below); never
`assets/`, never `_candidates/`. Commit only when asked.

When every content route has its two images: set `gates.minPerContentPage` to 2 in the manifest,
bump `routeUpdated` in `lib/site.ts` for `/`, `/services/`, the five pillars, `/service-areas/`,
`/about/`, `/contact/`, `/pricing/`, `/faq/`, `/gallery/`, `/guides/` and `/accessibility/`
(and `ACCESSIBILITY_UPDATED`), bump `dateModified` on each job and guide that gained an image, and
write the measured numbers into backlog §10.

## 7. Deploy — ask first

Skill `deploy-betonplus`: `-DryRun`, show the delta and the drift check, wait for the owner,
`-Confirm` (if the script's own build runs out of memory, build locally and use `-DeployOnly -Confirm`
— never on a draft `out/`). Then the post-deploy image checks from that skill: every sitemap URL
carries ≥ 2 content images with width/height/alt, the footer note on every page, `og:image`
unchanged, a sample `/images/...webp` answers 200 `image/webp`, PageSpeed mobile on `/`, one pillar
and one job (LCP ≤ 2.5 s, CLS 0), Rich Results Test on one pillar and one guide (no image in
schema), Search Console URL Inspection after a week. Then
`node page-images/cli.mjs mirror --site betonplus`.

## Cost table

| Item                                        | Unit (USD)              | Expected                 |
| ------------------------------------------- | ----------------------- | ------------------------ |
| `gemini-3-pro-image` frame with people, 2K  | 0.134                   | 24 slots ≈ 3.2 + retries |
| `gemini-nano-banana-2.1` people-free frame  | 0.0504                  | 32 slots ≈ 1.6 + retries |
| Retries (strict judging, the emblem, faces) | —                       | ≈ 8                      |
| Two judges per render, scene writer, alt    | per provider list price | ≈ 8                      |
| Calibration                                 | —                       | ≈ 3                      |
| **Total**                                   |                         | **≈ 25, hard cap 60**    |

First attempt for the whole batch: US$4.83; worst case with four attempts each: US$19.32
(the digest prints both). `status` prints the running total from the ledger; when `generate` refuses
past the cap, stop and report — the cap is the owner's number.

## Retire, replace, revoke

- A published `public/images/*` file is **never deleted or renamed casually**. Replacement = new slug
  - `retired: "YYYY-MM-DD"` on the old entry; file kept ≥ 60 days; then removed in one commit with its
    entry.
- Rollback never deletes an image: `wrangler pages deploy .\out.prev` (copy the newest
  `_next/static` in first, CLAUDE.md §10) or `git revert` of the manifest commit.
- Revoked consent (either person): a people-free twin at the same dimensions for every frame the
  person is in, installed as above, old entries retired, the references deleted the same day, live
  removal within 14 days. If only the emblem is withdrawn, the same twin without it.
- Real phone photos supplied by the owner enter as `owner-supplied` and replace renderings one for one.

## Troubleshooting

| Symptom                                               | Do                                                                                                                                                                  |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `images:check` fails on alt/caption stems             | Fix the text on the board (or ask the art director); never in the manifest by hand, never by weakening the stems                                                    |
| `images:check`: unreferenced file                     | A file in `public/images/` with no manifest placement — fix the manifest through the toolkit; never delete a live file                                              |
| `images:check`: two `fetchpriority="high"`            | A component passed `priority` twice; the first content image in DOM order is the only one                                                                           |
| `images:check`: `/images/` inside JSON-LD or og:image | Renderings never go there — remove the reference, not the check                                                                                                     |
| `images:check`: a disclosure marker is wrong          | The built text differs from `content/images/notice.json` (or the footer link is missing) — change the component, not the check                                      |
| `out/.images-draft` exists                            | The last build ran with `IMAGES_DRAFT=1`; rebuild without it                                                                                                        |
| `plan lint`: people-free scene mentions a person      | Remove "no people" / "hand" / "crew" from the slot's subject; the PEOPLE:none block already says nobody is there                                                    |
| The emblem renders garbled, doubled or lettered       | `badge-mismatch` rejects it; after two failures the slot is re-briefed without it. Persistent: re-prepare `badge.jpg` (larger, higher contrast), or lower the share |
| A frame shows sparks, a breaker, a hammer, dry dust   | `wrong-trade` / `impossible`: regenerate; the TRADE block says wet cutting only                                                                                     |
| Judge disagreement                                    | Strict mode blocks on either judge; the board flags it; the owner decides                                                                                           |
| Gemini refuses a face prompt repeatedly               | The framing fallback already ran; accept the people-free variant for that slot                                                                                      |
| The two-man frames keep failing face-match            | Keep `both` to the team frame, the wire-saw and the demolition mains; consider one-person versions                                                                  |

## What is site-specific for the next site

`Media Studio\sites\<slug>\site.json` carries the owner's policy (faces, names and where, disclosure
mode and texts, excluded routes, city image mode), the people and their consent lines, the brand
and logo files, the trade wording, the `lists` that find the routes in the repo, the emblem (`badge`),
the claim stems and patterns, the models and the cap; `style.md` the prompt blocks; `judge.json` the
site's QA code tables. On the site side: the slot components and the page wiring, the notice texts
(`content/images/notice.json`), the banned stems (`scripts/images/lib/manifest-rules.mjs`), the
excluded routes and `plan.json`. The onboarding steps are
`Media Studio\runbooks\page-images-for-a-site.md`.
