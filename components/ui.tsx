import Link from "next/link";
import Icon from "@/components/Icon";
import { site } from "@/lib/site";

/** Centered max-width container. */
export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`container-x ${className}`}>{children}</div>;
}

/** Vertical-rhythm section with optional background tint. */
export function Section({
  children,
  tint,
  className = "",
  id,
}: {
  children: React.ReactNode;
  tint?: "mist" | "brand";
  className?: string;
  id?: string;
}) {
  const bg = tint === "mist" ? "bg-mist" : tint === "brand" ? "hero-grad text-white" : "";
  return (
    <section id={id} className={`section ${bg} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

/** Centered eyebrow + heading + optional lead paragraph. */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "center" | "start";
  light?: boolean;
}) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-start";
  return (
    <div className={`${alignCls} max-w-2xl ${align === "center" ? "" : ""}`}>
      {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
      <h2 className={`text-3xl sm:text-4xl ${light ? "text-white" : ""}`}>{title}</h2>
      {lead && (
        <p className={`mt-4 text-lg leading-relaxed ${light ? "text-white/80" : "text-muted"}`}>
          {lead}
        </p>
      )}
    </div>
  );
}

type ButtonVariant = "cta" | "brand" | "outline" | "whatsapp";

const isExternal = (href: string) => /^(tel:|mailto:|https?:)/.test(href) || href.startsWith("//");

/** Link styled as a button. Renders next/link for internal hrefs, <a> for external. */
export function Button({
  href,
  variant = "cta",
  className = "",
  children,
  ariaLabel,
  "data-cta": dataCta,
}: {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
  /** GTM conversion hook — placement tag read by the shared container's click triggers. */
  "data-cta"?: string;
}) {
  const cls = `btn btn-${variant} ${className}`;
  if (isExternal(href)) {
    return (
      <a href={href} className={cls} aria-label={ariaLabel} data-cta={dataCta}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel} data-cta={dataCta}>
      {children}
    </Link>
  );
}

/**
 * The brand lockup — the owner's own logo (2026-10-29): wordmark, tagline and the diamond-blade
 * disc on one dark plate, so a single file reads on the white header and the dark footer alike.
 * Plain <img>: images.unoptimized + output:"export" means next/image would add nothing here (the
 * same reasoning as the article images in ArticleBody). The file is 362×168 — three device pixels
 * per CSS pixel at the rendered h-14 — and 11 KB, so one variant serves every screen; width/height
 * reserve the box, so the header never shifts while it loads.
 */
export function Logo({ lazy = false }: { lazy?: boolean }) {
  return (
    <Link href="/" className="flex shrink-0 items-center" aria-label={`${site.name} — דף הבית`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- see the comment above */}
      <img
        src="/brand/betonplus-logo-header.webp"
        alt={`${site.name} — דיוק של יהלום`}
        width={362}
        height={168}
        loading={lazy ? "lazy" : undefined}
        decoding="async"
        className="h-14 w-auto"
      />
    </Link>
  );
}

/** Small star-rating row. */
export function Stars({ count = 5, className = "" }: { count?: number; className?: string }) {
  return (
    <span className={`inline-flex text-cta ${className}`} aria-label={`${count} מתוך 5 כוכבים`}>
      {Array.from({ length: count }).map((_, i) => (
        <Icon key={i} name="star" className="h-4 w-4 fill-current" />
      ))}
    </span>
  );
}
