import Link from "next/link";
import { Container } from "@/components/ui";
import Icon from "@/components/Icon";

export interface Crumb {
  name: string;
  href: string;
}

/**
 * Compact page header with breadcrumb, H1, optional lead and optional chips — for inner pages.
 * `chips` are short confirmed facts shown under the lead (the pillars' three, GEO plan §6 A5),
 * styled like the homepage hero's chips; a page that passes none renders exactly as before.
 */
export default function PageHero({
  title,
  lead,
  crumbs = [],
  chips = [],
}: {
  title: string;
  lead?: string;
  crumbs?: Crumb[];
  chips?: readonly string[];
}) {
  return (
    <section className="hero-grad text-white">
      <Container className="py-12 sm:py-16">
        {crumbs.length > 0 && (
          <nav aria-label="פירורי לחם" className="mb-4 text-sm text-white/70">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-white">
                  בית
                </Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={c.href} className="flex items-center gap-1.5">
                  <span aria-hidden="true">/</span>
                  {i === crumbs.length - 1 ? (
                    <span className="text-white/90" aria-current="page">
                      {c.name}
                    </span>
                  ) : (
                    <Link href={c.href} className="hover:text-white">
                      {c.name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="text-4xl font-extrabold text-white sm:text-5xl">{title}</h1>
        {lead && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">{lead}</p>}
        {chips.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {chips.map((c) => (
              <li key={c} className="flex items-center gap-1.5 text-sm font-semibold text-white/85">
                <Icon name="check" className="h-4 w-4 shrink-0 text-cta" />
                {c}
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
