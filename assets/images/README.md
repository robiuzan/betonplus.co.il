# assets/images — masters and review copies (not shipped)

Local, per-machine copies of the material behind `public/images/`. **Only this README is in git**:
`/assets/images/*` is gitignored (the repo is public, and the masters show two named people in
scenes that never happened), and nothing in this folder is deployed. What ships is
`public/images/<group>/<file>.webp`, written by the Media Studio page-images toolkit's `install`
step, and described entry by entry in `content/images/manifest.json`.

| Folder     | What lives here                                                                                                                                                   | Source of truth                                                                                    |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `masters/` | Full-size renders and their `.json` sidecars (model, prompt sha, refs sha, aspect, size, cost, attempt, QA verdict) for every image that reached `public/images/` | `Media Studio/masters/betonplus/<slot-id>/<renderKey8>-a<n>.<ext>` (durable, gitignored there too) |
| `review/`  | Copies of the board decisions, QA notes and rejected candidates for this site                                                                                     | `Media Studio/review/betonplus/decisions.json`, `Media Studio/finished/betonplus/rejected/`        |

- **Fresh clone / another machine:** this folder holds only this file. The durable copies live in
  Media Studio on the workstation that ran the pipeline (and in its `mirror` target). Nothing in the
  build reads this folder, so an empty one is fine.
- **Never put a file here to "get it on the site".** The only way pixels reach `public/images/` is
  the toolkit's `stage → review → install` path (CLAUDE.md §15, skill `page-images-pipeline`). A
  file dropped straight into `public/images/` with no manifest entry fails `npm run images:check`.
- **Reference portraits and the emblem reference never come here.** They live in
  `Media Studio/page-images/refs/betonplus/` (gitignored, never uploaded, never copied into any
  site repo) with the consent record `CONSENT.md` beside them.

## What the images are

Every picture the toolkit installs is an AI-made illustration of how concrete cutting and drilling
is done, in the look of a phone snapshot taken on site. The site says so once, in plain Hebrew:
the footer line on every page, the line under the team figure on `/about/`, and the intro of
`/gallery/` (texts in `content/images/notice.json`, approved by the owner in chat). No image is
evidence of a specific job, address, customer, date or measurement, and no alt text or caption may
claim one. The technicians shown are the two consented people only: אור שוורץ (owner) and אביעד
(technician, first name only, only in `/about/` captions).

## The never-delete rule

A file under `public/images/` that has been deployed is **never deleted or renamed casually**.
Crawled HTML, Google Images and shared links keep the URL. To replace an image: generate the
replacement, install it at a **new slug**, set `retired: "YYYY-MM-DD"` on the old manifest entry,
keep the old file for at least 60 days, and only then remove it — in one commit that also drops the
manifest entry. Revoked consent is handled the same way (a people-free twin at the same dimensions,
swapped in, old entry retired). A rollback never deletes an image either: redeploy `out.prev/` or
revert the manifest commit (CLAUDE.md §10, §15).
