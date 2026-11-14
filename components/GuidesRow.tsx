import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui";
import Icon from "@/components/Icon";
import { homeGuides } from "@/lib/site";
import { articlePath, getArticle, type Article } from "@/lib/articles";

/**
 * The homepage guides row (GEO plan §5.4, §8.4.2): the four guides `homeGuides` names, each by its
 * exact title from the registry, then the hub. Text links only — a guide thumbnail here would need
 * its own placement in content/images/manifest.json, which only the Media Studio toolkit writes
 * (CLAUDE.md §15). An unknown slug fails the build rather than shipping a dead row.
 */
export default function GuidesRow() {
  const guides: Article[] = homeGuides.slugs.map((slug) => {
    const a = getArticle(slug);
    if (!a) throw new Error(`lib/site.ts homeGuides: unknown guide "${slug}"`);
    return a;
  });

  return (
    <Section>
      <SectionHeading title={homeGuides.title} lead={homeGuides.lead} />
      <ul className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
        {guides.map((a) => (
          <li key={a.slug}>
            <Link
              href={articlePath(a)}
              className="card card-hover flex h-full min-h-11 items-center justify-between gap-4 p-5 font-heading font-bold text-brand"
            >
              {a.title}
              <Icon name="arrow" className="h-4 w-4 shrink-0 text-steel" />
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-center">
        <Link
          href={homeGuides.hubLink.href}
          className="inline-flex min-h-11 items-center gap-1 font-heading font-bold text-steel underline underline-offset-4 hover:text-brand"
        >
          {homeGuides.hubLink.label}
          <Icon name="arrow" className="h-4 w-4" />
        </Link>
      </p>
    </Section>
  );
}
