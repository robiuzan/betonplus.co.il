import Link from "next/link";
import CompareTable from "@/components/CompareTable";
import Icon from "@/components/Icon";
import Figure from "@/components/Figure";
import { Button } from "@/components/ui";
import { imageFor, type SlotId } from "@/lib/images";
import { site, telHref, whatsappHref as defaultWhatsappHref } from "@/lib/site";
import type { Block } from "@/lib/articles/types";
import type { JobSteps } from "@/lib/jobs/types";

/**
 * Renders an article's typed blocks (`lib/articles/types.ts`). Server component — the whole
 * article is static HTML at first paint, which is the AEO rendering rule in
 * content-standards §5 (no tabs, no client fetch).
 *
 * `faq` blocks are deliberately skipped here: the page renders them through `<Faq>` after
 * the body so the visible FAQ and the `FAQPage` markup come from the same block.
 *
 * Job pages reuse it with their own `ctaPrefix` (`job-call` / `job-whatsapp`, distinct from the
 * sidebar card) and a prefilled `whatsappHref`; guides keep the `article-*` ids.
 *
 * Images (CLAUDE.md §15): with `route`, the page's lead rendering (`leadSlot` — `main` on job
 * pages, `lead` on guides) sits right under the `answer` block, and `figure` blocks render the
 * manifest's image for their slot. Both render nothing while no approved image is placed there.
 * The page's single `priority` (LCP) image is the lead, or — when the lead was rejected — the
 * first `figure` block that renders, so a page never ends up with two eager images or none.
 *
 * Job pages pass their `steps` (`Job.steps`); the `steps` block marks where that H2 and numbered
 * list sit. Without the prop the block renders nothing, so guides are unaffected.
 */
export default function ArticleBody({
  blocks,
  ctaPrefix = "article",
  whatsappHref = defaultWhatsappHref,
  route,
  leadSlot,
  steps,
}: {
  blocks: Block[];
  ctaPrefix?: string;
  whatsappHref?: string;
  route?: string;
  leadSlot?: SlotId;
  steps?: JobSteps;
}) {
  const lead = route && leadSlot ? imageFor(route, leadSlot) : undefined;
  const firstFigure =
    route && !lead
      ? blocks.findIndex((b) => b.kind === "figure" && imageFor(route, b.slot) !== undefined)
      : -1;

  return (
    <div className="max-w-3xl">
      {blocks.map((b, i) => {
        const key = `${b.kind}-${i}`;
        switch (b.kind) {
          case "answer":
            return (
              <div key={key}>
                {/* Answer block — question-form h2, the complete answer first (AEO). */}
                <h2 className="text-2xl">{b.q}</h2>
                <p className="mt-4 text-lg leading-relaxed text-ink/90">{b.a}</p>
                {lead && <Figure image={lead} priority className="mt-6" />}
              </div>
            );
          case "heading":
            return b.level === 2 ? (
              <h2 key={key} className="mt-10 text-2xl">
                {b.text}
              </h2>
            ) : (
              <h3 key={key} className="mt-8 text-xl">
                {b.text}
              </h3>
            );
          case "paragraph":
            return (
              <p key={key} className="mt-4 leading-relaxed text-muted">
                {b.text}
              </p>
            );
          case "paragraphLinks":
            return (
              <p key={key} className="mt-4 leading-relaxed text-muted">
                {b.parts.map((p, j) =>
                  typeof p === "string" ? (
                    p
                  ) : !p.href.startsWith("/") ? (
                    // An official source cited inline (law text, oref.org.il) — leaves the site.
                    <a
                      key={`${key}-${j}`}
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-steel underline hover:text-brand"
                    >
                      {p.text}
                    </a>
                  ) : (
                    <Link
                      key={`${key}-${j}`}
                      href={p.href}
                      className="font-semibold text-steel underline hover:text-brand"
                    >
                      {p.text}
                    </Link>
                  ),
                )}
              </p>
            );
          case "list": {
            const cls = "mt-4 space-y-2 ps-6 leading-relaxed text-muted";
            return b.ordered ? (
              <ol key={key} className={`${cls} list-decimal`}>
                {b.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ol>
            ) : (
              <ul key={key} className={`${cls} list-disc`}>
                {b.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            );
          }
          case "steps":
            // A job page's «שלב אחר שלב» list — the same H2 and ordered-list styles as above.
            return steps ? (
              <div key={key}>
                <h2 className="mt-10 text-2xl">{steps.title}</h2>
                <ol className="mt-4 list-decimal space-y-2 ps-6 leading-relaxed text-muted">
                  {steps.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ol>
              </div>
            ) : null;
          case "table":
            return <CompareTable key={key} caption={b.caption} head={b.head} rows={b.rows} />;
          case "callout":
            return (
              <div
                key={key}
                className={
                  b.tone === "warn"
                    ? "mt-8 rounded-xl border border-cta/40 bg-cta/10 p-5 leading-relaxed text-ink/90"
                    : "mt-8 rounded-xl border border-line bg-mist p-5 leading-relaxed text-ink/90"
                }
              >
                {b.text}
              </div>
            );
          case "figure": {
            const img = route ? imageFor(route, b.slot) : undefined;
            if (!img) return null;
            return <Figure key={key} image={img} priority={i === firstFigure} className="mt-8" />;
          }
          case "image":
            // Legacy path-based photograph (see the Block type) — unused since the page-images
            // kit; content images are manifest entries rendered through `figure`. width/height
            // reserve the box. Plain <img>: images.unoptimized + output:"export" means next/image
            // would add no optimisation here.
            return (
              <figure key={key} className="mt-8">
                {/* eslint-disable-next-line @next/next/no-img-element -- see the comment above */}
                <img
                  src={b.src}
                  alt={b.alt}
                  width={b.width}
                  height={b.height}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full rounded-2xl"
                />
                {b.caption && (
                  <figcaption className="mt-2 text-sm text-muted">{b.caption}</figcaption>
                )}
              </figure>
            );
          case "cta":
            return (
              <div key={key} className="mt-10 rounded-2xl border border-line bg-mist p-6">
                <p className="font-heading text-lg font-bold text-brand">{b.text}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button href={telHref} data-cta={`${ctaPrefix}-call`} variant="cta">
                    <Icon name="phone" className="h-5 w-5" />
                    התקשרו <span className="ltr">{site.phoneDisplay}</span>
                  </Button>
                  <Button href={whatsappHref} data-cta={`${ctaPrefix}-whatsapp`} variant="whatsapp">
                    <Icon name="whatsapp" className="h-5 w-5" />
                    שלחו וואטסאפ
                  </Button>
                </div>
              </div>
            );
          case "faq":
            return null;
          default: {
            // A new block kind must get a renderer here — this fails to compile until it does.
            const unhandled: never = b;
            return unhandled;
          }
        }
      })}
    </div>
  );
}
