import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ServiceSelector from "@/components/ServiceSelector";
import FieldStrip from "@/components/FieldStrip";
import TeamTeaser from "@/components/TeamTeaser";
import TrustBar from "@/components/TrustBar";
import ServicesGrid from "@/components/ServicesGrid";
import ProcessSteps from "@/components/ProcessSteps";
import WhyUs from "@/components/WhyUs";
import ServiceAreasSection from "@/components/ServiceAreasSection";
import GuidesRow from "@/components/GuidesRow";
import Faq from "@/components/Faq";
import ContactSection from "@/components/ContactSection";
import JsonLd from "@/components/JsonLd";
import { LiveUpdates } from "@/components/live/Live";
import { stripFor } from "@/lib/images";
import { pageMetadata, webSiteJsonLd } from "@/lib/seo";
import { homeServices, site } from "@/lib/site";

export const dynamic = "force-static";

export const metadata: Metadata = pageMetadata({
  title: `${site.name} | ניסור וקידוח בטון ביהלום`,
  // Its own description rather than `site.shortPitch`. The pitch is written to sit on the
  // page, so it ran 110 chars and — alone among every route — carried no phone number, on
  // the one URL that ranks for the brand. keyword-map §5: 150–160 chars, name the area, one
  // CONFIRMED differentiator, close with the number. No 🔶 claim goes in a SERP snippet.
  description:
    "ניסור בטון, קידוח יהלום והריסה מבוקרת בגוש דן והמרכז — פתיחת פתחים לדלתות, לחלונות ולממ״דים בחיתוך מדויק, במינימום רעש ואבק ובלי לפגוע במבנה. חייגו 055-6601006.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  // Illustrations (CLAUDE.md §15). The strip renders only with two or more tiles; when it does,
  // its first tile is the page's eager (LCP) image and the team figure below stays lazy. The
  // selector above it carries no image, so the strip is still the first content image in DOM order.
  const stripShown = stripFor("/").length >= 2;

  return (
    <>
      {/*
        No FAQPage here. The same six Q&A pairs render on /, /faq/ and /pricing/, and all
        three used to emit their own FAQPage — three competing entities for identical
        content. /faq/ is the canonical home (it carries all 16 questions); the visible
        accordion stays on this page for readers, just without duplicate markup.
      */}
      <JsonLd data={[webSiteJsonLd()]} />
      {/* Section order: GEO plan §5.5. */}
      <Hero />
      <ServiceSelector />
      <FieldStrip route="/" band />
      <TrustBar />
      {/* The updates strip (fleet live-kit, CLAUDE.md §14): directly after the trust bar, never
          between the hero and it. Hides itself 45 days after the newest item. */}
      <LiveUpdates />
      {/* The core-service block heads the services section (§5.3) and the hub link closes it (§8.1). */}
      <ServicesGrid
        title={homeServices.title}
        intro={homeServices.intro}
        hubLink={homeServices.hubLink}
      />
      <ProcessSteps />
      <WhyUs />
      {/* The page's one answer block — every other homepage H2 is a statement. */}
      <TeamTeaser priority={!stripShown} />
      <ServiceAreasSection />
      <GuidesRow />
      <Faq />
      <ContactSection tint="mist" />
    </>
  );
}
