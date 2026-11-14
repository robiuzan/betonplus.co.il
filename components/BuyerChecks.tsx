import LinkedText from "@/components/LinkedText";
import type { BuyerChecks as BuyerChecksData } from "@/lib/site";

/**
 * «מה לברר לפני שמזמינים …» on a pillar page (GEO plan §6 A4): a service-scoped H2 and the
 * numbered checks — each a question in bold, then why it matters and what we do about it. Placed
 * near the end of the body, before the FAQ.
 *
 * It never tells the reader to check insurance, a licence or years — the site can claim none of
 * them (business-facts §A/§B).
 */
export default function BuyerChecks({ data }: { data: BuyerChecksData }) {
  if (data.items.length === 0) return null;
  return (
    <>
      <h2 className="mt-10 text-2xl">{data.title}</h2>
      <ol className="mt-5 space-y-4">
        {data.items.map((c, i) => (
          <li key={c.check} className="flex items-start gap-4">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line bg-mist font-heading font-extrabold text-brand">
              {i + 1}
            </span>
            <p className="pt-0.5 leading-relaxed text-ink/90">
              <strong className="font-heading font-bold text-brand">{c.check}</strong>
              {" — "}
              <LinkedText value={c.why} />
            </p>
          </li>
        ))}
      </ol>
    </>
  );
}
