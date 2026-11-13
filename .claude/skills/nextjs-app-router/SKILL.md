---
name: nextjs-app-router
description: Next.js 16 App Router specifics for this static-export project — read the bundled docs first, then Promise params, force-static and dynamicParams, generateStaticParams/generateMetadata, output:"export" and what it forbids, trailingSlash, MetadataRoute sitemap/robots, the ImageResponse OG route, and unoptimized images. Use before touching routing, metadata, or image APIs. Triggers: "add a route", "generateMetadata", "params", "static export", "sitemap.ts", "dynamic route".
---

# Next.js 16 App Router (this project)

> ⚠️ **Dynamic segments must be ASCII in this version.** `next build` with `output: "export"` on
> 16.2.9 base64-encodes each dynamic param value with `btoa` (Latin-1 only) for the segment cache, so a
> Hebrew value from `generateStaticParams` aborts the export with `InvalidCharacterError: Invalid
character` (hit 2026-09-06 on the guides hub). Use ASCII slugs (`sawing-vs-demolition`, `tel-aviv`)
> and keep the Hebrew in the `<h1>`, breadcrumbs and copy.

⚠️ **This is NOT the Next.js in your training data.** Next 16 has breaking changes. **Before writing any
routing/metadata/image code, read the relevant guide in `node_modules/next/dist/docs/`** and heed
deprecation notices (see [AGENTS.md](AGENTS.md)).

## Rendering model: static export (SSG)

[next.config.ts](next.config.ts):

```ts
output: "export",                              // emits static out/
trailingSlash: true,                           // every URL ends in /
images: { unoptimized: true, remotePatterns: [...] },
transpilePackages: ["@ishub/site-kit"],        // the kit ships raw .ts
```

No server at runtime. `output: "export"` **forbids** `headers()`, `redirects()`, `rewrites()`,
middleware, route handlers that need a server, server actions, dynamic SSR and ISR. If a task seems to
need one of those, the answer is at the Cloudflare edge (`public/_headers`, `public/_redirects`) — see
`/web-security-headers`.

## Route shape

Every route in this repo sets:

```ts
export const dynamic = "force-static";
```

Dynamic routes add `dynamicParams = false` so anything not pre-generated 404s.

There are **three dynamic routes**: [app/services/[slug]/page.tsx](app/services/[slug]/page.tsx) (5
pillars), `app/guides/[slug]/page.tsx` (7 guides) and the nested job route
`app/services/[slug]/[job]/page.tsx` (since 2026-10-24; 7 job pages). Everything else is a static directory under
`app/`. Copy the pillar file's shape when adding another:

```tsx
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params; // ⚠️ params is a Promise in Next 16
  const svc = getService(slug);
  if (!svc) return {};
  return pageMetadata({ ... });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const svc = getService(slug);
  if (!svc) notFound();
  ...
}
```

**The nested job route** generates both segments bottom-up (`app/services/[slug]/` has no layout),
so its params carry both, and it must never return an empty list — Next's static export **fails on
a dynamic route with zero paths**, which is why the route shipped in the same commit as its first job:

```tsx
export function generateStaticParams(): { slug: string; job: string }[] {
  return jobs.map((j) => ({ slug: j.pillar, job: j.slug }));
}
// params: Promise<{ slug: string; job: string }> — getJob(slug, job) ?? notFound()
```

## Gotchas that bite

- **`params` is a `Promise`.** `await params` in _both_ `generateMetadata` and the component.
  Destructuring it directly is the most likely regression when copying older App Router code.
- **Route data is build-time.** It comes from [lib/site.ts](lib/site.ts), `lib/articles/` and
  `lib/jobs/` — never `fetch` at request time. The old snapshot reader is gone
  (`/legacy-wordpress-layer`).
- **Metadata goes through `pageMetadata()`** in [lib/seo.ts](lib/seo.ts), never hand-assembled. The root
  [app/layout.tsx](app/layout.tsx) owns `metadataBase`, the `title.template`, the GTM snippet, the fonts
  and the `<html lang="he-IL" dir="rtl">` shell. Details in `/seo-metadata`.
- **`app/sitemap.ts` / `app/robots.ts`** use the `MetadataRoute` APIs, not hand-written XML. Both set
  `dynamic = "force-static"`. `sitemap.ts` is **derived** — `staticRoutes` + `services` from
  `lib/site.ts`, `articles`, `jobs`; `lastModified` from `routeUpdated` or the article's / job's own
  `dateModified` — and keeps no list of its own. A new static
  route is registered by adding it to `staticRoutes` (and dating it in `routeUpdated`), or it
  silently misses the sitemap.
- **`app/opengraph-image.tsx`** generates the 1200×630 share card at build time via `ImageResponse`.
  It is a real emitted route (`/opengraph-image`) — `lib/seo.ts` points every page's OG/Twitter at it.
- **Images are unoptimized.** `next/image` emits a bare `<img>` with no `srcset`, so a `sizes` prop is
  inert and misleading. Content images go through `components/Figure.tsx` (the kit's `SiteImage`) and
  `lib/images.ts`, never a hand-written `<img>` — CLAUDE.md §15 and `/page-imagery`;
  `/performance-web-vitals` has the budgets.
- **Adding a static route** means creating `app/<name>/page.tsx` _and_ registering the path in
  `staticRoutes` in `lib/site.ts`. The build won't warn you. (`/thank-you/` is deliberately absent
  from that list — it is noindex.)

## Where the routes are

29 sitemap routes: `/`, `/services/` + 5 service pages + 7 job pages under them, `/pricing/`,
`/service-areas/`, `/about/`, `/faq/`, `/contact/`, `/privacy/`, `/accessibility/`, `/guides/` + 7
guides. Plus `/thank-you/` (noindex, not in the sitemap), `/404/` + `/_not-found/` (from
`app/not-found.tsx`, Hebrew), `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, and the icon files
`/favicon.ico`, `/icon.png`, `/apple-icon.png` (the owner's mark, 2026-10-29 — the file conventions in
`app/`, which emit the `<link rel="icon">` / `apple-touch-icon` tags with a content-hash query).
`/reviews/` was removed 2026-08-17 and 301s via `public/_redirects`, as do six old WordPress URLs
(2026-10-24).

All emitted slugs are **ASCII** and must stay so (the warning at the top). `/locations/[city]/` will
need ASCII slugs too — `serviceAreas[].slug` in `lib/site.ts` is still Hebrew (`תל-אביב`) and must
change before that route exists. See `/new-city`.

## Checklist before committing routing/metadata changes

- [ ] Read the matching doc under `node_modules/next/dist/docs/`.
- [ ] `await params` everywhere it's used.
- [ ] `dynamic = "force-static"` set; `dynamicParams = false` on dynamic routes.
- [ ] `generateStaticParams` still returns every route; `npm run build` generates all pages.
- [ ] Metadata via `pageMetadata()`; canonical has both slashes.
- [ ] New route registered in `staticRoutes` (`lib/site.ts`), dated in `routeUpdated`, and present in
      `out/sitemap.xml`.
- [ ] Output stays static-export-compatible (no server-only features).
- [ ] Gate through `/qa-build-gate`.
