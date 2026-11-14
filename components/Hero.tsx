import Link from "next/link";
import { Container, Button } from "@/components/ui";
import Icon from "@/components/Icon";
import Hours from "@/components/Hours";
import { site, telHref, whatsappHref, services, serviceAreas, homeHero } from "@/lib/site";

/**
 * The homepage hero (GEO plan §5.1). Every word comes from `homeHero` in lib/site.ts: the lead
 * names the brand, the service and the area (the entity line), the chips are confirmed facts only.
 * Call and WhatsApp side by side, the form as a text link (it is the third goal), and the published
 * hours through `<Hours />`.
 */
export default function Hero() {
  // No price tiles — the owner chose not to publish figures (2026-10-22, business-facts §C).
  // The two freed tiles carry confirmed facts, derived from the data so they cannot drift.
  const stats = [
    { v: String(services.length), l: "שירותי ניסור וקידוח" },
    { v: String(serviceAreas.length), l: "ערים באזור השירות" },
    { v: "גוש דן", l: "אזור הפעילות" },
    { v: "יהלום", l: "חיתוך בלי שבירה" },
  ];

  return (
    <section className="hero-grad text-white">
      <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="eyebrow text-cta">{homeHero.eyebrow}</p>
          <h1 className="mt-3 text-4xl leading-[1.1] font-extrabold text-white sm:text-5xl">
            {homeHero.title} <span className="text-cta">{homeHero.titleAccent}</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{homeHero.lead}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Button href={telHref} data-cta="hero-call" variant="cta" className="text-base">
              <Icon name="phone" className="h-5 w-5" />
              {homeHero.callLabel} <span className="ltr">{site.phoneDisplay}</span>
            </Button>
            {/* A plain <a>: `Button` sets no target, and WhatsApp opens in a new tab like the
                sticky bar does (mobile-ux §3). Not a third action in the sticky bar. */}
            <a
              href={whatsappHref}
              data-cta="hero-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp text-base"
            >
              <Icon name="whatsapp" className="h-5 w-5" />
              {homeHero.whatsappLabel}
            </a>
          </div>

          {/* The form is the third goal, after a call and WhatsApp, so it is a text link now. It keeps
              its id and its target — the above-the-fold path to the form on the highest-traffic
              page, and once the only lead route GTM could not see. 44 px tall like every target. */}
          <p className="mt-3 text-white/85">
            {homeHero.formPrefix}{" "}
            <Link
              href="/contact/"
              data-cta="hero-form"
              className="inline-flex min-h-11 items-center font-semibold text-white underline underline-offset-4 hover:text-cta"
            >
              {homeHero.formLabel}
            </Link>
          </p>
          {/* Never `site.hours` as a string: the bidi algorithm would print 18:00–07:00. */}
          <p className="mt-1 flex items-center gap-2 text-sm text-white/75">
            <Icon name="clock" className="h-4 w-4 shrink-0 text-cta" />
            <span>
              {homeHero.hoursLabel} <Hours />
            </span>
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {homeHero.chips.map((c) => (
              <li key={c} className="flex items-center gap-1.5 text-sm font-semibold text-white/85">
                <Icon name="check" className="h-4 w-4 text-cta" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* Visual card */}
        <div className="relative hidden lg:block">
          <div className="rounded-2xl border border-white/15 bg-white/5 p-8 backdrop-blur">
            <div className="flex items-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-xl bg-cta/15 text-cta">
                <Icon name="diamond" className="h-9 w-9" />
              </div>
              <div>
                <p className="font-heading text-2xl font-extrabold text-white">להב יהלום</p>
                <p className="text-sm text-white/70">חיתוך מדויק בכל סוגי הבטון</p>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.l} className="rounded-xl bg-white/5 p-4">
                  <p className="font-heading text-2xl font-extrabold text-cta">{s.v}</p>
                  <p className="text-xs text-white/70">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
