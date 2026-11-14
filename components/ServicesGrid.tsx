import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui";
import Icon from "@/components/Icon";
import LinkedText from "@/components/LinkedText";
import { services, type ContextLink, type RichText } from "@/lib/site";
import { jobs, jobPath } from "@/lib/jobs";

/**
 * The services section: the five pillar cards and every job as a pill. Called with no props it
 * renders exactly as it always did. The homepage passes the core-service block (GEO plan §5.3) —
 * its own H2 and two paragraphs with links inside the sentences, in place of `lead` — and the one
 * text link to the `/services/` hub that closes the section (§8.1).
 */
export default function ServicesGrid({
  eyebrow = "מה אנחנו עושים",
  title = "שירותי ניסור וקידוח בטון",
  // "קבלן ניסור בטון" in neutral, searched wording — never "קבלן רשום" (business-facts §B).
  lead = "מחפשים קבלן ניסור בטון? חיתוך בטון ביהלום, קידוח ופירוק — לקבלנים, למהנדסים ולבעלי נכסים.",
  intro,
  hubLink,
}: {
  eyebrow?: string;
  title?: string;
  lead?: string;
  /** Paragraphs that may carry links inside their sentences; when given, they replace `lead`. */
  intro?: readonly RichText[];
  /** A text link under the job pills, closing the section. */
  hubLink?: ContextLink;
}) {
  return (
    <Section tint="mist">
      <SectionHeading eyebrow={eyebrow} title={title} lead={intro ? undefined : lead} />
      {intro && (
        <div className="mx-auto mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
          {intro.map((p, i) => (
            <p key={i}>
              <LinkedText value={p} />
            </p>
          ))}
        </div>
      )}
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <Link
            key={s.slug}
            href={`/services/${s.slug}/`}
            className="card card-hover group flex flex-col p-6"
          >
            <span className="grid h-14 w-14 place-items-center rounded-xl bg-brand text-cta transition-colors group-hover:bg-steel group-hover:text-white">
              <Icon name={s.icon} className="h-8 w-8" />
            </span>
            <h3 className="mt-5 text-xl">{s.title}</h3>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{s.teaser}</p>
            <span className="mt-4 inline-flex items-center gap-1 font-heading text-sm font-bold text-steel">
              פרטים נוספים
              <Icon name="arrow" className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
      <div className="mt-10 text-center">
        <p className="font-heading font-bold text-brand">עבודות נפוצות</p>
        <ul className="mt-3 flex flex-wrap justify-center gap-2">
          {jobs.map((j) => (
            <li key={jobPath(j)}>
              <Link
                href={jobPath(j)}
                className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-steel hover:border-steel"
              >
                {j.title}
              </Link>
            </li>
          ))}
        </ul>
        {hubLink && (
          <p className="mt-8">
            <Link
              href={hubLink.href}
              className="inline-flex min-h-11 items-center gap-1 font-heading font-bold text-steel underline underline-offset-4 hover:text-brand"
            >
              {hubLink.label}
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </p>
        )}
      </div>
    </Section>
  );
}
