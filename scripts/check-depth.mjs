#!/usr/bin/env node
/**
 * QA check (run after a build): unique-to-page body words on every job page
 * (`/services/<pillar>/<job>/`) against the 600-word floor in content-standards §1.
 *
 * "Unique-to-page" is measured on the export, not on the data: the text inside <main> is split
 * into its text runs, and any run that also appears on another job page or on a pillar page —
 * the CTA card, the shared checklist headings, cards for sibling jobs, breadcrumbs — is dropped.
 * What remains is the copy only this page carries, which is what the doorway test is about.
 *
 * Usage: node scripts/check-depth.mjs [floor]   (default 600). Exits 1 if any page is under.
 */
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const FLOOR = Number(process.argv[2] ?? 600);
const SERVICES = join("out", "services");
if (!existsSync(SERVICES)) {
  console.error("check-depth: out/services/ not found — run `npm run build` first.");
  process.exit(1);
}

const dirs = (p) => readdirSync(p).filter((n) => statSync(join(p, n)).isDirectory());
const pillars = dirs(SERVICES)
  .map((s) => join(SERVICES, s, "index.html"))
  .filter(existsSync);
const jobs = dirs(SERVICES).flatMap((s) =>
  dirs(join(SERVICES, s))
    .map((j) => ({ path: `/services/${s}/${j}/`, file: join(SERVICES, s, j, "index.html") }))
    .filter((x) => existsSync(x.file)),
);

function runs(file) {
  const html = readFileSync(file, "utf8");
  const main = html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? "";
  return (
    main
      .replace(/<script[\s\S]*?<\/script>/g, " ")
      .replace(/<style[\s\S]*?<\/style>/g, " ")
      // An illustration's caption is generic by design (CLAUDE.md §15) and must never pad the floor.
      .replace(/<figure[\s\S]*?<\/figure>/g, " ")
      .split(/<[^>]+>/)
      .map((t) =>
        t
          .replace(/&nbsp;|&#x27;|&quot;|&amp;/g, " ")
          .replace(/\s+/g, " ")
          .trim(),
      )
      .filter(Boolean)
  );
}

const words = (t) => t.split(/\s+/).filter((w) => /[֐-׿A-Za-z0-9]/.test(w)).length;

const perJob = jobs.map((j) => ({ ...j, runs: runs(j.file) }));
const seen = new Map();
for (const set of [
  ...perJob.map((j) => new Set(j.runs)),
  ...pillars.map((p) => new Set(runs(p))),
]) {
  for (const r of set) seen.set(r, (seen.get(r) ?? 0) + 1);
}

let failed = 0;
for (const j of perJob) {
  const unique = j.runs.filter((r) => seen.get(r) === 1);
  const n = unique.reduce((sum, r) => sum + words(r), 0);
  const ok = n >= FLOOR;
  if (!ok) failed++;
  console.log(`${ok ? "✓" : "✖"} ${j.path} — ${n} unique words (floor ${FLOOR})`);
}
if (!perJob.length) console.log("check-depth: no job pages in the export.");
if (failed) {
  console.error(`\ncheck-depth FAILED: ${failed} job page(s) under the floor.`);
  process.exit(1);
}
