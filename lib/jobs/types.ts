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
  /** Exactly one `answer` block first and one `faq` block, like the guides. */
  blocks: Block[];
  /** Job-specific items for the shared "מה לשלוח לנו כדי לקבל הצעה" checklist. */
  quoteChecklist: readonly string[];
  /** Job-specific, qualitative price drivers — never a figure. */
  priceFactors: readonly string[];
  /** Official sources cited in the body. */
  sources?: readonly Source[];
  /** Sibling jobs as "pillar/slug" keys. */
  relatedJobs: readonly string[];
  /** Guide slugs this job links to. */
  relatedGuides: readonly string[];
}
