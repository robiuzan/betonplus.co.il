#!/usr/bin/env node
/**
 * Postbuild gate: no internal link in the export may point at a page that was not built.
 *
 * Why: the job pages, guides, pillars, home and footer link to each other across a growing
 * mesh, and pages land in different batches. A link to a page that does not exist yet ships
 * as a 404 to users and crawlers. lib/jobs validates job copy at build time; this catches every
 * other surface by reading the actual export.
 *
 * Checks every `href="/…"` in out/**\/*.html. Static assets (/_next/, /assets/, /brand/, files
 * with an extension) and the extensionless OG image are skipped. A link resolves when
 * out/<path>/index.html or out/<path> exists.
 */
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
if (!existsSync(OUT)) {
  console.error("check-links: out/ not found — run `next build` first.");
  process.exit(1);
}

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return htmlFiles(p);
    return name.endsWith(".html") ? [p] : [];
  });
}

const SKIP_PREFIX = ["/_next/", "/assets/", "/brand/", "/cdn-cgi/"];
const SKIP_EXACT = new Set(["/opengraph-image"]);

function resolves(path) {
  const clean = decodeURI(path);
  if (clean === "/") return existsSync(join(OUT, "index.html"));
  const rel = clean.replace(/^\//, "");
  return existsSync(join(OUT, rel, "index.html")) || existsSync(join(OUT, rel));
}

const broken = new Map();
let checked = 0;
for (const file of htmlFiles(OUT)) {
  const html = readFileSync(file, "utf8");
  for (const m of html.matchAll(/href="(\/[^"]*)"/g)) {
    const href = m[1].split("#")[0].split("?")[0];
    if (!href || SKIP_EXACT.has(href) || SKIP_PREFIX.some((p) => href.startsWith(p))) continue;
    if (/\.[a-z0-9]+$/i.test(href)) continue;
    checked++;
    if (!resolves(href)) {
      const where = broken.get(href) ?? new Set();
      where.add(file.replace(/\\/g, "/"));
      broken.set(href, where);
    }
  }
}

if (broken.size) {
  for (const [href, where] of broken) {
    console.error(
      `✖ ${href} — linked from ${[...where].slice(0, 5).join(", ")}${where.size > 5 ? " …" : ""}`,
    );
  }
  console.error(
    `\ncheck-links FAILED: ${broken.size} internal link target(s) are not in the export.`,
  );
  process.exit(1);
}
console.log(`check-links: ${checked} internal links checked, every target exists.`);
