import Link from "next/link";
import { imagesNote, navItems, services, site, telHref, whatsappHref } from "@/lib/site";
import { Logo } from "@/components/ui";
import { jobs, jobPath } from "@/lib/jobs";
import { articles, articlePath, HUB_TITLE } from "@/lib/articles";
import { hasApprovedRenderings } from "@/lib/images";
import Icon from "@/components/Icon";
import Hours from "@/components/Hours";

export default function Footer() {
  const year = 2026; // static export — avoid runtime Date for stable output

  // The site-wide image disclosure (CLAUDE.md §15): on every page, exactly when a rendering is
  // approved, so the site reads as it did until the first batch ships. The link label sits inside
  // the sentence; notice.json is checked verbatim against the built HTML by the images gate.
  const note = imagesNote.footer;
  const linkAt = note.indexOf(imagesNote.footerLinkLabel);
  if (linkAt < 0)
    throw new Error("content/images/notice.json: `footer` must contain `footerLinkLabel`");

  return (
    <footer className="border-t border-line bg-brand text-white/85">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand + pitch */}
        <div>
          <Logo lazy />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">{site.shortPitch}</p>
        </div>

        {/* Services */}
        <nav aria-label="שירותים">
          <h3 className="text-base font-bold text-white">שירותים</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`} className="text-white/70 hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mt-6 text-base font-bold text-white">עבודות נפוצות</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {jobs.map((j) => (
              <li key={jobPath(j)}>
                <Link href={jobPath(j)} className="text-white/70 hover:text-white">
                  {j.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Quick links */}
        <nav aria-label="קישורים מהירים">
          <h3 className="text-base font-bold text-white">ניווט</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-white/70 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          {/* Every guide, in registry order, each by its exact title (GEO plan §8.4.1) — as
              «עבודות נפוצות» sits under «שירותים». Puts every guide one hop from every page. */}
          <h3 className="mt-6 text-base font-bold text-white">{HUB_TITLE}</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {articles.map((a) => (
              <li key={a.slug}>
                <Link href={articlePath(a)} className="text-white/70 hover:text-white">
                  {a.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h3 className="text-base font-bold text-white">צור קשר</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={telHref}
                data-cta="footer-call"
                className="-my-2 flex items-center gap-2 py-2 text-white/80 hover:text-white"
              >
                <Icon name="phone" className="h-4 w-4 text-cta" />
                <span className="ltr">{site.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={whatsappHref}
                data-cta="footer-whatsapp"
                className="-my-2 flex items-center gap-2 py-2 text-white/80 hover:text-white"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" className="h-4 w-4 text-cta" />
                וואטסאפ
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                data-cta="footer-email"
                className="-my-2 flex items-center gap-2 py-2 text-white/80 hover:text-white"
              >
                <Icon name="mail" className="h-4 w-4 text-cta" />
                <span className="ltr">{site.email}</span>
              </a>
            </li>
            <li className="flex items-start gap-2 text-white/70">
              <Icon name="mapPin" className="mt-0.5 h-4 w-4 shrink-0 text-cta" />
              {site.areaLabel}
            </li>
            <li className="flex items-start gap-2 text-white/70">
              <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-cta" />
              <Hours />
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        {hasApprovedRenderings() && (
          <p
            data-images-notice="footer"
            className="container-x pt-5 text-center text-xs text-white/60"
          >
            {note.slice(0, linkAt)}
            <Link
              href="/gallery/"
              className="-my-2 inline-block py-2 font-semibold underline hover:text-white"
            >
              {imagesNote.footerLinkLabel}
            </Link>
            {note.slice(linkAt + imagesNote.footerLinkLabel.length)}
          </p>
        )}
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-xs text-white/60 sm:flex-row">
          <p>
            © {year} {site.name} · כל הזכויות שמורות
          </p>
          <div className="flex gap-4">
            <Link href="/gallery/" className="hover:text-white">
              גלריה
            </Link>
            <Link href="/privacy/" className="hover:text-white">
              מדיניות פרטיות
            </Link>
            <Link href="/accessibility/" className="hover:text-white">
              הצהרת נגישות
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
