/**
 * The job-page registry (`/services/<pillar>/<job>/`). One file per job under lib/jobs/, all
 * registered here, so `generateStaticParams`, the sitemap, the pillar "עבודות נפוצות" cards,
 * the `/services/` hub, the footer and the guides' reverse links derive from one list — the
 * same discipline as `services` and `articles`.
 *
 * The registry validates itself when it loads, i.e. at build time: an unknown pillar, a
 * non-ASCII slug, a related job or guide that does not exist, a misplaced answer/faq/steps block,
 * too few sideways job links (§8.2 of the geo-framework plan) or an internal link to a route that
 * is not built all throw, so `npm run build` fails instead of shipping a broken page or a dead link. Content files therefore use plain string hrefs (they
 * cannot import helpers from this file without a load-order cycle) and are checked here.
 *
 * The same check covers the links inside the guides' sentences (`paragraphLinks`) and inside the
 * linkable copy of lib/site.ts (`RichText`, geo-framework-plan §8.6, §9.1): an internal href must be
 * a built route, and any other href in lib/site.ts copy must be an official https source — never a
 * `tel:`, `mailto:` or WhatsApp link, which belongs in a CTA with its own `data-cta`.
 */
import type { Job } from "./types";
import type { Block } from "../articles/types";
import {
  aboutSections,
  faqTableNotes,
  guidesPricingNote,
  homeGuides,
  homeSelector,
  homeServices,
  serviceDepth,
  services,
  servicesPricingNote,
  staticRoutes,
  whatsappHrefFor,
  type RichText,
} from "@/lib/site";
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

/**
 * The most cards the «עוד עבודות באותו שירות» grid shows; «עבודות נפוצות» on the pillar lists
 * the rest.
 */
export const SIBLING_GRID_MAX = 4;

/** The two card-grid headings at the end of a job page (geo-framework-plan §8.2). */
export const jobGridTitles = {
  siblings: "עוד עבודות באותו שירות",
  crossPillar: "עבודות קשורות",
} as const;

/**
 * Every other job under the same pillar, from the registry (geo-framework-plan §8.2) — so no
 * sibling is ever missed and a new job appears on every sibling page with no edit. Siblings named
 * in `relatedJobs` come first, in that order, then the rest in registry order; at most
 * `SIBLING_GRID_MAX`.
 */
export function siblingJobsOf(j: Job): Job[] {
  const self = jobKey(j);
  const named = relatedJobsOf(j).filter((x) => x.pillar === j.pillar && jobKey(x) !== self);
  const rest = jobsForService(j.pillar).filter((x) => jobKey(x) !== self && !named.includes(x));
  return [...named, ...rest].slice(0, SIBLING_GRID_MAX);
}

