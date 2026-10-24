import { Container, Button } from "@/components/ui";
import Icon from "@/components/Icon";
import { site, telHref, whatsappHref as defaultWhatsappHref } from "@/lib/site";

export default function CtaBanner({
  title = "צריכים לנסר או לקדוח בטון?",
  text = "שלחו תמונה של הקיר ואת המידות, ונחזור עם הצעת מחיר ברורה.",
  whatsappHref = defaultWhatsappHref,
}: {
  title?: string;
  text?: string;
  /** A job page passes its own prefilled link; everywhere else the generic one. */
  whatsappHref?: string;
}) {
  return (
    <section className="hero-grad text-white">
      <Container className="flex flex-col items-center gap-6 py-14 text-center">
        <div>
          <h2 className="text-3xl text-white sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-white/85">{text}</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Button href={telHref} data-cta="finalcta-call" variant="cta" className="text-base">
            <Icon name="phone" className="h-5 w-5" />
            התקשרו <span className="ltr">{site.phoneDisplay}</span>
          </Button>
          <Button
            href={whatsappHref}
            data-cta="finalcta-whatsapp"
            variant="whatsapp"
            className="text-base"
          >
            <Icon name="whatsapp" className="h-5 w-5" />
            שלחו וואטסאפ
          </Button>
        </div>
      </Container>
    </section>
  );
}
