/**
 * SEO helpers for the designed site: a per-page Metadata builder (canonical/OG/Twitter)
 * and typed JSON-LD structured-data builders (LocalBusiness, Service, FAQPage, Breadcrumb).
 */
import type { Metadata } from "next";
import * as kit from "@ishub/site-kit/seo";
import { site, services, faqs, manifest, owner, ownerJobTitle, updatedFor } from "@/lib/site";
import type { Article } from "@/lib/articles/types";
import type { Job } from "@/lib/jobs/types";

/**
 * Absolute, percent-encoded URL. Every route is ASCII today (Hebrew dynamic segments break
 * Next 16's static export — see lib/articles/index.ts), so `encodeURI` is a no-op; it stays so
 * that a non-ASCII path, if one is ever added, yields the same bytes in the canonical, the OG
 * url, every `@id` here and the sitemap `<loc>`.
 */
const absolute = (path: string): string =>
  `${site.url}${encodeURI(path.startsWith("/") ? path : `/${path}`)}`;

// Build-time-generated share image (app/opengraph-image.tsx). Referenced explicitly so every
// page — not just the root — emits a single, deterministic og:image / twitter:image.
const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "בטון פלוס — ניסור בטון וקידוח יהלום",
};

interface PageMetaInput {
  title: string;
  description: string;
  /** Route path with trailing slash, e.g. "/services/". Home is "/". */
  path: string;
  /** Set true on the home page to use the title verbatim (no template suffix). */
  absoluteTitle?: boolean;
}

/** Build a Next.js Metadata object with canonical + Open Graph + Twitter for a page. */
export function pageMetadata({ title, description, path, absoluteTitle }: PageMetaInput): Metadata {
  const url = absolute(path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: site.locale,
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

type JsonLd = Record<string, unknown>;

/**
 * Site-wide WebSite node (homepage only). Hand-assembled deliberately —
 * @ishub/site-kit/seo has no builder for it. `publisher` points at the business
 * node's kit-emitted `@id` (`${url}/#business`); keep the two in sync.
 */
export function webSiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: `${site.url}/`,
    name: site.name,
    inLanguage: "he-IL",
    publisher: { "@id": `${site.url}/#business` },
  };
}

/** Site-wide LocalBusiness schema (rendered in the root layout). */
export function localBusinessJsonLd(): JsonLd {
  return kit.localBusinessJsonLd(manifest, {
    image: "/brand/betonplus-logo.png",
    logo: "/brand/betonplus-mark.png",
  });
}

/**
 * The named owner as a `Person` node, linked to the business.
 *
 * Deliberately **not** `founder`: nobody has said he founded the business, and the old
 * `foundedYear: 2005` came off 2026-10-25 (owner: not true — business-facts §A). `jobTitle` + `worksFor` says exactly what is confirmed and no more.
 */
export function personJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/#owner`,
    name: owner.name,
    jobTitle: ownerJobTitle,
    worksFor: { "@id": `${site.url}/#business` },
    url: absolute("/about/"),
  };
}

/** Service schema for a single service page. */
export function serviceJsonLd(slug: string): JsonLd | null {
  const svc = services.find((s) => s.slug === slug);
  if (!svc) return null;
  return kit.serviceJsonLd(manifest, {
    name: svc.title,
    description: svc.description,
    slug: svc.slug,
  });
}

/**
 * Service schema for a job page (`/services/<pillar>/<job>/`). The kit builds `url` from a
 * slug as `/services/<slug>/`, which is wrong one level down, so the absolute URL is passed
 * explicitly. Same provider and areaServed as every other Service node.
 */
export function jobServiceJsonLd(
  job: Pick<Job, "title" | "metaDescription">,
  path: string,
): JsonLd {
  return {
    // `@id` lets the page node point at this Service as its main entity.
    "@id": `${absolute(path)}#service`,
    ...kit.serviceJsonLd(manifest, {
      name: job.title,
      description: job.metaDescription,
      url: absolute(path),
    }),
  };
}

/** FAQPage schema from a list of Q/A pairs (defaults to the global FAQ list). */
export function faqJsonLd(items: { q: string; a: string }[] = faqs): JsonLd {
  return kit.faqJsonLd(items);
}

