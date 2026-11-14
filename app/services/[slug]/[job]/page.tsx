import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import Faq from "@/components/Faq";
import Byline from "@/components/Byline";
import ArticleBody from "@/components/ArticleBody";
import JobQuoteChecklist from "@/components/JobQuoteChecklist";
import ServiceCtaCard from "@/components/ServiceCtaCard";
import SourcesList from "@/components/SourcesList";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import { Section } from "@/components/ui";
import { getService, formatDateIL, site } from "@/lib/site";
import { articles, articlePath } from "@/lib/articles";
import {
  jobs,
  getJob,
  jobPath,
  jobFaq,
  jobWhatsappHref,
  siblingJobsOf,
  crossPillarJobsOf,
  jobGridTitles,
  type Job,
} from "@/lib/jobs";
import {
  pageMetadata,
  jobServiceJsonLd,
  webPageJsonLd,
  personJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
} from "@/lib/seo";

export const dynamic = "force-static";
export const dynamicParams = false;

/**
 * Bottom-up params for both segments (Next 16 docs, generate-static-params "Multiple Dynamic
 * Segments"): app/services/[slug]/ has no layout, so this page generates `slug` and `job`
 * together. The list is never empty — Next's static export fails on a dynamic route with zero
 * paths, so the route ships only together with its first job.
 */
export function generateStaticParams(): { slug: string; job: string }[] {
  return jobs.map((j) => ({ slug: j.pillar, job: j.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; job: string }>;
}): Promise<Metadata> {
  const { slug, job } = await params; // Next 16: params is a Promise
  const j = getJob(slug, job);
  if (!j) return {};
  return pageMetadata({ title: j.metaTitle, description: j.metaDescription, path: jobPath(j) });
}

/** A row of job cards (title, `cardTeaser`, «פרטים») under one H2 — the end-of-page grids. */
function JobCardGrid({
  title,
  items,
  className = "",
}: {
  title: string;
  items: Job[];
  className?: string;
}) {
  return (
    <div className={className}>
      <h2 className="text-2xl">{title}</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        {items.map((s) => (
          <Link key={jobPath(s)} href={jobPath(s)} className="card card-hover flex flex-col p-6">
            <h3 className="text-lg">{s.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.cardTeaser}</p>
            <span className="mt-3 inline-flex items-center gap-1 font-heading text-sm font-bold text-steel">
              פרטים
              <Icon name="arrow" className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default async function JobPage({
  params,
}: {
  params: Promise<{ slug: string; job: string }>;
}) {
  const { slug, job } = await params;
  const j = getJob(slug, job);
  if (!j) notFound();
  const pillar = getService(j.pillar);
  if (!pillar) notFound();

  const path = jobPath(j);
  const pillarPath = `/services/${pillar.slug}/`;
  const faq = jobFaq(j);
  const approved = Boolean(j.ownerApproved);
  const wa = jobWhatsappHref(j);
  // Every sibling under the pillar, from the registry; «עבודות קשורות» keeps the cross-pillar jobs.
  const siblings = siblingJobsOf(j);
  const crossPillar = crossPillarJobsOf(j);
  const guides = j.relatedGuides
    .map((g) => articles.find((a) => a.slug === g))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <>
      <JsonLd
        data={[
          jobServiceJsonLd(j, path),
          // dateModified from the job's own field — one date for the node, the visible line and
          // the sitemap. `author` only once the owner has approved the page (its byline shows).
          webPageJsonLd(path, j.metaTitle, j.metaDescription, {
            author: approved,
            datePublished: j.datePublished,
            dateModified: j.dateModified,
            mainEntityId: `${site.url}${path}#service`,
          }),
          ...(approved ? [personJsonLd()] : []),
          breadcrumbJsonLd([
            { name: "שירותים", path: "/services/" },
            { name: pillar.title, path: pillarPath },
            { name: j.title, path },
          ]),
          // FAQPage qualifies: the same items render visibly below via <Faq items>.
          ...(faq.length ? [faqJsonLd(faq)] : []),
        ]}
      />
      <PageHero
        title={j.title}
        lead={j.lead}
        crumbs={[
          { name: "שירותים", href: "/services/" },
          { name: pillar.title, href: pillarPath },
          { name: j.title, href: path },
        ]}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <Byline published={j.datePublished} updated={j.dateModified} showAuthor={approved} />
            <div className="mb-8 text-sm text-muted">
              <p>
                חלק מהשירות{" "}
                <Link
                  href={pillarPath}
                  className="font-semibold text-steel underline hover:text-brand"
                >
                  {pillar.title}
                </Link>
              </p>
              {j.entityLine && <p className="mt-1 leading-relaxed">{j.entityLine}</p>}
            </div>
            <ArticleBody
              blocks={j.blocks}
              ctaPrefix="job"
              whatsappHref={wa}
              route={path}
              leadSlot="main"
              steps={j.steps}
            />
            <JobQuoteChecklist
              jobTitle={j.title}
              checklist={j.quoteChecklist}
              priceFactors={j.priceFactors}
            />
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <ServiceCtaCard ctaPrefix="jobcard" whatsappHref={wa} />
            <div className="card p-6">
              <p className="font-heading font-bold text-brand">השירות המלא</p>
              <Link
                href={pillarPath}
                className="mt-3 flex items-center gap-3 rounded-xl border border-line bg-white p-3 text-sm font-semibold text-brand hover:border-steel"
              >
                <Icon name={pillar.icon} className="h-5 w-5 shrink-0 text-steel" />
                {pillar.title}
              </Link>
              {guides.length > 0 && (
                <>
                  <p className="mt-5 font-heading font-bold text-brand">מדריכים בנושא</p>
                  <ul className="mt-3 space-y-1.5">
                    {guides.map((g) => (
                      <li key={g.slug}>
                        <Link
                          href={articlePath(g)}
                          className="text-sm font-semibold text-steel underline hover:text-brand"
                        >
                          {g.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </aside>
        </div>
      </Section>

      {faq.length > 0 && (
        <Faq
          items={faq}
          tint="mist"
          title={`שאלות נפוצות — ${j.title}`}
          lead="התשובות הקצרות לשאלות שעולות לפני עבודה כזו."
        />
      )}

      {j.sources && <SourcesList sources={j.sources} asOf={formatDateIL(j.dateModified)} />}

      {(siblings.length > 0 || crossPillar.length > 0) && (
        <Section>
          {siblings.length > 0 && <JobCardGrid title={jobGridTitles.siblings} items={siblings} />}
          {crossPillar.length > 0 && (
            <JobCardGrid
              title={jobGridTitles.crossPillar}
              items={crossPillar}
              className={siblings.length > 0 ? "mt-12" : ""}
            />
          )}
        </Section>
      )}

      <CtaBanner whatsappHref={wa} />
    </>
  );
}
