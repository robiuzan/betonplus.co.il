import { Button } from "@/components/ui";
import Icon from "@/components/Icon";
import { site, telHref, whatsappHref as defaultWhatsappHref } from "@/lib/site";

/**
 * The sticky quote card beside a service or job page. Extracted from the pillar template so
 * the job pages reuse it — the `data-cta` ids keep their family per page type: pillars stay
 * `sidebar-*` (GA4 `cta_id` continuity), job pages pass `jobcard`. Both end in -call /
 * -whatsapp, so GTM's `contact_click` rule counts them.
 *
 * No price block and no speed or "no obligation" promise: the owner chose not to publish
 * figures (2026-10-22) and neither promise is on record (business-facts §C).
 */
export default function ServiceCtaCard({
  ctaPrefix,
  whatsappHref = defaultWhatsappHref,
}: {
  ctaPrefix: string;
  whatsappHref?: string;
}) {
  return (
    <div className="card p-6">
      <p className="font-heading font-bold text-brand">רוצים הצעת מחיר?</p>
      <p className="mt-1 text-sm text-muted">בטלפון, בוואטסאפ או בטופס — תמונה של הקיר עוזרת.</p>
      <div className="mt-4 grid gap-3">
        <Button href={telHref} data-cta={`${ctaPrefix}-call`} variant="cta">
          <Icon name="phone" className="h-5 w-5" />
          התקשרו <span className="ltr">{site.phoneDisplay}</span>
        </Button>
        <Button href={whatsappHref} data-cta={`${ctaPrefix}-whatsapp`} variant="whatsapp">
          <Icon name="whatsapp" className="h-5 w-5" />
          שלחו וואטסאפ
        </Button>
        <Button href="/contact/" data-cta={`${ctaPrefix}-form`} variant="outline">
          טופס הצעת מחיר
        </Button>
      </div>
    </div>
  );
}