/** BreadcrumbList schema. Pass [{name, path}] from home to the current page. */
/**
 * BreadcrumbList for a nested route.
 *
 * Prepends the **בית** root here rather than at the call sites, because `PageHero` renders
 * that first crumb itself. Before this, the two surfaces disagreed on every page: the trail
 * read `בית / מחירון` while the schema emitted a **one-item list** containing only מחירון —
 * no hierarchy for Google to render, and on the service pages a two-item list that
 * understated the depth of the silo whose depth is the whole point.
 *
 * Callers pass only their own crumbs. If `PageHero` ever stops rendering בית, drop it here
 * in the same commit — the rule is that the visible trail and the markup match exactly.
 */
export function breadcrumbJsonLd(crumbs: { name: string; path: string }[]): JsonLd {
  return kit.breadcrumbJsonLd(manifest, [{ name: "בית", path: "/" }, ...crumbs]);
}

/**
 * Page-type nodes for the index and static routes (backlog §4.4). Hand-assembled —
 * the kit has no builders for these. Each is tied to the business node's kit-emitted
 * `@id` (`${url}/#business`) so nothing dangles, and `@id` follows the canonical.
 *
 * `isPartOf` points at the WebSite node, which only the homepage emits; that is a
 * valid cross-page reference and is how schema.org expects the graph to link up.
 */
interface PageNodeOptions {
  /**
   * Attribute the page to the named owner (`Person` `#owner`). Set it only on pages that
   * render a visible byline naming him — the markup and the visible surface must agree
   * (roadmap 5.3, eeat-and-trust §4). The referenced node must be emitted on the same page
   * via `personJsonLd()` so the graph resolves without a cross-page lookup.
   */
  author?: boolean;
  /**
   * The page's own content date, for pages whose date lives with their data (job pages) rather
   * than in `routeUpdated` — one source for the node, the visible date line and the sitemap.
   */
  dateModified?: string;
  /** First publication date, when the page shows one (job pages print "פורסם"). */
  datePublished?: string;
  /** `@id` of the node this page is about (a job page points at its `#service`). */
  mainEntityId?: string;
}

function pageNode(
  type: string,
  path: string,
  name: string,
  description: string,
  opts: PageNodeOptions = {},
): JsonLd {
  const updated = opts.dateModified ?? updatedFor(path);
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${absolute(path)}#page`,
    url: absolute(path),
    name,
    description,
    inLanguage: "he-IL",
    // Real content dates from `routeUpdated`, never build time — a date that moves on
    // every deploy is a freshness signal that means nothing (backlog §6.3).
    ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
    ...(updated ? { dateModified: updated } : {}),
    ...(opts.mainEntityId ? { mainEntity: { "@id": opts.mainEntityId } } : {}),
    ...(opts.author ? { author: { "@id": `${site.url}/#owner` } } : {}),
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#business` },
  };
}

/**
 * Article node for a knowledge-hub page (docs/schema-graph.md §6). `author` is the owner's
 * Person node — the page must emit `personJsonLd()` alongside and render a visible
 * `<Byline>`; `publisher` is the kit-emitted business node. Dates are the article's own
 * fields, never build time. `FAQPage` is emitted separately from the article's `faq` block.
 */
export function articleJsonLd(a: Article, path: string): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${absolute(path)}#article`,
    headline: a.title,
    description: a.description,
    image: absolute("/opengraph-image"),
    datePublished: a.datePublished,
    dateModified: a.dateModified,
    inLanguage: "he-IL",
    // Only once the owner has approved the guide — the byline and the markup must agree (§J).
    ...(a.ownerApproved ? { author: { "@id": `${site.url}/#owner` } } : {}),
    publisher: { "@id": `${site.url}/#business` },
    mainEntityOfPage: { "@id": absolute(path) },
    isPartOf: { "@id": `${site.url}/#website` },
  };
}

/** WebPage — for leaf content routes that are not an index, an about or a contact page. */
export function webPageJsonLd(
  path: string,
  name: string,
  description: string,
  opts?: PageNodeOptions,
): JsonLd {
  return pageNode("WebPage", path, name, description, opts);
}

/** CollectionPage — for index routes that list children (`/services/`, `/service-areas/`). */
export function collectionPageJsonLd(path: string, name: string, description: string): JsonLd {
  return pageNode("CollectionPage", path, name, description);
}

/** AboutPage — `/about/`. */
export function aboutPageJsonLd(path: string, name: string, description: string): JsonLd {
  return pageNode("AboutPage", path, name, description);
}

/** ContactPage — `/contact/`. */
export function contactPageJsonLd(path: string, name: string, description: string): JsonLd {
  return pageNode("ContactPage", path, name, description);
}
