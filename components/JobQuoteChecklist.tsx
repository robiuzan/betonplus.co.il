import Link from "next/link";
import Icon from "@/components/Icon";

/**
 * The shared "what to send us / what moves the price" block on every job page. The frame and
 * headings are shared; the items are the job's own (`quoteChecklist`, `priceFactors`), so the
 * repeated scaffolding is not copy-pasted into each job's body.
 *
 * No figures and no promise of speed (owner decision 2026-10-22; business-facts §C).
 */
export default function JobQuoteChecklist({
  jobTitle,
  checklist,
  priceFactors,
}: {
  /** The job, so each page asks its own price question rather than a shared heading. */
  jobTitle: string;
  checklist: readonly string[];
  priceFactors: readonly string[];
}) {
  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2">
      <div className="rounded-2xl border border-cta/40 bg-cta/10 p-6">
        <h2 className="text-xl">מה לשלוח לנו כדי לקבל הצעה</h2>
        <ul className="mt-4 space-y-2.5">
          {checklist.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90">
              <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-steel" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl border border-line bg-mist p-6">
        <h2 className="text-xl">ממה מורכב המחיר של {jobTitle}?</h2>
        <ul className="mt-4 space-y-2.5">
          {priceFactors.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90">
              <Icon name="arrow" className="mt-1 h-4 w-4 shrink-0 rotate-180 text-muted" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">
          המחיר לעבודה שלכם נקבע בהצעת מחיר, אחרי שרואים את הקיר ואת המידות. איך נהוג לתמחר בענף —{" "}
          <Link href="/pricing/" className="font-semibold text-steel underline hover:text-brand">
            בעמוד העלויות
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
