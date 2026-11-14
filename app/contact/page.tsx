import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ContactSection from "@/components/ContactSection";
import Figure from "@/components/Figure";
import JsonLd from "@/components/JsonLd";
import { Section } from "@/components/ui";
import { pageLeads } from "@/lib/site";
import { imageFor } from "@/lib/images";
import { pageMetadata, breadcrumbJsonLd, contactPageJsonLd } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata({
  title: "צור קשר",
  description:
    "צרו קשר עם בטון פלוס לקבלת הצעת מחיר לניסור או קידוח בטון בגוש דן והמרכז — בטלפון, בוואטסאפ או בטופס, ותמונה של הקיר מספיקה כדי להתחיל. חייגו 055-6601006.",
  path: "/contact/",
});

export default function ContactPage() {
  // Illustrations (CLAUDE.md §15), below the form on purpose — this is a conversion endpoint.
  // Both are 3:2 and render nothing until approved; the first one present is the eager image.
  const main = imageFor("/contact/", "main");
  const team = imageFor("/contact/", "team");

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "צור קשר", path: "/contact/" }]),
          contactPageJsonLd(
            "/contact/",
            "צור קשר — בטון פלוס",
            "טלפון, וואטסאפ וטופס פנייה לקבלת הצעת מחיר לניסור או קידוח בטון.",
          ),
        ]}
      />
      {/* The entity line — the three channels first, the brand as the addressee (GEO plan §5.7). */}
      <PageHero
        title="צור קשר"
        lead={pageLeads.contact}
        crumbs={[{ name: "צור קשר", href: "/contact/" }]}
      />
      <ContactSection />

      {/*
        Deliberately BELOW the form. This is a conversion endpoint, so links here compete
        with the primary action — they exist for the visitor who arrived unsure what they
        actually need, not to distribute equity (`/internal-linking`, ux-cro-security §1).
      */}
      <Section tint="mist">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-xl">עוד לא בטוחים מה בדיוק צריך?</h2>
          <p className="mt-3 leading-relaxed text-muted">
            אפשר להתחיל מ
            <Link href="/services/" className="font-semibold text-steel underline hover:text-brand">
              רשימת השירותים
            </Link>{" "}
            כדי לזהות את סוג העבודה, לעבור על{" "}
            <Link href="/faq/" className="font-semibold text-steel underline hover:text-brand">
              ההשוואה בין שיטות החיתוך
            </Link>{" "}
            בשאלות הנפוצות, או לבדוק{" "}
            <Link href="/pricing/" className="font-semibold text-steel underline hover:text-brand">
              מה משפיע על המחיר
            </Link>{" "}
            לפני שמתקשרים.
          </p>
          {(main || team) && (
            <div className="mt-8 grid gap-4 text-start sm:grid-cols-2">
              {main && <Figure image={main} priority caption={false} />}
              {team && <Figure image={team} priority={!main} caption={false} />}
            </div>
          )}
        </div>
      </Section>
    </>
  );
}
