import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import Figure from "@/components/Figure";
import JsonLd from "@/components/JsonLd";
import { Section } from "@/components/ui";
import { articles, articlePath } from "@/lib/articles";
import { imagesFor, type PlacedImage } from "@/lib/images";
import { jobs, jobPath } from "@/lib/jobs";
import { imagesNote, services, site } from "@/lib/site";
import { pageMetadata, breadcrumbJsonLd, collectionPageJsonLd } from "@/lib/seo";

export const dynamic = "force-static";

// Bare subject — the layout template appends "| בטון פלוס". The description is the owner-approved
// text from content/images/notice.json plus the phone, like every other route (keyword-map §5).
export const metadata: Metadata = pageMetadata({
  title: "גלריה — הדמיות של ניסור וקידוח בטון",
  description: `${imagesNote.galleryDescription} חייגו ${site.phoneDisplay}.`,
  path: "/gallery/",
});

/** The page each image illustrates, titled — so a tile can link to the place it belongs. */
const titles = new Map<string, string>([
  ...services.map((s) => [`/services/${s.slug}/`, s.title] as const),
  ...jobs.map((j) => [jobPath(j), j.title] as const),
  ...articles.map((a) => [articlePath(a), a.title] as const),
]);

/**
 * Where a tile links. A reused image goes back to the page it was made for (its first placement);
 * an image made for the gallery goes to the service it shows. No service and no page: no link.
 */
function linkFor(image: PlacedImage): { href: string; label: string } | null {
  const href =
    image.route !== "/gallery/"
      ? image.route
      : image.service
        ? `/services/${image.service}/`
        : null;
  const label = href ? titles.get(href) : undefined;
  return href && label ? { href, label } : null;
}

/**
 * /gallery/ — the home of the site-wide image disclosure (CLAUDE.md §15). Every picture on the
 * site is an illustration of how concrete cutting and drilling is done, made with an AI tool and
 * checked by a person; the note says so in plain Hebrew and each tile links to the page it
 * illustrates. A CollectionPage with no ImageObject on purpose: renderings are never evidence, so
 * nothing here reaches the structured data (the images gate fails the build if it ever does).
 */
export default function GalleryPage() {
  const tiles = imagesFor("/gallery/", "generated");

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "גלריה", path: "/gallery/" }]),
          collectionPageJsonLd(
            "/gallery/",
            "גלריה — הדמיות של ניסור וקידוח בטון",
            imagesNote.galleryDescription,
          ),
        ]}
      />
      <PageHero
        title="גלריה — הדמיות של ניסור וקידוח בטון"
        lead={imagesNote.galleryIntro}
        crumbs={[{ name: "גלריה", href: "/gallery/" }]}
      />

      <Section>
        <div className="mx-auto max-w-3xl">
          {/* The disclosure — verbatim from content/images/notice.json (the gate compares it). */}
          <p
            data-images-notice="gallery"
            className="rounded-xl border border-line bg-mist p-5 leading-relaxed text-ink/90"
          >
            {imagesNote.gallery}
          </p>
        </div>

        {tiles.length > 0 && (
          <>
            <h2 className="mx-auto mt-12 max-w-3xl text-2xl">{imagesNote.generatedTitle}</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {tiles.map((image, i) => {
                const link = linkFor(image);
                return (
                  <li key={image.id}>
                    <Figure
                      image={image}
                      priority={i === 0}
                      captionExtra={
                        link ? (
                          <Link
                            href={link.href}
                            className="font-semibold text-steel underline hover:text-brand"
                          >
                            {link.label}
                          </Link>
                        ) : undefined
                      }
                    />
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </Section>

      <CtaBanner />
    </>
  );
}
