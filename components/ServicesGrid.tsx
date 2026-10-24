import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui";
import Icon from "@/components/Icon";
import { services } from "@/lib/site";
import { jobs, jobPath } from "@/lib/jobs";

export default function ServicesGrid({
  eyebrow = "מה אנחנו עושים",
  title = "שירותי ניסור וקידוח בטון",
  // "קבלן ניסור בטון" in neutral, searched wording — never "קבלן רשום" (business-facts §B).
  lead = "מחפשים קבלן ניסור בטון? חיתוך בטון ביהלום, קידוח ופירוק — לקבלנים, למהנדסים ולבעלי נכסים.",
}: {
  eyebrow?: string;
  title?: string;
  lead?: string;
}) {
  return (
    <Section tint="mist">
      <SectionHeading eyebrow={eyebrow} title={title} lead={lead} />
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
      </div>
    </Section>
  );
}