/** The cross-pillar jobs in `relatedJobs`, in order — the «עבודות קשורות» cards. */
export function crossPillarJobsOf(j: Job): Job[] {
  return relatedJobsOf(j).filter((x) => x.pillar !== j.pillar);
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

/** Every href inside one run of linkable copy (`RichText` in lib/site.ts). */
function richTextHrefs(v: RichText | undefined): string[] {
  if (v === undefined || typeof v === "string") return [];
  return v.flatMap((p) => (typeof p === "string" ? [] : [p.href]));
}

/**
 * The links in lib/site.ts copy (geo-framework-plan §8.6, §9.1), each with where it sits: the
 * pillar depth fields, the homepage blocks and the notes on `/services/`, `/guides/`, `/about/` and
 * `/faq/`. lib/site.ts cannot check them itself — it would have to import the registries.
 */
function siteCopyLinks(): { where: string; href: string }[] {
  const out: { where: string; href: string }[] = [];
  const add = (where: string, hrefs: string[]) => {
    for (const href of hrefs) out.push({ where: `lib/site.ts ${where}`, href });
  };
  for (const [slug, d] of Object.entries(serviceDepth))
    add(`serviceDepth["${slug}"]`, [
      ...(d.glance ?? []).flatMap((r) => richTextHrefs(r.a)),
      ...d.intro.flatMap(richTextHrefs),
      ...richTextHrefs(d.jobsNote),
      ...(d.priceDrivers ?? []).flatMap((p) => richTextHrefs(p.text)),
      ...richTextHrefs(d.priceNote),
      ...richTextHrefs(d.siteImpactNote),
      ...(d.buyerChecks?.items ?? []).flatMap((c) => richTextHrefs(c.why)),
      ...d.links.map((l) => l.href),
    ]);
  add("servicesPricingNote", richTextHrefs(servicesPricingNote));
  add("guidesPricingNote", richTextHrefs(guidesPricingNote));
  add(
    "aboutSections",
    aboutSections.flatMap((s) => s.paras.flatMap(richTextHrefs)),
  );
  add("faqTableNotes", [...faqTableNotes.sawing, ...faqTableNotes.method].flatMap(richTextHrefs));
  add("homeSelector", [
    ...homeSelector.rows.map((r) => r.href),
    ...richTextHrefs(homeSelector.other),
  ]);
  add("homeServices", [...homeServices.intro.flatMap(richTextHrefs), homeServices.hubLink.href]);
  add("homeGuides", [homeGuides.hubLink.href]);
  return out;
}

/** A WhatsApp chat link — a conversion with its own `data-cta`, never a source inside the copy. */
const WHATSAPP_CHAT = /^https:\/\/(?:wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)\//;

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
    const stepsBlocks = j.blocks.filter((b) => b.kind === "steps").length;
    if (j.steps) {
      if (stepsBlocks !== 1)
        throw new Error(`${where} — \`steps\` is set: place exactly one { kind: "steps" } block`);
      if (
        !j.steps.title.trim() ||
        j.steps.items.length === 0 ||
        j.steps.items.some((s) => !s.trim())
      )
        throw new Error(`${where} — \`steps\` needs a title and non-empty items`);
    } else if (stepsBlocks > 0)
      throw new Error(`${where} — a { kind: "steps" } block without \`steps\``);
    if (j.entityLine !== undefined && !j.entityLine.trim())
      throw new Error(`${where} — \`entityLine\` is empty`);
    for (const g of j.relatedGuides)
      if (!articles.some((a) => a.slug === g)) throw new Error(`${where} — unknown guide "${g}"`);
    for (const href of internalHrefs(j.blocks))
      if (!routes.has(href))
        throw new Error(`${where} — link to a page that is not built: ${href}`);
  }
  for (const j of jobs)
    for (const k of j.relatedJobs) {
      if (!keys.has(k)) throw new Error(`lib/jobs: ${jobKey(j)} — unknown related job "${k}"`);
      if (k === jobKey(j)) throw new Error(`lib/jobs: ${jobKey(j)} — lists itself in relatedJobs`);
    }
  // Sideways links (geo-framework-plan §8.2): the sibling grid plus the cross-pillar cards. A job
  // whose pillar offers 2 or more siblings needs at least 2; any other job at least 1.
  for (const j of jobs) {
    const eligible = jobsForService(j.pillar).length - 1;
    const sideways = siblingJobsOf(j).length + crossPillarJobsOf(j).length;
    const need = eligible >= 2 ? 2 : 1;
    if (sideways < need)
      throw new Error(
        `lib/jobs: ${jobKey(j)} — ${sideways} sideways job link(s), needs ${need} (${eligible} sibling(s) under its pillar; add a cross-pillar job to relatedJobs)`,
      );
  }
  // Links inside the guides' sentences: every internal one must be built, as on job pages.
  for (const a of articles)
    for (const href of internalHrefs(a.blocks))
      if (!routes.has(href))
        throw new Error(`lib/articles: ${a.slug} — link to a page that is not built: ${href}`);
  // Links inside lib/site.ts copy (geo-framework-plan §9.1). `components/LinkedText.tsx` opens any
  // external href in a new tab with no `data-cta`, so only an official https source may sit there.
  for (const { where, href } of siteCopyLinks()) {
    if (href.startsWith("/")) {
      if (!routes.has(href))
        throw new Error(`${where} — link to a page that is not built: ${href}`);
    } else if (!href.startsWith("https://") || WHATSAPP_CHAT.test(href))
      throw new Error(
        `${where} — "${href}" is neither a built route nor an official https source (a tel:, mailto: or WhatsApp link belongs in a CTA with its own data-cta)`,
      );
  }
  for (const slug of homeGuides.slugs)
    if (!articles.some((a) => a.slug === slug))
      throw new Error(`lib/site.ts homeGuides — unknown guide "${slug}"`);
}

validate();
