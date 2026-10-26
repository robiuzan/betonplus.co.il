import { Container } from "@/components/ui";
import type { Source } from "@/lib/articles/types";

/**
 * "מקורות" — the official texts a page cites (law, Home Front Command, gov.il, municipal pages).
 * A page-level slot rendered last, after the FAQ, so it can never land mid-body. The disclaimer
 * line is the legal-content policy in content-standards §6; `decider` names who decides on this
 * page's rules when the default (planning, Home Front Command, a shared building) does not fit.
 */
export default function SourcesList({
  sources,
  asOf,
  decider = "הוועדה המקומית, פיקוד העורף או האסיפה הכללית של הבית המשותף",
}: {
  sources: readonly Source[];
  /** dd/mm/yyyy — the date the cited rules were last checked (the page's dateModified). */
  asOf: string;
  decider?: string;
}) {
  if (sources.length === 0) return null;
  return (
    <section aria-labelledby="sources-title" className="border-t border-line bg-white">
      <Container className="py-10">
        <h2 id="sources-title" className="text-xl">
          מקורות
        </h2>
        <ul className="mt-4 space-y-2 text-sm">
          {sources.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-steel underline hover:text-brand"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">
          מידע כללי ולא ייעוץ משפטי, נכון ל-<span className="ltr">{asOf}</span>. ההחלטה בכל מקרה היא
          של הגורם המוסמך — {decider}.
        </p>
      </Container>
    </section>
  );
}
