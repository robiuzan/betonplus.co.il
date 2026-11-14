import LinkedText from "@/components/LinkedText";
import type { GlanceRow } from "@/lib/site";

/**
 * The «בקצרה» card under a pillar's answer block (GEO plan §6 A2): the same five questions on
 * every pillar — what is included, how it is priced, what the duration depends on, when an
 * engineer is needed, where we work — each answered for this service only. A `<dl>`, so every
 * question stays paired with its answer for a reader and for an answer engine.
 *
 * No figure, no duration, no promise (owner decision 2026-10-22; Q6 is open).
 */
export default function GlanceCard({ rows }: { rows: readonly GlanceRow[] }) {
  if (rows.length === 0) return null;
  return (
    <section
      aria-labelledby="glance-title"
      className="mt-6 rounded-xl border border-line bg-mist p-5"
    >
      <h3 id="glance-title" className="text-lg">
        בקצרה
      </h3>
      <dl className="mt-3 divide-y divide-line">
        {rows.map((r) => (
          <div key={r.q} className="py-3 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4">
            <dt className="font-heading font-bold text-brand">{r.q}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-ink/90 sm:mt-0">
              <LinkedText value={r.a} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
