/**
 * Typed block model for the knowledge hub (`/guides/`), per the `new-article` skill.
 *
 * Why typed blocks rather than MDX: no new dependency, no second build step in a repo whose
 * build is already the release gate, strict TS stays meaningful — and, the real reason, the
 * `FAQPage` markup and the AEO answer block are **derived from the `faq` and `answer` blocks**,
 * so the schema cannot drift from the copy as it is edited.
 *
 * Keep this file dependency-free: article files import only the types, so a plain
 * `node --experimental-strip-types` script can count words without resolving the `@/` alias.
 */

export type Block =
  /** Body paragraph. Plain text; links are separate `link` runs inside `paragraphLinks`. */
  | { kind: "paragraph"; text: string }
  /**
   * Paragraph with inline links. `parts` alternate free text and `{ text, href }` links so the
   * page can render real `<Link>`s with descriptive Hebrew anchors (internal-linking skill).
   */
  | { kind: "paragraphLinks"; parts: (string | { text: string; href: string })[] }
  | { kind: "heading"; level: 2 | 3; text: string }
  | { kind: "list"; ordered?: boolean; items: string[] }
  /** Rendered through `components/CompareTable.tsx` — the citable asset. */
  | { kind: "table"; caption: string; head: string[]; rows: string[][] }
  /** The AEO block: question-form heading, complete 40–60-word answer first. Exactly one per article, first. */
  | { kind: "answer"; q: string; a: string }
  /** Rendered visibly as the closing FAQ and emitted as `FAQPage`. Exactly one per article, last before `cta`. */
  | { kind: "faq"; items: { q: string; a: string }[] }
  /**
   * Legacy: a photograph named by path. Unused since the page-images kit (CLAUDE.md §15) — every
   * content image is a manifest entry now; use `figure`. Never a file named by path outside the manifest.
   */
  | { kind: "image"; src: string; alt: string; width: number; height: number; caption?: string }
  /**
   * Where a page's detail/reuse illustration sits in the body. Only the POSITION lives here: the
   * image, its alt and its caption come from `content/images/manifest.json` (placements at this
   * page's route and `slot`), so the block renders nothing while no approved image is placed
   * there. `lead`/`main` is not a block — `ArticleBody` puts it under the `answer` block itself.
   */
  | { kind: "figure"; slot: "detail" | "mid" | "end" }
  | { kind: "callout"; tone: "note" | "warn"; text: string }
  /**
   * Job pages only: where the job's numbered «שלב אחר שלב» list (`Job.steps` in
   * `lib/jobs/types.ts`) renders. Only the POSITION lives here; `ArticleBody` renders nothing for
   * it without a `steps` prop, and guides never use it.
   */
  | { kind: "steps" }
  /** Closing call to action — phone + WhatsApp buttons with `data-cta="article-*"`. */
  | { kind: "cta"; text: string };

/**
 * An official source a page cites (law text, Home Front Command, gov.il, a municipal page, a
 * maker's manual). Rendered as a "מקורות" list after the FAQ — a page-level slot, not a body
 * block, so it always sits last. Competitor or directory pages are never a source (content-
 * standards §6).
 */
export interface Source {
  label: string;
  href: string;
}

export interface Article {
  /** ASCII slug, hyphen-separated — becomes `/guides/<slug>/`. Hebrew slugs break Next 16's static export (see lib/articles/index.ts). */
  slug: string;
  /** The question, verbatim — it is the `<h1>` and the `Article.headline`. */
  title: string;
  /** 150–160 chars, phone included, no unconfirmed claim (keyword-map §5). */
  description: string;
  /** ISO yyyy-mm-dd — real dates, never build time. */
  datePublished: string;
  dateModified: string;
  /** Only "owner" exists today → `owner` in lib/site.ts. Never a name that is not in lib/site.ts. */
  authorId: "owner";
  /**
   * ISO date the owner read and approved this guide. Only then does it carry the byline and the
   * `author` link (business-facts §J); a new guide ships with its dates and no named author until
   * he has read it. The first four guides were approved 2026-10-25.
   */
  ownerApproved?: string;
  blocks: Block[];
  /** Service slugs this article supports; the service pages link back from these. */
  relatedServices: readonly string[];
  /** Official sources cited in the body, listed after the FAQ. */
  sources?: readonly Source[];
  /**
   * Who decides on this guide's rules, for the line under the sources — only when the default
   * (the local committee, Home Front Command or the general assembly) is wrong for the topic.
   */
  sourcesDecider?: string;
}
