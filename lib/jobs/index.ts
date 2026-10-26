/**
 * The job-page registry (`/services/<pillar>/<job>/`). One file per job under lib/jobs/, all
 * registered here, so `generateStaticParams`, the sitemap, the pillar "עבודות נפוצות" cards,
 * the `/services/` hub, the footer and the guides' reverse links derive from one list — the
 * same discipline as `services` and `articles`.
 *
 * The registry validates itself when it loads, i.e. at build time: an unknown pillar, a
 * non-ASCII slug, a related job or guide that does not exist, a misplaced answer/faq block or
 * an internal link to a route that is not built all throw, so `npm run build` fails instead of
 * shipping a broken page or a dead link. Content files therefore use plain string hrefs (they
 * cannot import helpers from this file without a load-order cycle) and are checked here.
 */
import type { Job } from "./types";
import type { Block } from "../articles/types";
import { services, staticRoutes, whatsappHrefFor } from "@/lib/site";
import { articles, articlePath } from "@/lib/articles";
import { doorOpening } from "./door-opening";
import { windowOpening } from "./window-opening";
import { airConditioner } from "./air-conditioner";
import { wallRemoval } from "./wall-removal";
import { mamad } from "./mamad";
import { dryerVent } from "./dryer-vent";
import { rangeHood } from "./range-hood";

export type { Job } from "./types";

export const jobs: Job[] = [
  doorOpening,
  windowOpening,
  airConditioner,
  wallRemoval,
  mamad,
  dryerVent,
  rangeHood,
];

export function jobKey(j: Job): string {
  return `${j.pillar}/${j.slug}`;
}

export function jobPath(j: Job): string {
  return `/services/${j.pillar}/${j.slug}/`;
}

export function getJob(pillar: string, slug: string): Job | null {
  return jobs.find((j) => j.pillar === pillar && j.slug === slug) ?? null;
}

/** The jobs under one pillar, for its "עבודות נפוצות" cards. */
export function jobsForService(pillar: string): Job[] {
  return jobs.filter((j) => j.pillar === pillar);
}

/** Jobs that link to a guide — the guide shows them back ("עבודות קשורות"). */
export function jobsForGuide(guideSlug: string): Job[] {
  return jobs.filter((j) => j.relatedGuides.includes(guideSlug));
}

/** Resolve "pillar/slug" keys, in order. Unknown keys cannot occur — validated below. */
export function relatedJobsOf(j: Job): Job[] {
  return j.relatedJobs
    .map((k) => jobs.find((x) => jobKey(x) === k))
    .filter((x): x is Job => Boolean(x));
}

/** The job's own FAQ items — the only source for its `FAQPage` markup. */
export function jobFaq(j: Job): { q: string; a: string }[] {
  return j.blocks.flatMap((b) => (b.kind === "faq" ? b.items : []));
}

/** The job's prefilled WhatsApp link — the lead arrives saying which page it came from. */
export function jobWhatsappHref(j: Job): string {
  return whatsappHrefFor(j.whatsappText);
}

/* ------------------------------------------------------------------------------------
 * Build-time validation.
 * ---------------------------------------------------------------------------------- */

const ASCII_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function builtRoutes(): Set<string> {
  return new Set([
    ...staticRoutes,
    ...services.map((s) => `/services/${s.slug}/`),
    ...articles.map(articlePath),
    ...jobs.map(jobPath),
  ]);
}

function internalHrefs(blocks: Block[]): string[] {
  return blocks.flatMap((b) =>
    b.kind === "paragraphLinks"
      ? b.parts.flatMap((p) => (typeof p === "string" || !p.href.startsWith("/") ? [] : [p.href]))
      : [],
  );
}

function validate(): void {
  const routes = builtRoutes();
  const keys = new Set<string>();
  for (const j of jobs) {
    const where = `lib/jobs: ${jobKey(j)}`;
    if (!services.some((s) => s.slug === j.pillar)) throw new Error(`${where} — unknown pillar`);
    if (!ASCII_SLUG.test(j.slug)) throw new Error(`${where} — slug must be ASCII kebab-case`);
    if (keys.has(jobKey(j))) throw new Error(`${where} — duplicate job`);
    keys.add(jobKey(j));
    if (j.blocks[0]?.kind !== "answer")
      throw new Error(`${where} — the first block must be the answer`);
    if (j.blocks.filter((b) => b.kind === "answer").length !== 1)
      throw new Error(`${where} — exactly one answer block`);
    if (j.blocks.filter((b) => b.kind === "faq").length !== 1)
      throw new Error(`${where} — exactly one faq block`);
    for (const g of j.relatedGuides)
      if (!articles.some((a) => a.slug === g)) throw new Error(`${where} — unknown guide "${g}"`);
    for (const href of internalHrefs(j.blocks))
      if (!routes.has(href))
        throw new Error(`${where} — link to a page that is not built: ${href}`);
  }
  for (const j of jobs)
    for (const k of j.relatedJobs)
      if (!keys.has(k)) throw new Error(`lib/jobs: ${jobKey(j)} — unknown related job "${k}"`);
}

validate();
