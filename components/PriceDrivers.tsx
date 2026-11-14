import Icon from "@/components/Icon";
import LinkedText from "@/components/LinkedText";
import type { PriceDriver, RichText } from "@/lib/site";

/**
 * «מה משפיע על המחיר» on a pillar page (GEO plan §6 A3): the drivers that are true for this
 * service only, then one closing sentence that links to `/pricing/` with this pillar's own anchor
 * (§8.5). Placed after «מה לא כלול — ומי אחראי לזה».
 *
 * No figure, no per-unit price, no discount for several holes (owner decision 2026-10-22).
 */
export default function PriceDrivers({
  drivers,
  note,
}: {
  drivers: readonly PriceDriver[];
  note?: RichText;
}) {
  if (drivers.length === 0) return null;
  return (
    <>
      <h3 className="mt-8 text-xl">מה משפיע על המחיר</h3>
      <ul className="mt-4 space-y-2.5 text-ink/90">
        {drivers.map((d, i) => (
          <li
            key={d.term ?? (typeof d.text === "string" ? d.text : i)}
            className="flex items-start gap-2.5 leading-relaxed"
          >
            <Icon name="arrow" className="mt-1.5 h-4 w-4 shrink-0 rotate-180 text-muted" />
            <span>
              {d.term && (
                <>
                  <strong className="font-semibold text-brand">{d.term}</strong>
                  {" — "}
                </>
              )}
              <LinkedText value={d.text} />
            </span>
          </li>
        ))}
      </ul>
      {note && (
        <p className="mt-4 leading-relaxed text-muted">
          <LinkedText value={note} />
        </p>
      )}
    </>
  );
}
