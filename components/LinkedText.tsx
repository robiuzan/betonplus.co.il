import Link from "next/link";
import type { RichText } from "@/lib/site";

const linkClass = "font-semibold text-steel underline hover:text-brand";

/**
 * Copy with links inside the sentence (GEO plan §8.6): a plain string, or parts that alternate
 * free text and `{ text, href }` links — the shape of the guides' `paragraphLinks` parts. Renders
 * inline (no wrapper element), so the caller keeps its own `<p>`, `<dd>` or `<li>`.
 *
 * Internal hrefs render as `next/link`; an official source (law text, oref.org.il) leaves the site
 * in a new tab. Parts are keyed by position — the copy is static, and two parts may share a text.
 * No CTA ever passes through here: an external link gets no `data-cta`, so the registry check in
 * lib/jobs/index.ts fails the build on any href in this copy that is not a built route or an https
 * source — a `tel:`, `mailto:` or WhatsApp link belongs in a button with its own `data-cta`.
 */
export default function LinkedText({ value }: { value: RichText }) {
  if (typeof value === "string") return value;
  return (
    <>
      {value.map((p, i) =>
        typeof p === "string" ? (
          p
        ) : p.href.startsWith("/") ? (
          <Link key={i} href={p.href} className={linkClass}>
            {p.text}
          </Link>
        ) : (
          <a key={i} href={p.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {p.text}
          </a>
        ),
      )}
    </>
  );
}
