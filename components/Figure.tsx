import type { ReactNode } from "react";
import { SiteImage } from "@ishub/site-kit/components";
import { manifest } from "@/lib/site";
import { imagesDraftMode, type PlacedImage } from "@/lib/images";

/**
 * The one way a content image renders on this site: a `PlacedImage` from lib/images.ts, through
 * the kit's `SiteImage` (plain <img> with intrinsic width/height — `images.unoptimized` is true, so
 * next/image would emit no srcset and only add client JS). Dimensions reserve the box; CLS stays 0.
 *
 * `priority` is the page's single LCP candidate — the FIRST content image in DOM order, exactly one
 * per page (scripts/images/check-images-out.mjs fails a page with two, or with a lazy first image).
 * The wrapper carries `id="img-<id>"` so the review board can deep-link a candidate on the real
 * page, and `data-image-id` / `data-image-status` so the gate can match figures to the manifest.
 *
 * In draft mode (`IMAGES_DRAFT=1`) a candidate shows a small badge; a production build never
 * renders a candidate at all, so the badge cannot reach a visitor.
 *
 * Server component. No client JS, no brand hex — the `@theme` tokens from app/globals.css.
 */
export default function Figure({
  image,
  priority = false,
  caption = true,
  captionExtra,
  className = "",
}: {
  image: PlacedImage;
  priority?: boolean;
  /** `false` hides the figcaption (strip tiles, thumbnails); the alt still ships. */
  caption?: boolean;
  /** Extra figcaption content after the caption — the gallery's link to the page it illustrates. */
  captionExtra?: ReactNode;
  className?: string;
}) {
  const draft = imagesDraftMode && image.status === "candidate";
  const showCaption = caption && (image.caption !== null || captionExtra !== undefined);

  return (
    <figure
      id={`img-${image.id}`}
      data-image-id={image.id}
      data-image-status={image.status}
      className={`relative ${className}`}
    >
      <SiteImage
        images={manifest.images}
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        priority={priority}
        className="w-full rounded-xl border border-line bg-mist"
      />
      {draft && (
        <span className="absolute end-2 top-2 rounded-md border border-cta/40 bg-cta/10 px-2 py-0.5 text-xs font-semibold text-brand">
          טיוטה — ממתין לאישור
        </span>
      )}
      {showCaption && (
        <figcaption className="mt-2 text-sm leading-relaxed text-muted">
          {image.caption}
          {image.caption !== null && captionExtra !== undefined && " · "}
          {captionExtra}
        </figcaption>
      )}
    </figure>
  );
}
