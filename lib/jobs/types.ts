/**
 * The job-page layer (`/services/<pillar>/<job>/`) — one page per real job people search for
 * ("קידוח בטון למזגן", "פתיחת דלת בקיר בטון"), under the pillar service it belongs to.
 *
 * The body reuses the guides' typed blocks, so the answer block and the `FAQPage` markup are
 * derived from the copy and cannot drift. Rules (content-standards §1–§3 and §6): ≥600
 * unique-to-page words, the swap test against sibling jobs, an answer block first whose first
 * sentence states the scope, no price figures, and every legal statement with its conditions,
 * who decides, and an official source.
 *
 * Kept dependency-free like `lib/articles/types.ts`, so a plain node script can read it.
 */
import type { Block, Source } from "../articles/types";

/**
 * The job's numbered «שלב אחר שלב» list (geo-framework-plan §6 B2): an H2 and an ordered list,
 * rendered where the job's `{ kind: "steps" }` block sits — after the method section. Every step
 * restates the page's own copy; no duration, no figure.
 */
export interface JobSteps {
  /** The H2 — job-specific wording, never another URL's owned query. */
  title: string;
  items: readonly string[];
}

export interface Job {
  /** Parent service slug — must exist in `services` (the registry throws otherwise). */
  pillar: string;
  /** ASCII slug → `/services/<pillar>/<slug>/` (Hebrew params break Next 16's static export). */
  slug: string;
  /** The `<h1>`, the breadcrumb label and the card title — the searched phrase. */
  title: string;
  /** Bare `<title>` subject; the layout template appends "| בטון פלוס". Keep the rendered title ≤ ~60 chars. */
  metaTitle: string;
  /** 150–160 chars, phone included, no 🔶 claim, no price. */
  metaDescription: string;
  /** One sentence under the H1. */
  lead: string;
  /**
   * The entity sentence (geo-framework-plan §6 B1): the brand, the job and the area in one line,
   * shown under the byline next to «חלק מהשירות». Built unlike the pillar's hero lead and unlike
   * its sibling jobs' lines.
   */
  entityLine?: string;
  /** One line for the pillar's "עבודות נפוצות" card and the hub lists. */
  cardTeaser: string;
  /** WhatsApp prefill, so the lead says which page it came from. */
  whatsappText: string;
  /** ISO yyyy-mm-dd — real content dates, never build time. */
  datePublished: string;
  dateModified: string;
  /**
   * ISO date the owner read and approved this page. Only then does the page carry the byline
   * "מאת אור שוורץ" and the `author` link (business-facts §A, byline sign-off log). Until then
   * it ships with its dates and no named author.
   */
  ownerApproved?: string;
  /**
   * Exactly one `answer` block first and one `faq` block, like the guides — plus exactly one
   * `steps` block when `steps` is set, and none when it is not (the registry throws otherwise).
   */
  blocks: Block[];
  /** The numbered steps, placed by the `{ kind: "steps" }` block in `blocks`. */
  steps?: JobSteps;
  /** Job-specific items for the shared "מה לשלוח לנו כדי לקבל הצעה" checklist. */
  quoteChecklist: readonly string[];
  /** Job-specific, qualitative price drivers — never a figure. */
  priceFactors: readonly string[];
  /** Official sources cited in the body. */
  sources?: readonly Source[];
  /**
   * Related jobs as "pillar/slug" keys. Same-pillar keys only set the order of the «עוד עבודות
   * באותו שירות» grid (every sibling shows, from the registry); cross-pillar keys are the
   * «עבודות קשורות» cards (geo-framework-plan §8.2).
   */
  relatedJobs: readonly string[];
  /** Guide slugs this job links to. */
  relatedGuides: readonly string[];
}
