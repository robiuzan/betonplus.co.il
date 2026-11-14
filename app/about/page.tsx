import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import TrustBar from "@/components/TrustBar";
import WhyUs from "@/components/WhyUs";
import CtaBanner from "@/components/CtaBanner";
import Figure from "@/components/Figure";
import { Section, SectionHeading } from "@/components/ui";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import LinkedText from "@/components/LinkedText";
import { aboutAnswer, aboutSections, aboutPolicy, imagesNote, owner } from "@/lib/site";
import { imageFor, leadSlotOf } from "@/lib/images";
import { pageMetadata, breadcrumbJsonLd, aboutPageJsonLd, personJsonLd } from "@/lib/seo";

export const dynamic = "force-static";

// Bare subject only — the layout template appends "| בטון פלוס". "אודות בטון פלוס"
// here produced the doubled-brand title (backlog §2.1, fixed 2026-08-17).
// No "משנת 2005" in the description: unconfirmed claims stay out of metadata (keyword-map §5).
export const metadata: Metadata = pageMetadata({
  title: "אודות",
  description:
    "בטון פלוס — ניסור, קידוח והריסה מבוקרת של בטון ביהלום בגוש דן והמרכז. איך אנחנו עובדים, עם מי, מתי עוצרים לאישור מהנדס ומה לא נעשה. חייגו 055-6601006.",
  path: "/about/",
});

const values = [
  "דיוק ביהלום בכל חיתוך וקידוח",
  "עמידה בלוחות זמנים שסוכמו",
  "בטיחות ללא פשרות",
  "אמינות, שקיפות ויחס אישי לכל לקוח",
];

/** The about section after which the `work` illustration sits (a finished opening, nobody in frame). */
const WORK_FIGURE_AFTER = "איך עבודה מתנהלת אצלנו";

export default function AboutPage() {
  // Illustrations (CLAUDE.md §15) — each renders only once approved; the first present, in page
  // order, is the single eager (LCP) image. The team figure carries the owner-approved note that
  // names the people (imagesNote.about); no figcaption ever names the technician.
  const team = imageFor("/about/", "team");
  const story = imageFor("/about/", "story");
  const work = imageFor("/about/", "work");
  const eager = leadSlotOf("/about/", ["team", "story", "work"]);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "אודות", path: "/about/" }]),
          aboutPageJsonLd(
            "/about/",
            "אודות בטון פלוס",
            "ניסור, קידוח והריסה מבוקרת של בטון ביהלום בגוש דן והמרכז.",
          ),
          personJsonLd(),
        ]}
      />
      <PageHero
        title="אודות בטון פלוס"
        lead="מנסרים, קודחים ומפרקים בטון ביהלום בגוש דן והמרכז — מדויק, נקי ובזמן."
        crumbs={[{ name: "אודות", href: "/about/" }]}
      />

      <TrustBar />

      <Section>
        <div className="mx-auto max-w-3xl">
          {/* Answer block — question-form h2, complete answer in the first sentence (AEO). */}
          <h2 className="text-2xl">{aboutAnswer.q}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/90">{aboutAnswer.a}</p>
          {team && (
            <>
              <Figure image={team} priority={eager === "team"} className="mt-6" />
              <p data-images-notice="about" className="mt-3 text-sm leading-relaxed text-muted">
                {imagesNote.about}
              </p>
            </>
          )}

          <div className="mt-6 space-y-4 leading-relaxed text-muted">
            {/* No founding year or years-of-experience claim: "2005" / "מעל 20 שנה" came off
                2026-10-25 (owner: not true — business-facts §A). */}
            <p>
              בטון פלוס מתמחה בניסור וקידוח בטון ביהלום, בכל סוגי העבודות — פתיחת פתחים בקירות בטון,
              קידוח ליבות לצנרת וחשמל, ניסור רצפות ותקרות, ניסור בכבל יהלום והריסה מבוקרת.
            </p>
            <p>
              אנחנו משרתים קבלנים, מהנדסים, מנהלי פרויקטים, ועדי בית ובעלי נכסים בכל גוש דן והמרכז.
              מה שמנחה אותנו: איכות הביצוע, עמידה בלוחות זמנים, שמירה קפדנית על כללי הבטיחות, ויחסי
              אמון והערכה עם הלקוח.
            </p>
          </div>

          {/*
            The owner, in his own words. First-person and attributed — this is the site's
            only first-hand voice, and every sentence came from him (business-facts §A).
            A photo goes in the avatar slot when he supplies one; until then the initial
            stands in rather than a stock portrait.
          */}
          <div className="mt-12 rounded-2xl border border-line bg-mist/60 p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand font-heading text-xl font-extrabold text-cta"
              >
                {owner.name.charAt(0)}
              </span>
              <div>
                <h2 className="text-xl">{owner.name}</h2>
                <p className="text-sm font-semibold text-steel">{owner.role}</p>
              </div>
            </div>
            <p className="mt-5 text-lg leading-relaxed text-ink/90">{owner.intro}</p>
            <div className="mt-4 space-y-4 leading-relaxed text-muted">
              {owner.paras.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {story && <Figure image={story} priority={eager === "story"} className="mt-6" />}
          </div>

          {aboutSections.map((sec) => (
            <div key={sec.title} className="mt-10">
              <h2 className="text-2xl">{sec.title}</h2>
              <div className="mt-4 space-y-4 leading-relaxed text-muted">
                {/* A paragraph may carry a link inside its sentences (the /pricing/ one, GEO plan
                    §8.5), so the static copy is keyed by position. */}
                {sec.paras.map((p, i) => (
                  <p key={i}>
                    <LinkedText value={p} />
                  </p>
                ))}
              </div>
              {work && sec.title === WORK_FIGURE_AFTER && (
                <Figure image={work} priority={eager === "work"} className="mt-6" />
              )}
            </div>
          ))}

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {values.map((v) => (
              <li
                key={v}
                className="flex items-start gap-2.5 rounded-xl border border-line bg-white p-4 text-ink/90"
              >
                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-steel" />
                {v}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tint="mist">
        <SectionHeading
          eyebrow="הקווים האדומים שלנו"
          title="מה אנחנו לא מוכנים לעשות"
          lead="שלושה כללים שלא נעקוף, גם כשמבקשים — הם הסיבה שאפשר לסמוך על התוצאה."
        />
        <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-3">
          {aboutPolicy.map((p) => (
            <div key={p.title} className="card p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand text-cta">
                <Icon name="shield" className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-muted">
          רוצים לראות איך זה מתורגם לעבודה בפועל? כל{" "}
          <Link href="/services/" className="font-semibold text-steel underline hover:text-brand">
            עמוד שירות
          </Link>{" "}
          מפרט מה כלול, איזה ציוד משמש ומתי נדרש אישור קונסטרוקטור.
        </p>
      </Section>

      <WhyUs />
      <CtaBanner />
    </>
  );
}
