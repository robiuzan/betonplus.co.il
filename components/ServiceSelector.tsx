import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui";
import Icon from "@/components/Icon";
import LinkedText from "@/components/LinkedText";
import { homeSelector, whatsappHrefFor } from "@/lib/site";

/**
 * «הצעת מחיר בלי טופס» — the homepage selector, directly under the hero (GEO plan §5.2). Static
 * links and buttons only: no script, no pop-up (mobile-ux §3). Each row links the page that answers
 * the need (no id — it is navigation) and offers a WhatsApp button whose prefilled message already
 * names the job, with its own `selector-<key>-whatsapp` id. Both controls are at least 44 px tall
 * and more than 8 px apart (mobile-ux §2).
 *
 * The WhatsApp buttons share one visible label, so each is described by its row's need
 * (`aria-describedby`) — a screen reader announces which job the message is for.
 */
export default function ServiceSelector() {
  const s = homeSelector;
  return (
    <Section>
      <SectionHeading eyebrow={s.eyebrow} title={s.title} lead={s.lead} />
      <ul className="mx-auto mt-10 max-w-4xl divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
        {s.rows.map((row) => {
          const needId = `${row.cta.replace(/-whatsapp$/, "")}-need`;
          return (
            <li
              key={row.cta}
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-6 sm:p-5"
            >
              <div className="min-w-0 flex-1">
                <Link
                  id={needId}
                  href={row.href}
                  className="inline-flex min-h-11 items-center gap-1.5 font-heading text-lg font-bold text-brand hover:text-steel"
                >
                  {row.need}
                  <Icon name="arrow" className="h-4 w-4 shrink-0 text-steel" />
                </Link>
                <p className="text-sm leading-relaxed text-muted">{row.answer}</p>
              </div>
              <a
                href={whatsappHrefFor(row.whatsappText)}
                data-cta={row.cta}
                target="_blank"
                rel="noopener noreferrer"
                aria-describedby={needId}
                className="btn btn-whatsapp shrink-0 self-start sm:self-center"
              >
                <Icon name="whatsapp" className="h-5 w-5" />
                {s.whatsappLabel}
              </a>
            </li>
          );
        })}
      </ul>
      <p className="mx-auto mt-6 max-w-4xl text-center text-muted">
        <LinkedText value={s.other} />
      </p>
    </Section>
  );
}
