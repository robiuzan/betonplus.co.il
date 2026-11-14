/**
 * Central site configuration & content for betonplus.co.il.
 *
 * Single source of truth for the designed (brief-driven) site: business facts, contact
 * links, navigation, services, FAQs and service areas. Pages and components read
 * from here so copy/contact details stay consistent and editable in one place.
 *
 * Values inferred from competitor research / industry norms are marked `// 🔶 confirm`.
 * Confirmed facts (name, phone, email) are unmarked. "Since 2005" / "מעל 20 שנה", the
 * "+1,000 פרויקטים" count and "ביטוח צד ג׳" were removed 2026-10-25 — the owner says none of
 * them is true (business-facts §A/§B). Never reintroduce them.
 */

import siteManifest from "@/site.config.json";
import imagesNotice from "@/content/images/notice.json";
import {
  telHref as kitTelHref,
  whatsappHref as kitWhatsappHref,
  type SiteManifest,
} from "@ishub/site-kit";

/**
 * The site-wide disclosure about the page images (owner decision 2026-10-29, CLAUDE.md §15):
 * `footer` on every page once a rendering is approved, `about` under the team figure on /about/,
 * `gallery` as the intro of /gallery/. The texts live in content/images/notice.json — the file
 * scripts/images/check-images-out.mjs compares the built HTML against, verbatim — and the owner
 * approved them in chat with the prompt digest, so a wording change needs a new approval.
 */
export const imagesNote = imagesNotice;

/**
 * Normalized, cross-site identity/NAP manifest (see `site.config.json`). This is the single
 * source of truth for business facts and contact links; the shared `@ishub/site-kit` helpers
 * derive the tel:/wa.me links from it so every site in the fleet stays consistent.
 */
export const manifest = siteManifest as unknown as SiteManifest;

// The `site` object keeps EXACTLY the same field names, shapes and values it always had — only
// its source changed (now read from `siteManifest`). Reads use the JSON-typed import for concrete
// (non-nullable) types; `manifest` (same object) is what the kit helpers below consume.
export const site = {
  name: siteManifest.brandName,
  legalName: siteManifest.legalName, // 🔶 confirm legal entity
  domain: siteManifest.domain,
  url: siteManifest.url,
  // og:locale is emitted with an underscore (he_IL); the manifest stores canonical BCP-47 (he-IL).
  locale: siteManifest.locale.replace("-", "_"),
  tagline: siteManifest.tagline,
  shortPitch: siteManifest.shortPitch,
  // Contact — sourced from the shared manifest (E.164 + display), never hardcoded.
  phoneDisplay: siteManifest.contact.phoneDisplay,
  phoneTel: siteManifest.contact.phoneE164,
  whatsapp: siteManifest.contact.whatsappE164.replace(/\D/g, ""),
  email: siteManifest.contact.email, // 🔶 confirm lead destination
  /** Web3Forms PUBLIC access key (per-site UUID). Delivery inbox = email. null until provisioned. */
  formAccessKey: (siteManifest.contact as { formAccessKey?: string | null }).formAccessKey ?? null,
  // Operations
  hours: "א׳–ה׳ 07:00–18:00 · ו׳ 07:00–13:00", // 🔶 confirm
  areaLabel: siteManifest.schema.areaServed, // 🔶 confirm
} as const;

/**
 * Opening hours split so each time range can be LTR-isolated when rendered.
 *
 * ⚠️ Do NOT render `site.hours` directly in the page. In an RTL paragraph the bidi
 * algorithm reorders `07:00–18:00`: the en-dash is a neutral sitting between two
 * European Numbers, so under rule N1 it takes the paragraph direction, and the reorder
 * produces **`18:00–07:00`**. Every visitor was reading the opening hours backwards on
 * every route until 2026-08-31. Use `<Hours />`, which wraps each range in `.ltr`.
 *
 * `site.hours` is kept as the plain-string form for non-visual use.
 */
export interface HoursLine {
  days: string;
  time: string;
}

export const hoursLines: HoursLine[] = [
  { days: "א׳–ה׳", time: "07:00–18:00" },
  { days: "ו׳", time: "07:00–13:00" },
];

/** Pre-filled WhatsApp deep link (kit-generated; byte-identical to the previous const). */
export const whatsappHref = kitWhatsappHref(
  manifest,
  "היי, הגעתי דרך האתר ואשמח לקבל הצעת מחיר לניסור/קידוח בטון.",
);

/**
 * A WhatsApp deep link with a page's own prefilled message — job pages use it so a lead
 * arrives saying which job it is about. Same kit helper as `whatsappHref`.
 */
export function whatsappHrefFor(text: string): string {
  return kitWhatsappHref(manifest, text);
}

/** Click-to-call link (kit-generated; byte-identical to the previous const). */
export const telHref = kitTelHref(manifest);

export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: "בית", href: "/" },
  { label: "שירותים", href: "/services/" },
  { label: "כמה זה עולה?", href: "/pricing/" },
  { label: "אזורי שירות", href: "/service-areas/" },
  { label: "אודות", href: "/about/" },
  { label: "שאלות נפוצות", href: "/faq/" },
  { label: "מדריכים", href: "/guides/" },
  { label: "צור קשר", href: "/contact/" },
];

export type IconName =
  | "saw"
  | "drill"
  | "layers"
  | "wire"
  | "demolition"
  | "shield"
  | "clock"
  | "diamond"
  | "phone"
  | "whatsapp"
  | "check"
  | "star"
  | "mapPin"
  | "mail"
  | "menu"
  | "close"
  | "arrow"
  | "chevronDown";

export interface Service {
  slug: string;
  icon: IconName;
  title: string;
  /** Short one-liner for cards. */
  teaser: string;
  /** Full description — the cards and the `Service` schema; the hero's fallback lead. */
  description: string;
  /**
   * The entity sentence in the service page hero (GEO plan §6 A1): the brand, this service's
   * method and the area in one sentence, built differently on each pillar. The hero shows
   * `heroLead ?? description`; `description` keeps feeding the cards and the schema.
   */
  heroLead?: string;
  /**
   * Three trust chips under the hero lead (GEO plan §6 A5, decision D13): «באלמנט נושא — רק עם
   * מהנדס» and «הבעלים בשטח» on every pillar, plus one chosen for the service. Confirmed facts only
   * — never insurance, a licence, years or a warranty (business-facts §A/§B).
   */
  chips?: readonly string[];
  audience: string;
  bullets: string[];
  process: string[];
  /** Used in <title>/meta. */
  metaTitle: string;
  metaDescription: string;
}

export const services: Service[] = [
  {
    slug: "wall-sawing",
    icon: "saw",
    title: "ניסור קירות בטון ופתיחת פתחים",
    teaser: "פתחים לדלתות, חלונות ומזגנים — ניסור מדויק ביהלום, בלי לפגוע ביציבות הקיר.",
    description:
      "ניסור מדויק של קירות בטון לפתחי דלתות, חלונות, מזגנים ומעברים, בעזרת מסור יהלום מתקדם. חיתוך נקי בקווים ישרים, עם מינימום רעש ואבק ובלי רעידות שמסכנות את המבנה.",
    heroLead:
      "בטון פלוס מנסרת בדיסק יהלום על מסילה פתחים לדלתות ולחלונות בקירות בטון בגוש דן והמרכז — בקו ישר דרך הזיון, ובקיר נושא רק לפי תוכנית חתומה של מהנדס קונסטרוקציה.",
    chips: ["באלמנט נושא — רק עם מהנדס", "הבעלים בשטח", "חיתוך נקי ושקט"],
    audience: "קבלני שיפוץ, בעלי דירות ובתים, מהנדסים ומנהלי פרויקטים.",
    bullets: [
      "פתחי דלתות, חלונות ומזגנים בקיר בטון",
      "חיתוך מדויק בקווים ישרים, בלי סדקים",
      "מינימום רעש ואבק — מתאים גם לבית מאוכלס",
      "מסירה נקייה בסיום; פינוי הבטון — לפי הסיכום בהצעה",
    ],
    process: [
      "בדיקת היקף וסימון הפתח במידות מדויקות",
      "ניסור ביהלום עם בקרת עומק",
      "הוצאת אלמנט הבטון בחלקים",
      "ניקיון ומסירת שטח עבודה נקי",
    ],
    metaTitle: "ניסור קירות בטון ופתיחת פתחים | בטון פלוס",
    metaDescription:
      "ניסור קירות בטון ופתיחת פתחים לדלתות, לחלונות, למזגנים ולממ״דים — חיתוך יהלום מדויק בקו ישר, בלי שבירה ובלי לפגוע ביציבות הקיר, גם בבית מאוכלס. חייגו 055-6601006.",
  },
  {
    slug: "core-drilling",
    icon: "drill",
    title: "קידוח בטון ביהלום",
    teaser: "מעברים עגולים מדויקים לצנרת, חשמל, אינסטלציה ומיזוג — בכל קוטר.",
    description:
      "קידוח עגול מדויק בכל קוטר לקירות, רצפות ותקרות בטון — למעברי צנרת, חשמל, אינסטלציה, מיזוג ותקשורת. קידוח יבש או רטוב לפי הצורך, בלי סדקים ובמינימום אבק.",
    heroLead:
      "בטון פלוס קודחת בגוש דן והמרכז מעברים עגולים בבטון — לצנרת, לחשמל, למיזוג ולאוורור, בקירות, ברצפות ובתקרות — בכוס יהלום על מעמד מעוגן, והליבה יוצאת שלמה.",
    chips: ["באלמנט נושא — רק עם מהנדס", "הבעלים בשטח", "ללא מינימום — גם לקידוח בודד"],
    audience: "אינסטלטורים, חשמלאים, קבלני מיזוג וקבלני בנייה.",
    bullets: [
      "קידוח ליבה בכל קוטר ולכל עומק",
      "מעברים לצנרת, חשמל, מים, ביוב ומיזוג",
      "קידוח מדויק דרך הבטון והזיון",
      "אפשרות קידוח יבש לסביבה רגישה",
    ],
    process: [
      "סימון נקודות הקידוח לפי תכנית",
      "קיבוע מקדח היהלום ובקרת זווית",
      "קידוח מבוקר והוצאת הליבה",
      "ניקיון ומסירה",
    ],
    metaTitle: "קידוח בטון ביהלום וקידוח ליבות | בטון פלוס",
    metaDescription:
      "קידוח בטון ביהלום וקידוח ליבות בכל קוטר — מעברים מדויקים לצנרת, לחשמל ולמיזוג, עם דופן חלקה ובלי סדקים סביב החור. גם בבניין מאוכלס. חייגו 055-6601006.",
  },
  {
    slug: "floor-ceiling-sawing",
    icon: "layers",
    title: "ניסור רצפות ותקרות בטון",
    teaser: "פתחי מדרגות, פירים והרחבות — חיתוך בעומק מבוקר בקווים ישרים.",
    description:
      "חיתוך מדויק של רצפות ותקרות בטון לפתחי מדרגות, פירים, פתחי שירות והרחבות. ניסור בעומק מבוקר ובקווים ישרים, עם שליטה מלאה על גבולות החיתוך.",
    heroLead:
      "פלטת רצפה או תקרה היא תמיד אלמנט נושא, ולכן בטון פלוס פותחת בה פתחים בניסור יהלום, בגוש דן והמרכז, רק לפי תוכנית קונסטרוקטור, ומורידה את החלק המנוסר בשליטה לקומה שמתחת.",
    chips: ["באלמנט נושא — רק עם מהנדס", "הבעלים בשטח", "עמידה בלוחות זמנים"],
    audience: "קבלני בנייה, מהנדסים, מנהלי פרויקטים ובעלי נכסים.",
    bullets: [
      "פתחי מדרגות ופירים ברצפת בטון",
      "חיתוך תקרות לפתחי שירות והרחבות",
      "עומק חיתוך מבוקר ומדויק",
      "עבודה בטוחה עם תמיכה במידת הצורך",
    ],
    process: [
      "בדיקת תכנית, עובי וזיון",
      "סימון וגידור אזור העבודה",
      "ניסור בעומק מבוקר",
      "הוצאת האלמנט, ניקיון ומסירה",
    ],
    metaTitle: "ניסור רצפות ותקרות בטון | בטון פלוס",
    metaDescription:
      "ניסור רצפות ותקרות בטון לפתחי מדרגות, לפירים ולהרחבות — חיתוך בעומק מבוקר והורדה מבוקרת של האלמנט, בתיאום בטיחות מלא בין שתי הקומות. חייגו 055-6601006.",
  },
  {
    slug: "wire-saw",
    icon: "wire",
    title: "ניסור בכבל יהלום (Wire Saw)",
    teaser: "אלמנטים גדולים ועבים — קורות, עמודים ויסודות שמסור דיסק לא מתאים להם.",
    description:
      "ניסור אלמנטי בטון גדולים ועבים — קורות, עמודים, יסודות וגשרים — בעזרת כבל יהלום. הפתרון המקצועי לחתכים עמוקים שמסור דיסק רגיל אינו מסוגל לבצע.",
    heroLead:
      "בלי מגבלת עומק: בטון פלוס חותכת בכבל יהלום קורות, עמודים, יסודות וגושי בטון שעבים מכדי שדיסק יעבור אותם, בגוש דן והמרכז — הכבל מושחל דרך קידוחי מעבר וחותך בקו אחד מצד לצד.",
    chips: ["באלמנט נושא — רק עם מהנדס", "הבעלים בשטח", "עמידה בלוחות זמנים"],
    audience: "קבלני תשתיות, חברות בנייה ופרויקטים הנדסיים.",
    bullets: [
      "חיתוך קורות, עמודים ויסודות בטון מזוין",
      "מתאים לחתכים עמוקים ולאלמנטים מסיביים",
      "שליטה מלאה בכיוון ובעומק החיתוך",
      "עבודה בטוחה גם במרחבים מאתגרים",
    ],
    process: [
      "בחינת האלמנט ותכנון מסלול החיתוך",
      "השחלת והתקנת כבל היהלום",
      "ניסור מבוקר של האלמנט",
      "פירוק ומסירה; פינוי לפי הסיכום",
    ],
    metaTitle: "ניסור בכבל יהלום (Wire Saw) | בטון פלוס",
    metaDescription:
      "ניסור בכבל יהלום לאלמנטי בטון עבים — קורות, עמודים, יסודות ופירי מעליות. אין מגבלת עומק חיתוך, והעבודה מתבצעת לפי תמיכה והנחיית מהנדס. חייגו 055-6601006.",
  },
  {
    slug: "demolition",
    icon: "demolition",
    title: "פירוק והריסת אלמנטי בטון",
    teaser: "פירוק מדרגות, קירות ואלמנטים — מדויק, נקי ובלי לפגוע במבנה הקיים.",
    description:
      "פירוק והריסה מבוקרת של אלמנטי בטון, מדרגות וקירות — בשילוב ניסור וקידוח ביהלום. עבודה מדויקת ובטוחה, בלי לפגוע בסביבה ובחלקי המבנה שנשארים.",
    heroLead:
      "קודם מפרידים את האלמנט מהמבנה בחתכי יהלום, ורק אז מחלקים אותו לחלקים ומוציאים אותם — כך בטון פלוס מפרקת מדרגות, קירות, מרפסות וקורות בטון בגוש דן והמרכז.",
    chips: ["באלמנט נושא — רק עם מהנדס", "הבעלים בשטח", "חיתוך נקי ושקט"],
    audience: "קבלני שיפוץ ובנייה, ועדי בית ובעלי נכסים.",
    bullets: [
      "פירוק מדרגות, קירות ואלמנטי בטון",
      "הריסה מבוקרת בלי פגיעה במבנה הקיים",
      "שילוב ניסור וקידוח להפרדה נקייה",
      "מסירת שטח נקי; פינוי הפסולת — לפי הסיכום בהצעה",
    ],
    process: [
      "הערכת האלמנט וגבולות ההריסה",
      "ניסור/קידוח להפרדה מבוקרת",
      "פירוק האלמנט בבטיחות",
      "ניקיון, ופינוי הפסולת לפי הסיכום",
    ],
    metaTitle: "פירוק והריסת אלמנטי בטון — הריסה מבוקרת | בטון פלוס",
    metaDescription:
      "פירוק והריסה מבוקרת של אלמנטי בטון — מדרגות, קירות ותקרות, בפירוק מדוד ומחושב במקום הריסה גורפת, בלי לפגוע במה שנשאר עומד, גם בבניין מאוכלס. חייגו 055-6601006.",
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

/**
 * Relevance-based related services (internal-linking skill §1). Replaces the old
 * `slice(0, 3)` that handed all internal equity to whichever services came first.
 */
export const relatedServices: Record<string, readonly string[]> = {
  "wall-sawing": ["core-drilling", "demolition", "floor-ceiling-sawing"],
  "core-drilling": ["wall-sawing", "floor-ceiling-sawing", "wire-saw"],
  "floor-ceiling-sawing": ["wall-sawing", "wire-saw", "demolition"],
  "wire-saw": ["demolition", "floor-ceiling-sawing", "core-drilling"],
  demolition: ["wire-saw", "wall-sawing", "floor-ceiling-sawing"],
};

/** A contextual in-copy link with a descriptive Hebrew anchor (never "לחצו כאן"). */
export interface ContextLink {
  label: string;
  href: string;
}

/**
 * The depth layer for a service page (content-standards §3). Everything here is trade
 * knowledge written for a B2B-first reader: substrate, equipment thresholds, wet/dry,
 * what's included and excluded, site impact, and when a קונסטרוקטור must sign off.
 *
 * Rule: general trade facts are stated qualitatively; anything that is a claim about
 * THIS business (durations, capacities, prices) is either omitted or marked 🔶 confirm.
 */

/**
 * A run of copy inside a sentence: free text, or a link with a descriptive Hebrew anchor — the
 * shape of the guides' `paragraphLinks` parts (lib/articles/types.ts). An internal href is a
 * built route with its trailing slash (scripts/check-links.mjs fails the build otherwise); a
 * planned page is never linked. Rendered by `components/LinkedText.tsx`.
 */
export type TextPart = string | { text: string; href: string };

/** Copy that may carry links inside its sentences: a plain string, or a list of parts. */
export type RichText = string | readonly TextPart[];

/** One row of the «בקצרה» card under a pillar's answer block (GEO plan §6 A2). */
export interface GlanceRow {
  q: string;
  a: RichText;
}

/** One driver in «מה משפיע על המחיר» (GEO plan §6 A3): an optional bold term, then the sentence. */
export interface PriceDriver {
  term?: string;
  text: RichText;
}

/** «מה לברר לפני שמזמינים …» (GEO plan §6 A4): a service-scoped H2 and its numbered checks. */
export interface BuyerChecks {
  title: string;
  items: readonly { check: string; why: RichText }[];
}

export interface ServiceDepth {
  /** 40–60 words under a question-form h2 — the AEO answer block, rendered first. */
  answer: Faq;
  /**
   * The «בקצרה» card, rendered directly under the answer block (and under its figure): the five
   * fixed questions, answered for this service only. No figure, no duration.
   */
  glance?: readonly GlanceRow[];
  /**
   * Paragraphs after the answer. A paragraph with links inside its sentences is a list of parts
   * (GEO plan §8.6): an existing sentence keeps its words with only the anchor marked, a new
   * sentence is added at the end of its paragraph. Keyed by position when rendered.
   */
  intro: RichText[];
  /** A line under «עבודות נפוצות», for a job that sits under another pillar (GEO plan §6.1 A7). */
  jobsNote?: RichText;
  included: string[];
  excluded: string[];
  /** «מה משפיע על המחיר», after «מה לא כלול» (GEO plan §6 A3) — no figure, ever. */
  priceDrivers?: readonly PriceDriver[];
  /** The closing sentence under the price drivers, linking `/pricing/` with this pillar's anchor (§8.5). */
  priceNote?: RichText;
  method: string;
  siteImpact: string;
  /** A sentence that closes the site-impact paragraph (GEO plan §6.4 A7); `siteImpact` stays plain. */
  siteImpactNote?: RichText;
  structural: string;
  /** «מה לברר לפני שמזמינים …», near the end of the body, before the FAQ (GEO plan §6 A4). */
  buyerChecks?: BuyerChecks;
  faqs: Faq[];
  links: ContextLink[];
  /**
   * Official texts behind a legal sentence on the page (content-standards §6) — rendered by
   * `components/SourcesList.tsx` after the FAQ, dated with the page's `routeUpdated`. Same shape
   * as `Source` in lib/articles/types.ts.
   */
  sources?: readonly { label: string; href: string }[];
}

export const serviceDepth: Record<string, ServiceDepth> = {
  "wall-sawing": {
    answer: {
      q: "איך פותחים פתח בקיר בטון בלי לפגוע במבנה?",
      a: "פתח בקיר בטון נפתח בניסור יהלום לאורך קו מסומן מראש, ולא בשבירה: מסור דיסק יהלום על מסילה חותך את הבטון והזיון יחד בקו ישר ובעומק מבוקר, האלמנט מוצא בחלקים, והקיר מסביב נשאר שלם ללא סדקים וללא רעידות. בקיר נושא, המידות וחיזוק הפתח נקבעים לפי הנחיית קונסטרוקטור לפני החיתוך.",
    },
    // GEO plan §6.1 A2 — approved 2026-11-13. Pricing in trade wording until the owner names his
    // sawing unit (Q2); no duration (Q6).
    glance: [
      {
        q: "מה כולל השירות?",
        a: "סימון הפתח לפי המידות שסוכמו, ניסור היקפי דרך הבטון והזיון, הוצאת האלמנט בחלקים ופתח מוכן למשקוף; פינוי הבטון מהאתר — לפי הסיכום בהצעה.",
      },
      {
        q: "איך מתמחרים?",
        a: "פתח בקיר מתומחר בענף לפי פתח, או לפי מטר חיתוך ועובי הקיר; להצעה לפתח שלכם אנחנו מבקשים תוכנית או תמונה של הקיר.",
      },
      {
        q: "כמה זמן זה לוקח?",
        a: "חיתוך משני צידי הקיר, פינות שמושלמות במסור יד, זיון צפוף ושלבים שהמהנדס קבע מאריכים את הניסור; את משך העבודה בפתח שלכם אומרים בהצעת המחיר, אחרי שרואים את הקיר.",
      },
      {
        q: "מתי צריך מהנדס?",
        a: "מחיצת בטון — אחרי שמהנדס קונסטרוקציה אישר בכתב שאינה נושאת; קיר נושא, מקשיח או חיצוני, וקיר ממ״ד — לפי תוכנית חתומה שלו, ובממ״ד פיקוד העורף מחליט אם פתח מותר בכלל.",
      },
      {
        q: "איפה אנחנו עובדים?",
        a: [
          "בגוש דן והמרכז; ציוד הניסור כבד, ולכן כבר בשיחה הראשונה שואלים על הקומה ועל הגישה — רשימת הערים בעמוד ",
          { text: "אזורי השירות", href: "/service-areas/" },
          ".",
        ],
      },
    ],
    // GEO plan §8.6 — anchors marked inside the existing sentences; not one word changed.
    intro: [
      [
        "פתיחת פתח בקיר בטון היא העבודה הנפוצה ביותר שאנחנו מבצעים: ",
        { text: "פתח לדלת בין חדרים, הרחבת פתח קיים", href: "/services/wall-sawing/door-opening/" },
        ", ",
        { text: "חלון חדש בקיר חיצוני", href: "/services/wall-sawing/window-opening/" },
        ", פתח למזגן או לתעלת מיזוג, ומעבר בין דירה למרפסת. ההבדל בין ניסור יהלום לשבירה בפטישון הוא ההבדל בין פתח בקו ישר ונקי לבין פתח משונן שצריך לתקן אחר כך — ובקיר נושא, ההבדל בין עבודה בטוחה לבין סיכון למבנה.",
      ],
      [
        "לפני שמתחילים אנחנו רוצים לדעת שלושה דברים: מה עובי הקיר ומה יש בתוכו (בטון מזוין, בלוקים, או קיר ממ״ד עבה ומזוין במיוחד), ",
        { text: "האם הקיר נושא או קיר חלוקה", href: "/guides/opening-and-stability/" },
        ", ומה עובר בו — צנרת מים, חשמל, או תעלות. התשובות קובעות את הציוד, את משך העבודה ואת המחיר, ולכן אנחנו מבקשים תכנית או תמונה עוד לפני הצעת המחיר.",
      ],
      "העבודה עצמה מתחילה בסימון מדויק של הפתח על הקיר לפי המידות שסוכמו, ממשיכה בניסור היקפי בעומק מבוקר, ומסתיימת בהוצאת אלמנט הבטון בחלקים וניקיון; פינוי הפסולת מהאתר — לפי הסיכום בהצעת המחיר. קבלן השיפוץ יכול להמשיך מיד למשקוף, לחלון או לחיזוק — בלי שלב של תיקון קצוות.",
    ],
    // GEO plan §6.1 A7 — the job that removes the whole wall lives under the demolition pillar.
    jobsNote: [
      "כשהקיר יורד כולו ולא רק נפתח בו פתח — ",
      { text: "הורדת קיר בטון בדירה", href: "/services/demolition/wall-removal/" },
      ".",
    ],
    included: [
      "סימון הפתח על הקיר לפי המידות המוסכמות ובדיקה מול התכנית",
      "ניסור היקפי ביהלום, כולל דרך הזיון, בקו ישר ובעומק מבוקר",
      "חיתוך האלמנט לחלקים בגודל שניתן להוציא ולפנות בבטחה",
      "איסוף המים והאבק במהלך העבודה",
      "מסירת פתח נקי עם קצוות ישרים, מוכן למשקוף, לחלון או לחיזוק",
    ],
    excluded: [
      "פינוי הבטון שנחתך מהאתר — לא כלול בכל עבודה; נקבע בהצעת המחיר",
      "תכנון קונסטרוקטיבי ואישור מהנדס לפתח בקיר נושא — באחריות המזמין, ואנחנו עובדים לפיו",
      "חיזוק הפתח (קורת פלדה, משקוף מתכת, יציקה משלימה) — מתבצע על ידי הקבלן לפי הנחיית הקונסטרוקטור",
      "הזזת צנרת, חשמל או תעלות שעוברות בקו החיתוך — יש לנתק ולהסיט לפני הגעתנו",
      "טיח, צבע וגמר סביב הפתח החדש",
    ],
    // GEO plan §6.1 A3 — wall-only drivers; the closing anchor is this pillar's own (§8.5).
    priceDrivers: [
      {
        term: "היקף הפתח, עובי הקיר וצפיפות הזיון",
        text: "אורך החתכים סביב הפתח, העומק של כל חתך, ועד כמה הזיון צפוף לאורכם.",
      },
      {
        term: "חיתוך מצד אחד או משני הצדדים",
        text: "כשהקיר עבה מעומק החיתוך של הדיסק, מנסרים גם מהצד השני, וצריך להגיע אליו.",
      },
      {
        term: "הפינות",
        text: "כשמהנדס הקונסטרוקציה לא מתיר שהדיסק יחרוג מהקו, הפינות מושלמות במסור יד.",
      },
      {
        term: "חריץ למשקוף לפני הפתיחה",
        text: "כשהתוכנית מורה על כך, מנסרים קודם חריץ למשקוף, הקבלן מתקין אותו, ורק אחר כך פותחים את הפתח.",
      },
    ],
    priceNote: [
      "גם הקומה והגישה, והבחירה בין מסור על מסילה למסור יד, משנות את ההצעה לפתח בקיר — ראו ",
      { text: "כמה עולה ניסור בטון? ממה מורכב המחיר", href: "/pricing/" },
      ".",
    ],
    method:
      "ברוב פתחי הדלתות והחלונות אנחנו משתמשים במסור קיר יהלום על מסילה: המסילה מקובעת לקיר, הדיסק חותך לאורכה בקו ישר לחלוטין, ועומק החיתוך נשלט במדויק גם כשהקיר עבה ומזוין. מסור יד יהלום משמש לפתחים קטנים, לפינות ולמקומות שבהם אין מקום למסילה. החיתוך רטוב ברוב המקרים — המים מקררים את הדיסק ומונעים אבק כמעט לחלוטין, ואנחנו דואגים לאיסוף המים כדי שלא יזלגו לדירה או לשכנים. חיתוך יבש אפשרי במקרים רגישים, עם שאיבת אבק צמודה. להב יהלום חותך דרך מוטות הזיון בלי מאמץ, ולכן צפיפות הזיון משפיעה על הזמן, לא על איכות הקו.",
    siteImpact:
      "ניסור יהלום שקט בהרבה משבירה בפטישון ואינו יוצר רעידות שמתפשטות במבנה, ולכן מתאים גם לבניין מאוכלס, למשרד פעיל ולעבודה בשעות היום. האבק כמעט ואינו קיים בחיתוך רטוב; מה שצריך לתכנן הוא המים — אנחנו מגנים על הרצפה ואוספים את המים, ובקיר משותף עם שכן מתאמים מראש. כדאי לפנות את החדר משני צידי הקיר, לכסות רהיטים ולנתק חשמל באזור החיתוך. אלמנט הבטון שיוצא כבד, ולכן מתכננים מראש את דרך הפינוי — מעלית, מדרגות או חלון.",
    structural:
      "קיר חלוקה (קיר שאינו נושא) אפשר לפתוח לפי המידות שתרצו. קיר נושא, קיר הקשחה, קיר חיצוני בבניין ישן וקיר ממ״ד — כל פתח בהם הוא שינוי קונסטרוקטיבי, ונדרש קונסטרוקטור שיאשר את המיקום והמידות ויקבע את החיזוק; בקיר ממ״ד פיקוד העורף מחליט אם פתח מותר בכלל. אנחנו לא נפתח פתח בקיר נושא ללא הנחיה כזו, גם אם מבקשים, ונשמח להפנות אתכם למהנדס. החיתוך ביהלום הוא בדיוק מה שמאפשר לבצע את הפתח שהמהנדס תכנן בלי לפגוע בשאר הקיר.",
    // GEO plan §6.1 A4. Its closing line points to a planned guide (7.2) and ships with it.
    buyerChecks: {
      title: "מה לברר לפני שמזמינים ניסור של פתח בקיר בטון",
      items: [
        {
          check: "לפי איזו מידה מנסרים?",
          why: "מידת הדלת או החלון אינה מידת הפתח בקיר: הספק נותן מידת פתח בנייה, ופתח צר מדי מחייב חיתוך נוסף, ורחב מדי — מילוי. אנחנו מנסרים לפי מידות בכתב, ומבקשים אותן לפני שקובעים יום ניסור.",
        },
        {
          check: "מי קבע אם הקיר נושא, ומה יחזיק את הקיר מעל הפתח?",
          why: [
            "את זה מכריע מהנדס קונסטרוקציה, לא המנסר ולא הקבלן; בקיר נושא התוכנית מגדירה את המשקוף או קורת הפלדה ואת סדר הביצוע. אנחנו לא מנסרים בקיר נושא או בקיר הקשחה בלי תוכנית חתומה, גם כשרק מרחיבים פתח קיים. מה המהנדס צריך לקבל מכם כדי לקבוע את המשקוף — ב",
            { text: "מדריך אישור קונסטרוקטור לפתיחת פתח", href: "/guides/engineer-approval/" },
            ".",
          ],
        },
        {
          check: "מה עובר בקו החיתוך?",
          why: "צנרת ושרוולי חשמל עוברים לעיתים בקו הפתח, ולצד פתח דלת נמצא לעיתים גם מפסק תאורה; את כולם צריך לברר לפני החיתוך, מהתוכניות או מסימני הקיר. אנחנו לא חותכים דרך קווים פעילים: חשמלאי ואינסטלטור מנתקים ומסיטים לפני הגעתנו.",
        },
        {
          check: "איך יושלמו הפינות של הפתח?",
          why: "דיסק עגול שחותך את מלוא העובי חורג מעט מהקו בפינות: לתוך הקיר שמסביב לפתח, ובפתח דלת — בפינות התחתונות גם לתוך פלטת הרצפה. מהנדס הקונסטרוקציה קובע אם החריגה מותרת, וכשהחריגה אסורה, אנחנו עוצרים לפני הפינה ומשלימים במסור יד.",
        },
        {
          check: "לאן יתנקזו המים, ובאיזו דרך ייצא הגוש?",
          why: "החיתוך רטוב ברוב המקרים, וגוש הבטון כבד. לפני יום הניסור אנחנו בודקים איפה נקודת המים ולאן המים יתנקזו, ומתכננים את דרך ההוצאה — מעלית, מדרגות או חלון; פינוי הבטון מהאתר נקבע בהצעת המחיר.",
        },
      ],
    },
    faqs: [
      {
        q: "האם אפשר לפתוח פתח בקיר בטון בדירה שגרים בה?",
        a: "כן. ניסור יהלום שקט יחסית, בלי רעידות וכמעט בלי אבק, ולכן מתאים לבית מאוכלס. צריך לפנות את אזור העבודה משני צידי הקיר ולכסות רהיטים, ואנחנו אוספים את המים ומוציאים את הבטון מהחדר בחלקים; פינוי הבטון מהאתר נקבע בהצעת המחיר.",
      },
      {
        q: "איך יודעים אם הקיר נושא?",
        a: "לפי תכניות הבניין, לפי עובי הקיר ומיקומו, ובסופו של דבר לפי קונסטרוקטור. קירות חיצוניים, קירות ממ״ד וקירות עבים במרכז הבניין הם חשודים כנושאים. כשיש ספק, מהנדס מכריע — ולא אנחנו ולא הקבלן.",
      },
      {
        q: "מה קורה אם יש צנרת או חשמל בתוך הקיר?",
        a: "זה צריך להתברר לפני החיתוך, מהתכניות או מסימני הקיר. צנרת וחשמל שעוברים בקו הפתח מנותקים ומוסטים על ידי בעלי המקצוע המתאימים לפני הגעתנו; אנחנו לא חותכים דרך קווים פעילים.",
      },
      {
        q: "האם הקצוות של הפתח ישרים מספיק למשקוף?",
        a: "כן, זה היתרון המרכזי של ניסור במסילה: הקו ישר לאורך כל העומק, בלי השיננות של פטישון. הקבלן יכול להתקין משקוף, חלון או קורת חיזוק ישירות על קצה החיתוך.",
      },
      // GEO plan §6.1 A6 — two new pairs; they join the page's FAQPage.
      {
        q: "מה קורה לברזל הזיון בשטח הפתח?",
        a: "המוטות שעוברים בשטח הפתח נחתכים יחד עם הבטון ויוצאים עם הגוש; להב היהלום עובר בהם בקו ישר, וצפיפות הזיון משפיעה על הזמן ולא על איכות הקו. בקיר נושא, מהנדס הקונסטרוקציה לוקח את המוטות החתוכים בחשבון בתוכנית, והמשקוף או החיזוק סביב הפתח מקבל את התפקיד שמילאו המוטות שנחתכו.",
      },
      {
        q: "מה עושים כשהקיר עבה מעומק החיתוך של הדיסק?",
        a: "חותכים משני צידי הקיר, ולכן צריך גישה גם לצד השני: בקיר פנימי מהחדר הסמוך, ובקיר חיצוני ממרפסת, מפיגום או מבמת הרמה — ואת אספקתם מתאמים מראש. כשגם חיתוך משני הצדדים לא מגיע לכל העובי, עוברים לניסור בכבל יהלום, שאין לו מגבלת עומק; בקיר נושא — רק לפי תוכנית של מהנדס קונסטרוקציה, כמו כל פתח בו.",
      },
    ],
    links: [
      { label: "קידוח ליבות למעברי צנרת וחשמל בקיר", href: "/services/core-drilling/" },
      { label: "הריסה מבוקרת של קירות ואלמנטי בטון", href: "/services/demolition/" },
      { label: "ממה מורכב המחיר של ניסור וקידוח בטון", href: "/pricing/" },
      // GEO plan §6.1 A7 — a round AC passage is drilled, not sawn.
      { label: "קידוח בטון למזגן", href: "/services/core-drilling/air-conditioner/" },
    ],
  },

  "core-drilling": {
    answer: {
      q: "מהו קידוח יהלום ומתי צריך אותו?",
      a: "קידוח יהלום (קידוח ליבות) הוא קידוח חור עגול מדויק בבטון בעזרת מקדח כוס עם שיניים יהלום, שמוציא ליבת בטון שלמה ומשאיר חור חלק בקוטר המבוקש. צריכים אותו לכל מעבר דרך קיר, רצפה או תקרה: צנרת מים וביוב, חשמל ותקשורת, תעלות מיזוג ואוורור, וגם לדגימות בטון לבדיקה.",
    },
    // GEO plan §6.2 A2 — approved 2026-11-13; no multi-hole discount (Q2), no duration (Q6). A
    // getter, so the city count is read from `serviceAreas` (declared further down this module)
    // when a page renders, not while the module is still initialising.
    get glance(): readonly GlanceRow[] {
      return [
        {
          q: "מה כולל השירות?",
          a: "סימון הנקודה, עיגון מעמד הקידוח, קידוח דרך הבטון והזיון והוצאת הליבה, ואיסוף המים והבוצה; השחלת הצנרת והאיטום — בידי האינסטלטור, החשמלאי או קבלן המיזוג.",
        },
        {
          q: "איך מתמחרים?",
          a: "מחיר לכל קידוח, ללא מינימום הזמנה — גם לקידוח בודד. המחיר של כל חור תלוי בקוטר, בעובי הבטון ובזיון בנקודה ובגישה.",
        },
        {
          q: "כמה זמן זה לוקח?",
          a: "שיטת הקידוח, רטוב או יבש, ומספר החורים משפיעים על משך העבודה, וכך גם הקוטר, עובי הבטון והזיון בכל נקודה. הערכת זמן לכל הנקודות יחד מקבלים עם ההצעה.",
        },
        {
          q: "מתי צריך מהנדס?",
          a: "בקיר נושא, בקיר הקשחה, בקורה, בעמוד ובקיר ממ״ד, בחורים צפופים או גדולים וכשיש ספק — רק בהנחיית מהנדס קונסטרוקציה; במחיצת בטון — אחרי אישור בכתב שאינה נושאת. בקיר ממ״ד חלים גם כללי פיקוד העורף.",
        },
        {
          q: "איפה אנחנו עובדים?",
          a: [
            `בגוש דן והמרכז — ${serviceAreas.length} ערים; הרשימה המלאה בעמוד `,
            { text: "אזורי השירות", href: "/service-areas/" },
            ". בדירה מאוכלסת השכנים שומעים את הקידוח, ולכן את השעות מתאמים איתם מראש.",
          ],
        },
      ];
    },
    // GEO plan §8.6 — one new sentence closes paragraphs 2 and 3; the existing words are unchanged.
    intro: [
      "כמעט כל עבודת אינסטלציה, חשמל או מיזוג בבניין בטון מגיעה לרגע שבו צריך לעבור דרך הבטון. מקדחה רגילה לא תעשה את זה בקוטר שצריך, ופטישון ישאיר חור גדול ומשונן שצריך לסתום. קידוח ליבה נותן בדיוק את הקוטר הנדרש, במיקום הנדרש, עם דופן חלקה שצינור או שרוול נכנסים אליה בצורה מושלמת.",
      [
        "הקדחים שלנו מכסים טווח קטרים רחב: מקטרים קטנים למעבר צינור בודד או כבל, דרך קטרים בינוניים לביוב ולמים, ועד קטרים גדולים למעבר תעלת מיזוג או אוורור. קודחים בקירות, ברצפות ובתקרות, אופקית ואנכית, ובמידת הצורך גם בזווית — למשל לניקוז בשיפוע. הקוטר משפיע גם על השיטה: חורים בקוטר גדול בבטון מזוין נקדחים לרוב בקידוח רטוב — ההשוואה במדריך ",
        { text: "קידוח יבש או רטוב", href: "/guides/wet-vs-dry-drilling/" },
        ".",
      ],
      [
        "הדבר החשוב ביותר לפני הקידוח הוא לדעת מה נמצא בתוך הבטון ומעבר לו: זיון צפוף, כבלי דריכה בתקרות דרוכות, צנרת קיימת או חשמל. אנחנו עוברים על התכניות ומסמנים כל נקודת קידוח מראש, ובמקומות רגישים ממליצים על סריקה לפני העבודה. באלמנט נושא גם חור קטן יכול לפגוע במוט זיון שנושא עומס — ההסבר במדריך ",
        {
          text: "האם פתיחת פתח בקיר בטון פוגעת ביציבות המבנה",
          href: "/guides/opening-and-stability/",
        },
        ". בקיר ממ״ד קיים פיקוד העורף קובע מה מותר, והכללים במדריך ",
        { text: "האם מותר לקדוח בקיר ממ״ד", href: "/guides/mamad-drilling/" },
        ".",
      ],
    ],
    included: [
      "סימון נקודות הקידוח לפי התכנית ואימות מול המזמין",
      "קיבוע מעמד הקידוח לקיר או לרצפה ובקרת זווית — אנכי, אופקי או בשיפוע מבוקש",
      "קידוח ליבה בקוטר המבוקש דרך הבטון והזיון, והוצאת הליבה",
      "איסוף מי הקידוח והאבק",
      "חור נקי בדופן חלקה, מוכן להשחלת צנרת או שרוול",
    ],
    excluded: [
      "פינוי הבטון שנחתך מהאתר — לא כלול בכל עבודה; נקבע בהצעת המחיר",
      "סריקת הבטון לאיתור זיון, כבלי דריכה או צנרת סמויה — מומלצת במקומות רגישים ומוזמנת בנפרד",
      "השחלת הצינור, איטום המעבר ואיטום אש — על ידי האינסטלטור, החשמלאי או קבלן המיזוג",
      "קידוח בתקרה דרוכה ללא תכנית וללא אישור מהנדס — לא מבוצע",
    ],
    // GEO plan §6.2 A3 — drilling-only drivers; the closing sentence is the pillar's first
    // `/pricing/` link, with its §8.5 anchor.
    priceDrivers: [
      { text: "קוטר הכוס — נגזר ממה שעובר בחור: צינור, כבל, תעלת מיזוג או שרוול." },
      {
        text: "קידוח בבטון מזוין עבה — בקיר ממ״ד, למשל, הקידוח איטי יותר מאשר במחיצה, כי העובי וצפיפות הזיון בנקודה גדולים יותר.",
      },
      {
        text: "כיוון הקידוח והצד השני — אופקי בקיר, אנכי ברצפה או בתקרה, או בשיפוע לניקוז — וההגנה על החזית או על הקומה שמתחת.",
      },
      { text: "רטוב או יבש — מקור מים ואיסוף הבוצה, או שאיבת אבק צמודה כשמים בחדר אסורים." },
    ],
    priceNote: [
      "מחיר לכל קידוח, ללא מינימום הזמנה — גם לקידוח בודד. מה עוד נכנס להצעה, למשל פינוי הבטון מהאתר — בעמוד ",
      { text: "ממה מורכב המחיר של ניסור וקידוח בטון", href: "/pricing/" },
      ".",
    ],
    method:
      "מקדח הכוס מקובע למעמד שמעוגן לבטון, כך שהקידוח ישר לחלוטין גם בקוטר גדול ובעומק רב, והליבה יוצאת כחתיכה אחת. ברוב העבודות הקידוח רטוב: המים מקררים את היהלום, שוטפים את הבטון הטחון ומונעים אבק. כשקודחים ברצפה, המים עלולים לזלוג לקומה שמתחת — לכן אנחנו אוטמים ואוספים, ומתאמים עם השכן מלמטה כשצריך. קידוח יבש עם שאיבת אבק אפשרי לחללים רגישים כמו משרדים מאוישים, חדרי שרתים ומרפאות. דרך מוטות זיון היהלום עובר ללא בעיה; דרך כבל דריכה — לעולם לא, ולכן בתקרות דרוכות קודחים רק לפי תכנית הכבלים.",
    siteImpact:
      "קידוח ליבה הוא מהעבודות השקטות ביותר בבטון: אין הלימות, אין רעידות, והרעש דומה למכונה חשמלית רגילה. בקידוח רטוב אין כמעט אבק, והנושא העיקרי הוא ניהול המים — הגנה על הרצפה, איסוף, ותיאום עם מי שנמצא מתחת. הליבה שיוצאת יכולה להיות כבדה בקטרים גדולים, ואנחנו מוציאים אותה מהקיר בשליטה; פינוי הפסולת מהאתר נקבע בהצעת המחיר. הקידוח נשמע גם בדירות הסמוכות, ולכן בבניין מאוכלס עובדים בשעות המותרות לעבודה רועשת ומעדכנים את השכנים מראש.",
    // Q13 ✅ owner 2026-10-27: an engineer before every hole in a ממ״ד wall (business-facts §K).
    structural:
      "חור בודד בקוטר קטן במחיצה שאינה נושאת לרוב אינו משפיע על המבנה, ובמחיצת בטון קודחים אחרי אישור בכתב שהיא אינה נושאת. בקיר נושא, בקיר הקשחה, בקורה, בעמוד ובקיר ממ״ד, וכשיש ספק — וגם בריבוי חורים קרובים ובקטרים גדולים — קודחים רק לפי הנחיה של מהנדס קונסטרוקציה, שקובע אם מותר, היכן, באיזה קוטר ומה המרחק המינימלי בין החורים; בקיר ממ״ד חלים גם כללי פיקוד העורף. בתקרה דרוכה לא נקדח בלי תכנית כבלים ובלי אישור מהנדס.",
    // GEO plan §6.2 A4. Its closing line points to a planned guide (7.2) and ships with it.
    buyerChecks: {
      title: "מה לברר לפני שמזמינים קידוח בטון ביהלום",
      items: [
        {
          check: "מה יעבור בחור, ומי קובע את הקוטר?",
          why: "חור צר מדי עלול לחייב מתאם או קידוח שני. את הקוטר קובע מי שמשחיל את הצנרת, הכבל או התעלה; אנחנו בוחרים את כוס הקידוח לפי המידה שהוא מסר, וכשאין מידה — לפי מה שיעבור בחור, כולל מרווח לשרוול ולאיטום.",
        },
        {
          check: "מה עובר בתוך הבטון בנקודה?",
          why: "כוס היהלום חותכת כל מה שבדרכה: צינור מים, כבל חשמל, מוט זיון. אנחנו עוברים על התוכניות ומסמנים כל נקודה מראש, ובמקומות רגישים ממליצים על סריקה, שמוזמנת בנפרד.",
        },
        {
          check: "האם האלמנט נושא — ואם זו תקרה, האם היא דרוכה?",
          why: [
            "בקיר נושא, בקיר הקשחה, בקורה, בעמוד ובקיר ממ״ד, בחורים צפופים ובקטרים גדולים, וכשיש ספק אם האלמנט נושא, מהנדס קונסטרוקציה קובע אם מותר, היכן, באיזה קוטר ובאיזה מרווח. בקיר ממ״ד חלים גם כללי פיקוד העורף, ובכל ספק פיקוד העורף מחליט. אנחנו קודחים באלמנט כזה רק לפי הנחיית המהנדס, ובתקרה דרוכה לא קודחים בלי תוכנית כבלים ובלי אישור מהנדס. מה הקונסטרוקטור מאשר, ובאילו מצבים האישור הוא חובה — במדריך ",
            // The guide's title, used whole as the anchor (the title itself stays frozen on its page).
            { text: "מתי צריך אישור קונסטרוקטור לפתיחת פתח?", href: "/guides/engineer-approval/" },
          ],
        },
        {
          check: "רטוב או יבש, ולאן יגיעו המים והרעש?",
          why: [
            "בקידוח רטוב המים מקררים את היהלום ומונעים אבק, אבל עלולים לזלוג לקומה שמתחת, וכל קידוח נשמע בדירות הסמוכות. ברוב העבודות אנחנו קודחים רטוב, מגינים על הרצפה ואוספים את הבוצה, מתאמים עם השכן מלמטה כשקודחים ברצפה, ובבניין מאוכלס קודחים בשעות שבהן מותרת עבודה רועשת. ההשוואה — במדריך ",
            {
              text: "קידוח יבש או רטוב — מה ההבדל ומה צריך להכין?",
              href: "/guides/wet-vs-dry-drilling/",
            },
          ],
        },
        {
          check: "מה כלול בהצעה, ומה נשאר לבעלי המקצוע?",
          why: "כשהחלוקה כתובה בהצעה, כל בעל מקצוע יודע מראש מה עליו: מי משחיל, מי אוטם ומי מפנה את הבטון. אצלנו השחלת הצינור, איטום המעבר ואיטום האש הם בידי האינסטלטור, החשמלאי או קבלן המיזוג; פינוי הבטון מהאתר אינו כלול בכל עבודה, והוא נקבע בהצעת המחיר.",
        },
      ],
    },
    faqs: [
      {
        q: "באיזה קטרים אפשר לקדוח?",
        a: "מקטרים קטנים למעבר כבל או צינור בודד ועד קטרים גדולים למעברי תעלות מיזוג ואוורור. אמרו לנו מה צריך לעבור בחור ואנחנו נתאים את קוטר הקידוח, כולל מרווח לשרוול ולאיטום.",
      },
      {
        q: "קידוח רטוב או יבש — מה עדיף?",
        a: "רטוב הוא ברירת המחדל: מהיר יותר, מאריך את חיי המקדח וכמעט ללא אבק. יבש נבחר כשמים הם הבעיה — משרד מאויש, חדר שרתים, קומה שאי אפשר להגן עליה מזליגה — ואז עובדים עם שאיבת אבק צמודה.",
      },
      {
        q: "האם אפשר לקדוח בתקרה?",
        a: "כן, אנכית מלמעלה או מלמטה. בתקרה רגילה מוודאים מה יש מעליה ומתחתיה ומגנים מפני מים. בתקרה דרוכה קודחים רק לפי תכנית כבלי הדריכה ובאישור מהנדס — פגיעה בכבל דרוך מסוכנת ואסורה.",
      },
      {
        q: "כמה חורים אפשר לקדוח קרוב אחד לשני?",
        a: "בקיר חלוקה — כמעט ללא הגבלה. באלמנט נושא, המרחק בין החורים וקוטרם נקבעים על ידי קונסטרוקטור, כי שורה של חורים צפופים מחלישה את החתך. שלחו לנו את התכנית ונגיד מה דורש אישור.",
      },
      // GEO plan §6.2 A6 — two new pairs; they join the page's FAQPage.
      {
        q: "מה צריך להכין לפני קידוח בקיר או בתקרה?",
        a: "לדעת מה יעבור בחור ובאיזה קוטר, לסמן את הנקודה משני צידי הקיר או התקרה, לפנות רהיטים מהסביבה ולוודא מקור מים קרוב; חשמל במקום — לפי מה שהעבודה דורשת, כפי שנסכם מראש. בבניין מאוכלס מתאמים שעות עם השכנים, ובאלמנט נושא — הנחיית מהנדס קונסטרוקציה ביד.",
      },
      {
        q: "יש מינימום הזמנה לקידוח?",
        a: "לא. אנחנו מתמחרים קידוח לפי חור: מחיר לכל קידוח, ללא מינימום הזמנה — גם לקידוח בודד. למשל: חור אחד למזגן, למייבש או לקולט אדים. המחיר של כל חור תלוי בקוטר, בעובי הבטון ובזיון בנקודה ובגישה, ונקבע בהצעת מחיר אחרי שרואים את הקיר ואת המידות.",
      },
    ],
    links: [
      { label: "ניסור קירות בטון ופתיחת פתחים מלבניים", href: "/services/wall-sawing/" },
      { label: "ניסור רצפות ותקרות בטון לפתחים גדולים", href: "/services/floor-ceiling-sawing/" },
      { label: "שאלות נפוצות על ניסור וקידוח בטון", href: "/faq/" },
    ],
  },

  "floor-ceiling-sawing": {
    answer: {
      q: "איך פותחים פתח ברצפת בטון או בתקרה?",
      a: "פתח ברצפה או בתקרה נפתח בניסור יהלום לאורך קו מסומן, עם מסור רצפה או מסור קיר על מסילה, בעומק מבוקר דרך כל עובי הפלטה. החלק המנוסר נתמך ומורד בצורה מבוקרת לקומה מתחת ולא נופל, והמים והפסולת נאספים. בכל פתח בתקרה נושאת המידות והחיזוק נקבעים מראש על ידי קונסטרוקטור.",
    },
    // GEO plan §6.3 A2 — approved 2026-11-13; pricing in trade wording (Q2), no duration (Q6). A
    // getter, so the city count is read from `serviceAreas` (declared further down this module)
    // when a page renders, not while the module is still initialising.
    get glance(): readonly GlanceRow[] {
      return [
        {
          q: "מה כולל השירות?",
          a: "בדיקת סוג הפלטה מול התוכניות, סימון וגידור בשתי הקומות, ניסור יהלום דרך כל העובי, חיתוך לחלקים והורדתם בשליטה לקומה שמתחת; פינוי הבטון מהאתר — לפי הסיכום בהצעה.",
        },
        {
          q: "איך מתמחרים?",
          a: "הגישה לשתי הקומות היא חלק מהמחיר: בענף נהוג לתמחר ניסור פלטה לפי מטר חיתוך ועובי הפלטה.",
        },
        {
          q: "כמה זמן זה לוקח?",
          a: "מספר החלקים שמורידים וחיזוק שהמהנדס דורש לפני החיתוך קובעים את משך העבודה, יחד עם עובי הפלטה, הזיון וגודל הפתח; את הערכת הזמן נותנים עם הצעת המחיר.",
        },
        {
          q: "מתי צריך מהנדס?",
          a: "תמיד: כל פתח ברצפה או בתקרה הוא שינוי באלמנט נושא, וקונסטרוקטור קובע מיקום, מידות, חיזוק וסדר עבודה; בתקרה דרוכה אין חיתוך בלי תוכנית כבלי הדריכה ואישור מהנדס.",
        },
        {
          q: "איפה אנחנו עובדים?",
          a: [
            `בגוש דן והמרכז, ב-${serviceAreas.length} ערים — ובעבודה על פלטה מה שמשנה בין אתר לאתר הוא הגישה לציוד ולשתי הקומות; הרשימה המלאה בעמוד `,
            // The one pillar that uses this anchor (the GEO plan's Appendix B anchor table).
            { text: "ניסור בטון במרכז", href: "/service-areas/" },
            ".",
          ],
        },
      ];
    },
    // GEO plan §8.6 — one new sentence closes paragraph 1, two close paragraph 3; the existing
    // words are unchanged («קידוח ליבה» in paragraph 1 stays plain: a trade word).
    intro: [
      [
        "פתחים ברצפות ובתקרות הם העבודה הרגישה ביותר בניסור בטון, כי פלטת בטון היא תמיד אלמנט נושא — היא מחזיקה את עצמה, את מה שעליה, ולעיתים גם קירות וקומות. הסיבות הנפוצות לפתוח אותה: גרם מדרגות פנימי בין שתי קומות, פיר למעלית או למערכות, פתח שירות לציוד, הרחבת חלל כפול-גובה, ופתחים לצנרת ותעלות גדולות שקידוח ליבה לא מכסה. מעבר עגול לצנרת, לחשמל או למיזוג, גם ברצפה או בתקרה, נקדח ב",
        { text: "קידוח בטון ביהלום", href: "/services/core-drilling/" },
        ".",
      ],
      "לפני שנוגעים בפלטה צריך להבין ממה היא עשויה: תקרת בטון יצוקה, תקרת צלעות עם בלוקים, תקרה טרומית, או תקרה דרוכה עם כבלים במתיחה. כל סוג נחתך אחרת, ותקרה דרוכה היא מקרה מיוחד שבו חיתוך כבל דריכה מסוכן — שם עובדים רק לפי תכנית הכבלים ובאישור מהנדס.",
      [
        "התכנון של מה שקורה לחתיכה המנוסרת חשוב לא פחות מהחיתוך עצמו. פלטת בטון שנחתכת לא אמורה ליפול: אנחנו חותכים בשלבים, תומכים מלמטה או תולים מלמעלה, ומורידים את החלקים בצורה מבוקרת. זה מה שמבדיל ניסור תקרה מקצועי מפטישון. ההשוואה בין ניסור תקרה לשבירה בפטישון, גם לפתח למדרגות או לפיר, מפורטת במדריך ",
        { text: "ניסור בטון או הריסה", href: "/guides/sawing-vs-demolition/" },
        ". וכשהמהנדס דורש תמיכה זמנית או חיזוק לפתח בפלטה, העבודה מתקדמת בסדר שהתוכנית קובעת — ההסבר במדריך ",
        { text: "מתי צריך אישור קונסטרוקטור", href: "/guides/engineer-approval/" },
        ".",
      ],
    ],
    included: [
      "בדיקת סוג הפלטה, העובי והזיון מול התכניות לפני העבודה",
      "סימון הפתח וגידור אזור העבודה בקומה שמעל ובקומה שמתחת",
      "ניסור יהלום היקפי בעומק מבוקר דרך כל עובי הפלטה",
      "חיתוך החלק המנוסר לחלקים, תמיכה והורדה מבוקרת — בלי נפילה חופשית",
      "איסוף מים ואבק בשתי הקומות",
    ],
    excluded: [
      "פינוי הבטון שנחתך מהאתר — לא כלול בכל עבודה; נקבע בהצעת המחיר",
      "תכנון הפתח, חישוב החיזוק (קורות שפה, חיזוק פלדה) ואישור — על ידי קונסטרוקטור מטעם המזמין",
      "התקנת קורות החיזוק, המדרגות או המעקה בפתח החדש — על ידי הקבלן לפי התכנית",
      "ניסור תקרה דרוכה ללא תכנית כבלי דריכה — לא מבוצע",
      "הסטת צנרת, חשמל ותעלות שעוברות בתוך הפלטה או צמוד אליה מלמטה",
    ],
    // GEO plan §6.3 A3 — slab-only drivers; the closing sentence is the pillar's first
    // `/pricing/` link, with its §8.5 anchor.
    priceDrivers: [
      {
        term: "עובי הפלטה וסוגה",
        text: [
          "פלטה יצוקה, תקרת צלעות ותקרה טרומית נחתכות אחרת, ובפלטה עבה מאוד, או בחתך שהדיסק לא מגיע אליו, עוברים ל",
          { text: "ניסור בכבל יהלום", href: "/services/wire-saw/" },
          ".",
        ],
      },
      {
        term: "החלקים שמורידים",
        text: "לכמה חלקים מחלקים את הפתח, אם התמיכה עומדת מלמטה או שהחלקים נתלים מלמעלה, והאם נדרשת הנפה.",
      },
      {
        term: "שתי קומות במקום אחת",
        text: "גידור, הגנה מפני מים וגישה לציוד גם בקומה שמתחת, ותיאום עם מי שנמצא בה.",
      },
      {
        term: "חיזוק לפני חיתוך הפלטה",
        text: "כשהמהנדס דורש להתקין חיזוק לפני החיתוך, או תמיכה זמנית, העבודה מתבצעת בשלבים, והניסור נעשה בשלב שהתוכנית קובעת.",
      },
    ],
    priceNote: [
      "איך נהוג לתמחר ניסור פלטה בענף, ו",
      { text: "מה כלול במחיר ומה מתומחר בנפרד", href: "/pricing/" },
      " — בעמוד העלויות.",
    ],
    method:
      "לרצפות אנחנו משתמשים במסור רצפה — מכונה על גלגלים עם דיסק יהלום גדול שחותך בקו ישר ובעומק מבוקר — ולתקרות במסור קיר על מסילה שמקובעת לתקרה מלמטה או לרצפה מלמעלה. כשהפלטה עבה מאוד או כשצריך חתך שדיסק לא מגיע אליו, עוברים לניסור בכבל יהלום. החיתוך רטוב, ולכן הגנה מפני מים בקומה מתחת היא חלק מהעבודה: כיסוי, איסוף, ותיאום עם מי שנמצא שם. בתקרות צלעות מזהים את הצלעות ומתכננים את קו החיתוך כך שהחיזוק ייצא נכון.",
    siteImpact:
      "העבודה מתבצעת בשתי קומות בו-זמנית, ולכן צריך לפנות ולגדר גם את הקומה שמתחת — בבניין משותף זה תיאום עם שכן. רעש הניסור נמוך משמעותית מפטישון ואין רעידות, אבל המים והכובד של החלקים המנוסרים דורשים תכנון: דרך פינוי, ולעיתים הנפה. באתר בנייה פעיל משתלבים בלוח הזמנים של הקבלן ובדרישות הבטיחות של האתר.",
    structural:
      "כל פתח בפלטת רצפה או תקרה הוא שינוי באלמנט נושא. לפני שנחתוך, קונסטרוקטור קובע את מיקום הפתח ומידותיו, את החיזוק הנדרש סביבו, ואת סדר העבודה — לעיתים מתקינים חיזוק לפני החיתוך ולא אחריו. אנחנו מבצעים בדיוק לפי ההנחיה, ולא פותחים פתח בפלטה על סמך בקשה בלבד. בתקרה דרוכה נוסף לכך איתור כבלי הדריכה לפי תכנית.",
    // GEO plan §6.3 A4. Its closing line points to a planned guide (7.2) and ships with it.
    buyerChecks: {
      title: "מה לברר לפני שמזמינים פתח ברצפה או בתקרה",
      items: [
        {
          check: "יש תוכנית חתומה של קונסטרוקטור, ומה היא קובעת לגבי החיזוק סביב הפתח?",
          why: [
            "פלטת בטון היא תמיד אלמנט נושא, ולעיתים החיזוק מותקן לפני החיתוך ולא אחריו. אנחנו לא פותחים פתח בפלטה על סמך בקשה בלבד: מסמנים לפי התוכנית ומנסרים בשלב שהיא קובעת. למה פתח בתקרה או ברצפה מחייב תוכנית חיזוק, ומה התוכנית כוללת — במדריך ",
            { text: "מתי צריך אישור קונסטרוקטור", href: "/guides/engineer-approval/" },
            ".",
          ],
        },
        {
          check: "איך החלק המנוסר נתמך, ואיך הוא יוצא?",
          why: "החלק שנחתך מהפלטה אסור שייפול, והחלקים כבדים. שאלו אם התמיכה תעמוד מלמטה או שהחלקים ייתלו מלמעלה, לאיזה גודל יחולקו ובאיזו דרך יפונו מהבניין. אנחנו חותכים בשלבים, תומכים או תולים, מורידים בשליטה, ומתכננים את דרך הפינוי לפני שמתחילים.",
        },
        {
          check: "איזו פלטה זו?",
          why: "תקרה יצוקה, תקרת צלעות עם בלוקים ותקרה טרומית נחתכות אחרת, ובתקרת צלעות קו החיתוך מתוכנן לפי הצלעות; בתקרה דרוכה עוברים כבלי פלדה במתיחה גבוהה, ופגיעה בכבל דרוך מסוכנת. אנחנו בודקים את סוג הפלטה, העובי והזיון מול התוכניות לפני העבודה; בתקרה דרוכה אין חיתוך בלי תוכנית כבלי הדריכה ואישור מהנדס.",
        },
        {
          check: "מה ייעשה בקומה שמתחת?",
          why: [
            "הניסור רטוב והעבודה מתבצעת בשתי קומות בו-זמנית, ולכן גם החלל שמתחת צריך להיות פנוי, מגודר ומוגן ממים. אנחנו מכסים ואוספים את המים בשתי הקומות ומתאמים עם הדייר מלמטה; בבניין מגורים מתאמים גם את שעות העבודה, לפי הכללים שבמדריך ",
            { text: "עד איזו שעה מותר לקדוח ולנסר בטון", href: "/guides/noise-hours/" },
            ".",
          ],
        },
        {
          check: "מי מגדר את הפתח מהמסירה ועד שהמעקה מותקן?",
          why: "מהרגע שהפלטה נחתכת ועד שהמעקה מותקן, יש בקומה העליונה פתח שאפשר ליפול דרכו. קורות החיזוק, המדרגות והמעקה אינם חלק מהניסור, והקבלן מתקין אותם לפי התוכנית. אנחנו מגדרים את אזור העבודה בשתי הקומות בזמן הניסור; את השמירה על הפתח מהמסירה והלאה כדאי לסכם מראש עם הקבלן, ולכתוב בהצעה מי עושה זאת.",
        },
      ],
    },
    faqs: [
      {
        q: "אפשר לפתוח גרם מדרגות פנימי בדירה קיימת?",
        a: "כן, זו עבודה נפוצה בחיבור שתי דירות או בבניית גלריה. קונסטרוקטור מתכנן את הפתח והחיזוק, אנחנו מנסרים את הפתח בדיוק לפי התכנית ומורידים את החלק בצורה מבוקרת, והקבלן ממשיך למדרגות.",
      },
      {
        q: "מה ההבדל בין תקרה רגילה לתקרה דרוכה?",
        a: "בתקרה דרוכה עוברים כבלי פלדה במתיחה גבוהה. חיתוך כבל כזה מסוכן ופוגע בתקרה כולה. לכן בתקרה דרוכה חותכים רק לפי תכנית הכבלים המדויקת ובאישור מהנדס, ולעיתים אחרי סריקה לאימות מיקומם.",
      },
      {
        q: "מה קורה עם החתיכה שנחתכת מהתקרה?",
        a: "היא לא נופלת. חותכים בשלבים לחלקים בגודל שניתן לשלוט בו, תומכים או תולים אותם, ומורידים בצורה מבוקרת. דרך הפינוי של החלקים מתוכננת לפני שמתחילים.",
      },
      {
        q: "האם המים מהניסור יזלגו לקומה שמתחת?",
        a: "אם לא מתכוננים — כן. לכן אנחנו מכסים ואוספים בשתי הקומות, מתאמים עם הדייר מלמטה, ובמקרים רגישים עוברים לחיתוך יבש עם שאיבת אבק.",
      },
      // GEO plan §6.3 A6 — two new pairs; they join the page's FAQPage. The permit pair is a
      // legal sentence, so the page lists its official texts (`sources`, below).
      {
        q: "האם פתח ברצפה או בתקרה טעון היתר בנייה?",
        a: "ככלל כן. פלטת רצפה או תקרה היא חלק משלד הבניין, ולפי סעיף 145(א)(2) לחוק התכנון והבנייה, שינוי שפוגע בשלד אינו ״שינוי פנימי בדירה״ הפטור מהיתר. לכן פתח בפלטה טעון היתר בנייה, אלא אם חל עליו פטור, ועל ההיתר מחליטה הוועדה המקומית לתכנון ולבנייה. בבית משותף נדרשת גם ההסכמה שהתקנון דורש. אנחנו מנסרים לפי התוכנית החתומה והאישורים שהמזמין מביא.",
      },
      {
        q: "מה צריך להכין בקומה שמתחת לפני הניסור?",
        a: "גישה לחלל שמתחת לפתח לאורך כל העבודה: לשם מורדים החלקים המנוסרים, שם נאספים המים, ולעיתים שם עומדות התמיכות. מפנים את החלל ומכסים את מה שנשאר בו, ובעלי המקצוע מטעמכם מסיטים מראש צנרת, חשמל ותעלות שצמודים לתקרה מלמטה. את המועד קובעים אחרי שהתוכנית החתומה של הקונסטרוקטור בידינו, ובבית משותף — בתיאום עם הדייר מלמטה.",
      },
    ],
    links: [
      { label: "ניסור בכבל יהלום לאלמנטים עבים במיוחד", href: "/services/wire-saw/" },
      { label: "קידוח ליבות לפתחים עגולים ברצפה ובתקרה", href: "/services/core-drilling/" },
      { label: "הריסה מבוקרת ופירוק מדרגות ואלמנטים", href: "/services/demolition/" },
    ],
    // The permit FAQ above: Planning and Building Law s.145(א)(2), and the model bylaws for the
    // consent in a shared building — the labels other pages use for the same texts. Read at source
    // on Nevo 2026-11-14 (plan §6.3 A6): s.145(א)(2) as the signed pages quote it, and no exemption
    // for an opening in a floor or ceiling slab in the exempt-works regulations 2014 — their one
    // opening exemption is reg 19, an AC opening in the building envelope (business-facts §J).
    sources: [
      {
        label: "חוק התכנון והבנייה, התשכ״ה–1965",
        href: "https://www.nevo.co.il/law_html/law01/044_001.htm",
      },
      {
        label: "חוק המקרקעין, התשכ״ט–1969 (כולל התקנון המצוי)",
        href: "https://www.nevo.co.il/law_html/law00/72897.htm",
      },
    ],
  },

  "wire-saw": {
    answer: {
      q: "מהו ניסור בכבל יהלום ומתי משתמשים בו?",
      a: "ניסור בכבל יהלום (Wire Saw) הוא חיתוך בטון בעזרת כבל פלדה משובץ חרוזי יהלום, שמושחל סביב האלמנט ונמשך במהירות על גלגלות. בניגוד לדיסק, אין לו מגבלת עומק חיתוך — ולכן הוא הפתרון לקורות, עמודים, יסודות, קירות תומכים עבים וגושי בטון שמסור דיסק לא מסוגל לעבור.",
    },
    // GEO plan §6.4 A2 — approved 2026-11-13; pricing in trade wording only until the owner names
    // his sawing unit (Q2), no duration (Q6), no city count hard-coded.
    glance: [
      {
        q: "מה כולל השירות?",
        a: "קידוחי מעבר לכבל, התקנת הגלגלות ויחידת ההנעה, ניסור בקירור מים לאורך מסלול מגודר, וחלוקת האלמנט לחלקים להנפה; הנפה במנוף מתואמת מראש, ופינוי הבטון מהאתר — לפי ההצעה.",
      },
      {
        q: "איך מתמחרים?",
        a: "קידוחי המעבר, הגלגלות וגידור המסלול באים לפני החתך הראשון, ולכן בענף נהוג לתמחר ניסור בכבל לפי פרויקט — שטח החתך, עובי האלמנט וההכנות.",
      },
      {
        q: "כמה זמן זה לוקח?",
        a: "ככל שהאלמנט עבה ומזוין יותר, החיתוך איטי יותר; גם קידוחי המעבר, הקמת הגלגלות ושלבי התמיכה שהמהנדס קבע משפיעים; כמה זמן ייקח החיתוך אפשר לומר רק אחרי שבוחנים את האלמנט ואת מסלול הכבל.",
      },
      {
        q: "מתי צריך מהנדס?",
        a: "בעמוד, בקורה, ביסוד, בתקרה או בקיר נושא חותכים רק לפי תוכנית חתומה של מהנדס קונסטרוקציה, שקובע את סדר העבודה ואת התמיכות הזמניות לפני החיתוך.",
      },
      {
        q: "איפה אנחנו עובדים?",
        a: [
          "בגוש דן והמרכז, ובכל אתר בוחנים מראש איפה תעמוד יחידת ההנעה ואיפה יעבור מסלול הכבל המגודר; הערים מפורטות ב",
          { text: "אזורי השירות", href: "/service-areas/" },
          ".",
        ],
      },
    ],
    // GEO plan §8.6 — one new sentence closes paragraphs 1 and 2; the existing words are
    // unchanged («הסרת עמודים וקורות» stays plain until its planned job page ships).
    intro: [
      [
        "מסור דיסק מוגבל בעומק החיתוך לפי קוטר הדיסק: מעבר לעובי מסוים, הדיסק פשוט לא מגיע לצד השני. כאן נכנס ניסור בכבל. הכבל עובר דרך חורים שקודחים מראש, נסגר למעגל סביב האלמנט, ונמשך על ידי יחידת הנעה — וכך חותך קורה בעובי מטר, עמוד שלם, יסוד או קיר תומך, בקו אחד נקי מצד לצד. את קידוחי המעבר מבצעים ב",
        { text: "קידוח בטון ביהלום", href: "/services/core-drilling/" },
        ", עוד לפני שהכבל מושחל.",
      ],
      [
        "השימושים הנפוצים: הסרת עמודים וקורות בשיפוץ מבנה או בשינוי מערך הקומה, חיתוך יסודות וראשי כלונסאות, פירוק קירות תומכים ומרתפים, חיתוך גשרים ואלמנטי תשתית, וחלוקת גושי בטון גדולים לחלקים שניתן להניף ולפנות. כל אלה עבודות שדורשות תכנון הנדסי, ולא רק ציוד. מה התוכנית ההנדסית קובעת, ומי מזמין אותה — במדריך ",
        { text: "מתי צריך אישור קונסטרוקטור", href: "/guides/engineer-approval/" },
        ". וכשהאלמנט יוצא כולו ולא רק נחתך, הכבל הוא שלב אחד ב",
        { text: "הריסה מבוקרת", href: "/services/demolition/" },
        ": מפרידים בחתכי יהלום, ואז מפרקים בחלקים.",
      ],
      "ניסור כבל הוא גם הפתרון כשהגישה מוגבלת: יחידת ההנעה יכולה לעמוד במרחק מהאלמנט, והכבל מנותב דרך גלגלות סביב פינות ומכשולים. לכן הוא מתאים למרתפים, לחללים צרים ולאלמנטים שמסור עליהם אין מקום.",
    ],
    included: [
      "בחינת האלמנט, הגישה ודרך הפינוי, ותכנון מסלול החיתוך יחד עם המהנדס והקבלן",
      "קידוח חורי מעבר לכבל והתקנת הגלגלות ויחידת ההנעה",
      "ניסור בכבל יהלום בקירור מים, עם גידור אזור העבודה לאורך מסלול הכבל",
      "חלוקת האלמנט לחלקים במשקל ובגודל שהונפו או הפינוי מסוגלים להתמודד איתם",
      "איסוף מים ומסירה",
    ],
    excluded: [
      "פינוי הבטון שנחתך מהאתר — לא כלול בכל עבודה; נקבע בהצעת המחיר",
      "תכנון קונסטרוקטיבי, תמיכות זמניות וחיזוקים לפני ההסרה — לפי מהנדס מטעם המזמין",
      "הנפה ופינוי של חלקים כבדים במנוף — מתואמים מראש, לרוב על ידי הקבלן או קבלן ההנפה",
      "אספקת מים וחשמל לאתר — נדרשים לעבודה ומתואמים מראש",
    ],
    // GEO plan §6.4 A3 — wire-saw-only drivers; the closing sentence is the pillar's first
    // `/pricing/` link, with its §8.5 anchor.
    priceDrivers: [
      {
        text: "זיון צפוף שוחק את חרוזי הכבל: בשטח חתך גדול ובאלמנט עבה ומזוין הכבל מתקדם לאט יותר, וחרוזי היהלום נשחקים יותר.",
      },
      {
        text: "ההכנות לפני החתך הראשון: קידוחי המעבר להשחלת הכבל, הצבת הגלגלות ויחידת ההנעה, וגידור האזור לאורך מסלול הכבל.",
      },
      {
        text: "משקל החלקים: החלקים שנחתכים בכבל כבדים מאוד, וכל חלק נוסף הוא עוד חתך; את גודל החלק קובע המשקל שההנפה מאפשרת.",
      },
    ],
    priceNote: [
      "למה ניסור בכבל מתומחר בענף אחרת מניסור קיר רגיל — ראו את ",
      { text: "ששת הגורמים שקובעים את העלות", href: "/pricing/" },
      ", ובהם שיטת החיתוך הנדרשת.",
    ],
    method:
      "קודם קודחים ליבות בנקודות המעבר של הכבל, משחילים את הכבל סביב האלמנט וסוגרים אותו ללולאה. יחידת ההנעה מותחת את הכבל ומסובבת אותו במהירות גבוהה, בעוד הכבל נמשך בהדרגה דרך הבטון והזיון. חרוזי היהלום חותכים בטון ופלדה כאחד, והמים מקררים ושוטפים. ככל שהאלמנט עבה יותר ומזוין יותר, החיתוך איטי יותר — אבל אין עובי שהשיטה לא מתמודדת איתו. כיוון החיתוך נשלט במלואו, כולל חתכים אופקיים, אנכיים ואלכסוניים.",
    siteImpact:
      "ניסור כבל שקט יחסית ונטול רעידות, מה שחשוב במיוחד כשחותכים אלמנט נושא בבניין פעיל. הסיכון המרכזי הוא בטיחותי: הכבל נע במהירות גבוהה, ולכן אזור מסלול הכבל מגודר וללא אנשים במהלך העבודה. החלקים שנחתכים כבדים מאוד ודורשים תמיכה לפני ניתוק מלא והנפה מתואמת. מים נדרשים בכמות, ונאספים.",
    // GEO plan §6.4 A7 / §8.6 — a new sentence directly after site impact.
    siteImpactNote: [
      "למה ניסור יהלום לא מזעזע את מה שנשאר, ומתי שבירה מספיקה — במדריך ",
      { text: "ניסור בטון או הריסה", href: "/guides/sawing-vs-demolition/" },
      ".",
    ],
    structural:
      "אין הסרה של עמוד, קורה, יסוד או קיר תומך בלי קונסטרוקטור. המהנדס קובע את סדר העבודה, את התמיכות הזמניות שמותקנות לפני החיתוך, ואת החיזוק שנשאר אחרי. אנחנו מבצעים את החיתוך בדיוק לפי התכנית ולפי השלבים שהוגדרו, ולא מנתקים אלמנט נושא לפני שהתמיכה במקום.",
    // GEO plan §6.4 A4. Its closing line points to a planned guide (7.2) and ships with it.
    buyerChecks: {
      title: "מה לברר לפני שמזמינים ניסור בכבל יהלום",
      items: [
        {
          check: "מי קבע את סדר החיתוך ואת התמיכות הזמניות?",
          why: "הכבל חותך את האלמנט נקי, אבל מה שמחזיק את המבנה בזמן החיתוך הוא תוכנית המהנדס. אנחנו מנסרים לפי השלבים שבתוכנית, ולא מנתקים אלמנט נושא לפני שהתמיכה במקום.",
        },
        {
          check: "איפה יעברו קידוחי המעבר ומסלול הכבל?",
          why: "הכבל מושחל דרך חורים שקודחים לפני החיתוך, ויחידת ההנעה והגלגלות צריכות מקום משלהן: היחידה יכולה לעמוד במרחק מהאלמנט, והכבל מנותב בגלגלות סביב פינות ומכשולים. את המסלול אנחנו מתכננים מראש עם המהנדס והקבלן.",
        },
        {
          check: "מי מניף את החלקים, ובאיזה משקל?",
          why: "גוש שנחתך בכבל כבד מאוד, ומשקלו קובע לכמה חלקים מחלקים אותו. את המשקל ואת גודל החלקים אנחנו מתאמים מראש עם קבלן ההנפה.",
        },
        {
          check: "מי יהיה ליד מסלול הכבל בזמן החיתוך?",
          why: "הכבל נע לכל אורך המסלול, לא רק בנקודת החיתוך. אנחנו מגדרים את אזור המסלול ומשאירים אותו ללא אנשים במהלך העבודה, ולכן כדאי לתאם מראש את שאר הצוותים באתר.",
        },
        {
          check: "מאיפה יגיעו המים והחשמל?",
          why: "המים מקררים את חרוזי היהלום ושוטפים את החתך, ובניסור בכבל הם נדרשים בכמות גדולה; את אספקתם מתאמים מראש, ואת המים אנחנו אוספים במהלך העבודה. חשמל במקום — לפי מה שהעבודה דורשת, כפי שנסכם מראש.",
        },
      ],
    },
    faqs: [
      {
        q: "מתי עוברים מניסור דיסק לניסור כבל?",
        a: "כשהאלמנט עבה מכדי שדיסק יעבור אותו, כשאין מקום פיזי למסור, או כשצריך חתך ארוך מאוד בקו אחד. קורות, עמודים, יסודות וקירות תומכים הם כמעט תמיד עבודת כבל.",
      },
      {
        q: "האם אפשר לחתוך עמוד בבניין קיים?",
        a: "טכנית כן, והנדסית רק אחרי שקונסטרוקטור תכנן תמיכה חלופית ואת סדר העבודה. הכבל חותך את העמוד נקי; ההנדסה היא מה שמחזיק את הבניין בזמן שזה קורה.",
      },
      {
        q: "מה קורה עם גוש הבטון שנחתך?",
        a: "מחלקים אותו בחיתוכים נוספים לחלקים שאפשר להניף ולפנות. את המשקל וגודל החלקים מתאמים מראש עם קבלן ההנפה ועם דרך הפינוי מהאתר.",
      },
      // GEO plan §6.4 A6 — one new pair; it joins the page's FAQPage.
      {
        q: "מה מונע מהאלמנט ליפול כשהכבל מסיים את החתך?",
        a: "התמיכה, לא הכבל. החלקים שנחתכים בכבל כבדים מאוד, ולכן כל חלק נתמך לפני הניתוק המלא והנפתו מתואמת מראש; באלמנט נושא, התמיכות הזמניות של המבנה מותקנות לפי תוכנית המהנדס לפני החיתוך הראשון, ואנחנו לא מנתקים את האלמנט לפני שהן במקום.",
      },
    ],
    links: [
      { label: "הריסה מבוקרת של אלמנטי בטון גדולים", href: "/services/demolition/" },
      { label: "קידוח ליבות — השלב הראשון בכל עבודת כבל", href: "/services/core-drilling/" },
      { label: "ניסור רצפות ותקרות בטון", href: "/services/floor-ceiling-sawing/" },
    ],
  },

  demolition: {
    answer: {
      q: "מהי הריסה מבוקרת ובמה היא שונה מהריסה רגילה?",
      a: "הריסה מבוקרת היא פירוק של אלמנט בטון — מדרגות, קיר, מרפסת, קורה או חלק ממבנה — בניסור וקידוח יהלום במקום בשבירה. האלמנט מופרד מהמבנה בחתכים מדויקים ומפונה בחלקים, כך שמה שנשאר אינו סופג רעידות, סדקים או נזק. זו הדרך להרוס חלק אחד בלי לפגוע בכל השאר.",
    },
    // GEO plan §6.5 A2 — approved 2026-11-13; pricing in trade wording only, no duration (Q6).
    glance: [
      {
        q: "מה כולל השירות?",
        a: "הערכת האלמנט וסדר הפירוק עם המהנדס, הגנה על מה שנשאר, הפרדה בחתכי יהלום לחלקים בגודל שאפשר לפנות, ופירוק האלמנט; פינוי הבטון מהאתר נקבע בהצעת המחיר.",
      },
      {
        q: "איך מתמחרים?",
        a: "בהריסה מבוקרת יוצא האלמנט כולו, לא רק פתח בתוכו: בענף נהוג לתמחר אותה לפי היקף הפירוק, הפינוי וההנפה.",
      },
      {
        q: "כמה זמן זה לוקח?",
        a: "מספר קווי ההפרדה, העובי והזיון, סדר הפירוק סביב התמיכה הזמנית ודרך הפינוי קובעים את משך העבודה; ההערכה שלו היא חלק מהצעת המחיר לפירוק.",
      },
      {
        q: "מתי צריך מהנדס?",
        a: "באלמנט נושא — קיר תומך, קורה, עמוד, תקרה, ולעיתים מרפסת או גרם מדרגות — רק לפי תוכנית חתומה של מהנדס; בכל ספק, ובמחיצת בטון, מהנדס מאשר בכתב לפני הפירוק.",
      },
      {
        q: "איפה אנחנו עובדים?",
        a: [
          "בגוש דן והמרכז — בדירות ובבתים בשיפוץ, במבני מסחר ובאתרי תשתית. הערים עצמן מפורטות בעמוד ",
          { text: "אזורי השירות", href: "/service-areas/" },
          ".",
        ],
      },
    ],
    // GEO plan §8.6 and §6.5 A7 — a new sentence closes paragraph 1; in paragraphs 2 and 3 the
    // anchors are marked inside the existing sentences, not one word changed. «פירוק גרם מדרגות»
    // and «הסרת קורות ועמודים» stay plain until their planned pages ship.
    intro: [
      [
        "הריסה רגילה — פטישון, מפרק הידראולי או כדור — מעבירה אנרגיה לכל המבנה: רעידות, סדקים במה שלא רציתם להרוס, ואבק ורעש שמשביתים בניין שלם. הריסה מבוקרת הופכת את הסדר: קודם מפרידים את האלמנט מהמבנה בחתכי יהלום נקיים, ורק אז מפרקים ומפנים אותו בחלקים. המבנה שנשאר לא מרגיש את זה. מתי פירוק בפטישון של אלמנט שלם שאינו נושא הוא דווקא הבחירה הנכונה, ומתי מפרידים אותו קודם בחתכי יהלום — במדריך ",
        { text: "ניסור בטון או הריסה", href: "/guides/sawing-vs-demolition/" },
        ".",
      ],
      [
        "העבודות הנפוצות: פירוק גרם מדרגות פנימי או חיצוני, הסרת מרפסת או חלק ממנה, ",
        { text: "פירוק קירות בטון בשיפוץ דירה", href: "/services/demolition/wall-removal/" },
        " או מסחר, הסרת קורות ועמודים בשינוי תכנוני, פירוק מחיצות ומעקות בטון, ופירוק אלמנטים באתרי תשתית. בכל אחת מהן השאלה הראשונה היא מה האלמנט מחזיק ומה מחזיק אותו.",
      ],
      [
        "הריסה מבוקרת היא שילוב: ניסור קיר ורצפה לחתכים הישרים, קידוח ליבות לנקודות ההפרדה ולמעבר כבל, ",
        { text: "ניסור כבל לאלמנטים העבים", href: "/services/wire-saw/" },
        ", והנפה או פירוק מכני לפינוי. הערך שלנו הוא בתכנון סדר העבודה כך שכל שלב בטוח — לא רק בציוד.",
      ],
    ],
    included: [
      "הערכת האלמנט, מה נשען עליו ומה הוא נושא, וקביעת סדר הפירוק יחד עם המהנדס",
      "גידור, הגנה על המבנה הנשאר ועל הגמרים הסמוכים",
      "הפרדת האלמנט בניסור וקידוח יהלום לחלקים בגודל שניתן לפנות",
      "פירוק והורדה מבוקרת של האלמנט",
      "מסירת שטח נקי ומוכן להמשך עבודה",
    ],
    excluded: [
      "פינוי הבטון שנחתך מהאתר — לא כלול בכל עבודה; נקבע בהצעת המחיר",
      "תכנון קונסטרוקטיבי, תמיכות זמניות ואישורים לפירוק אלמנט נושא — לפי מהנדס מטעם המזמין",
      "היתר בנייה או אישור רשות כשהשינוי דורש אותו — באחריות המזמין",
      "ניתוק והסטה של צנרת, חשמל, גז ומערכות שעוברות באלמנט — לפני הגעתנו",
      "הנפה במנוף של חלקים כבדים — מתואמת מראש",
    ],
    // GEO plan §6.5 A3 — demolition-only drivers; the closing anchor is this pillar's own.
    priceDrivers: [
      {
        text: "כמה קווי הפרדה צריך לנסר לפני שהאלמנט משתחרר — מהקיר, מהפודסט, מהתקרה או מהרצפה — ובאיזה עובי וזיון.",
      },
      {
        text: "סדר הפירוק סביב התמיכה: באלמנט נושא המהנדס קובע איפה עומדת התמיכה הזמנית ואיזה חלק יוצא קודם, והחיתוך מתקדם לפי הסדר הזה.",
      },
      {
        text: "גודל החלקים: הדרך החוצה — מדרגות, מעלית או הנפה — קובעת כמה גדול כל חלק, ודרך צרה פירושה יותר חתכים.",
      },
      {
        text: "היקף הפינוי וההנפה: בפירוק יוצא האלמנט כולו, ולא רק הבטון שבשטח פתח, ופינוי הבטון מהאתר והנפה במנוף, כשנדרשים, נקבעים בהצעת המחיר ומתומחרים בנפרד.",
      },
    ],
    priceNote: [
      "מה לשלוח כדי שההצעה לפירוק תהיה מדויקת — בעמוד העלויות, תחת ",
      { text: "איך מקבלים הצעה מדויקת בשיחה אחת", href: "/pricing/" },
      ".",
    ],
    method:
      "מתחילים מהתכנית: איזה חלק יוצא, מה תומך בו, ובאיזה סדר מפרידים כדי שבכל רגע המבנה יציב. מדרגות, למשל, מפרידים תחילה מהקיר ומהפודסט בחתכי יהלום ורק אז מחלקים לחלקים; מרפסת מנסרים לרצועות שמונפות אחת אחת. החתכים עצמם נעשים במסור קיר, מסור רצפה או כבל יהלום לפי עובי האלמנט, עם קידוח ליבות בפינות ובנקודות ההפרדה. כל חתך רטוב ושקט; הפטישון, אם בכלל, משמש רק לחלקים שכבר מופרדים מהמבנה.",
    siteImpact:
      "זה ההבדל הגדול ביותר בין שתי השיטות: הריסה מבוקרת כמעט ללא רעידות, ברעש נמוך משמעותית ובאבק מינימלי, ולכן אפשר לבצע אותה בבניין מאוכלס, במרכז מסחרי פעיל או צמוד לדירה שגרים בה — בשעות היום ובתיאום עם השכנים. מה שדורש תכנון הוא הכובד: חלקי בטון גדולים, דרך פינוי, ולעיתים מנוף. האזור מגודר לאורך כל העבודה.",
    structural:
      "אלמנט שאינו נושא — מעקה, מדרגות שנתמכות בעצמן, ומחיצת בטון אחרי שמהנדס אישר בכתב שאינה נושאת — אפשר לפרק לפי בקשה. כל אלמנט שנושא משהו אחר, או שחלק מהמבנה נשען עליו, דורש קונסטרוקטור שיקבע תמיכה זמנית, סדר פירוק וחיזוק. מרפסות וגרמי מדרגות הם המקרים שבהם אנשים מופתעים לגלות שהאלמנט נושא יותר ממה שחשבו — ולכן בכל ספק האלמנט נחשב נושא עד שמהנדס קבע בכתב אחרת; אנחנו לא מנחשים.",
    // GEO plan §6.5 A4. Its closing line points to a planned guide (7.2) and ships with it.
    buyerChecks: {
      title: "מה לברר לפני שמזמינים פירוק של אלמנט בטון",
      items: [
        {
          check: "מה נשען על האלמנט, ומה יחליף אותו?",
          why: [
            "מדרגות ומרפסות נושאות לפעמים יותר ממה שנראה, ואלמנט נושא שיוצא בלי תוכנית מסכן את מה שנשאר עומד. אנחנו מפרקים אלמנט נושא רק לפי תוכנית חתומה של מהנדס קונסטרוקציה, שקובעת את התמיכה הזמנית, את סדר הפירוק ואת החיזוק, ובספק — האלמנט נחשב נושא. באילו אלמנטים הפירוק מחכה לחתימת מהנדס — במדריך ",
            { text: "מתי צריך אישור קונסטרוקטור", href: "/guides/engineer-approval/" },
            ".",
          ],
        },
        {
          check: "איך האלמנט יופרד ממה שנשאר עומד?",
          why: [
            "שבירה של אלמנט שעדיין מחובר מעבירה רעידות וסדקים לקיר, לפודסט או לתקרה שנשארים. אנחנו מפרידים קודם את האלמנט מכל מה שנשאר בחתכי ניסור, עם ",
            { text: "קידוח בטון ביהלום", href: "/services/core-drilling/" },
            " בפינות ובנקודות ההפרדה, ופטישון, אם בכלל, נוגע רק בחלקים שכבר הופרדו.",
          ],
        },
        {
          check: "באיזה גודל החלקים יצאו, ובאיזו דרך?",
          why: [
            "גושי בטון כבדים, והדרך החוצה — מדרגות, מעלית או הנפה מחלון — קובעת את גודל החלקים ואת מספר החתכים. אנחנו מתכננים את החלוקה לפי הדרך הזאת לפני החתך הראשון, ואת שעות הפינוי ואת ההגנה על חדר המדרגות והמעלית מתאמים עם ועד הבית; דוגמה מלאה בעמוד ",
            { text: "הורדת קיר בטון בדירה", href: "/services/demolition/wall-removal/" },
            ".",
          ],
        },
        {
          check: "מה כתוב בהצעה על פינוי הבטון ועל הנפה?",
          why: "בפירוק יוצא האלמנט כולו, ולא רק הבטון שבשטח פתח, כך שכמות הבטון לפינוי גדולה — ופינוי הבטון מהאתר אינו כלול בכל עבודה, ולכן כדאי לראות בכתב אם הוא בהצעה. כשצריך פינוי של הבטון מהאתר, אנחנו מסכמים אותו מראש והוא מופיע בהצעת המחיר; הנפה במנוף מתומחרת בנפרד ומתואמת מראש.",
        },
        {
          check: "מתי יהיה השלב הרועש, ומי מיידע את השכנים?",
          why: [
            "בהריסה מבוקרת הרעש והאבק העיקריים מגיעים בשלב הפינוי של חלקים שכבר הופרדו, וחתכים בקו התקרה והרצפה נשמעים גם בדירות שמעל ומתחת. את שלב הפינוי מתכננים כך שיהיה קצר ומגודר, ומיידעים מראש את ועד הבית; השעות עצמן — במדריך ",
            { text: "עד איזו שעה מותר לקדוח ולנסר בטון", href: "/guides/noise-hours/" },
            ".",
          ],
        },
      ],
    },
    faqs: [
      {
        q: "אפשר לפרק מדרגות בטון בדירה בלי להרוס את הקירות מסביב?",
        a: "כן, זה בדיוק היתרון של הריסה מבוקרת. מפרידים את המדרגות מהקיר ומהפודסט בחתכי יהלום, מחלקים לחלקים ומפנים. הקירות, הרצפה והגמרים מסביב נשארים שלמים.",
      },
      {
        q: "האם צריך היתר להריסה מבוקרת?",
        a: "תלוי מה מפרקים. אלמנט נושא — קיר תומך, קורה, עמוד או תקרה — מפרקים רק לפי תוכנית חתומה של מהנדס קונסטרוקציה, ושינוי כזה בשלד טעון גם היתר בנייה, שעליו מחליטה הוועדה המקומית לתכנון ולבנייה; בשינוי במעטפת הבניין או במרפסת — בספק אם נדרש היתר, מכריעה הוועדה המקומית. אנחנו עובדים לפי התכנית והאישורים שהמזמין מביא, ונגיד מראש אם לדעתנו העבודה דורשת אותם.",
      },
      {
        q: "כמה רעש ואבק יש בהריסה מבוקרת?",
        a: "הרבה פחות מהריסה רגילה. החתכים רטובים ושקטים יחסית ואין רעידות; הרעש והאבק העיקריים מגיעים רק משלב הפינוי של חלקים שכבר הופרדו, ואותו מתכננים כך שיהיה קצר ומגודר.",
      },
      {
        q: "מה ההבדל בין הריסה מבוקרת לניסור קיר?",
        a: "ניסור קיר פותח פתח ומשאיר את הקיר; הריסה מבוקרת מסירה את האלמנט כולו. בפועל זו אותה טכנולוגיה — ניסור וקידוח יהלום — בסדר עבודה אחר ועם דגש על תמיכה ופינוי.",
      },
      // GEO plan §6.5 A6 — one new pair; it joins the page's FAQPage.
      {
        q: "מה לשלוח כדי לקבל הצעה לפירוק אלמנט בטון?",
        a: "תמונות של האלמנט מכמה צדדים ושל מה שהוא מחובר אליו — קיר, פודסט או תקרה; מידות ועובי משוערים; מה עובר בו — חשמל, מים או גז; תוכנית או הנחיית מהנדס, אם כבר יש; וקומה, מעלית ודרך הפינוי עד הרחוב. עם אלה נגיד מה צריך לברר לפני שקובעים יום עבודה.",
      },
    ],
    links: [
      { label: "ניסור בכבל יהלום לאלמנטים עבים", href: "/services/wire-saw/" },
      { label: "ניסור קירות בטון ופתיחת פתחים", href: "/services/wall-sawing/" },
      { label: "כמה עולה פירוק בטון — ממה מורכב המחיר", href: "/pricing/" },
    ],
  },
};

export function getServiceDepth(slug: string): ServiceDepth | undefined {
  return serviceDepth[slug];
}

/* ------------------------------------------------------------------------------------
 * Index & static page depth (content-standards §1 floors).
 * Same discipline as `serviceDepth`: general trade facts stated qualitatively, and no
 * claim about THIS business that isn't already sourced. No price figures anywhere — owner
 * decision 2026-10-22 (business-facts §C).
 * ---------------------------------------------------------------------------------- */

/** `/services/` — how to choose between the five, before reading any one of them. */
export const servicesAnswer: Faq = {
  q: "איך יודעים איזה שירות מתאים לעבודה שלי?",
  a: "לפי צורת הפתח ועובי האלמנט: פתח מלבני בקיר, ברצפה או בתקרה הוא עבודת ניסור; מעבר עגול לצנרת, חשמל או מיזוג הוא קידוח ליבה; אלמנט עבה במיוחד כמו קורה, עמוד או יסוד דורש כבל יהלום; והסרה מלאה של אלמנט היא הריסה מבוקרת. ברוב העבודות משלבים שתיים מהשיטות.",
};

export interface ServiceChooserRow {
  need: string;
  answer: string;
  slug: string;
}

export const serviceChooser: ServiceChooserRow[] = [
  {
    need: "פתח לדלת, לחלון או למזגן בקיר",
    answer: "ניסור קירות — חיתוך מלבני בקו ישר, בעומק מבוקר דרך הזיון",
    slug: "wall-sawing",
  },
  {
    need: "מעבר לצינור, לכבל או לתעלת מיזוג",
    answer: "קידוח ליבה — חור עגול בקוטר מדויק, עם דופן חלקה",
    slug: "core-drilling",
  },
  {
    need: "פתח מדרגות, פיר או פתח שירות ברצפה או בתקרה",
    answer: "ניסור רצפות ותקרות — עבודה בשתי קומות עם הורדה מבוקרת של האלמנט",
    slug: "floor-ceiling-sawing",
  },
  {
    need: "חיתוך קורה, עמוד, יסוד או קיר תומך עבה",
    answer: "כבל יהלום — אין מגבלת עומק חיתוך, אבל נדרשת הנדסה ותמיכה",
    slug: "wire-saw",
  },
  {
    need: "פירוק מדרגות, מרפסת או קיר שלם",
    answer: "הריסה מבוקרת — הפרדה בחתכי יהלום ואז פירוק בחלקים",
    slug: "demolition",
  },
];

/**
 * `/services/` — the sentence after «עדיין לא בטוחים? ההשוואה המלאה בין השיטות…», in the same
 * paragraph (GEO plan §8.5): the hub's link to /pricing/, with its own anchor.
 */
export const servicesPricingNote: RichText = [
  "ואיך מתמחרים כל אחד מחמשת השירותים, ומה כלול במחיר ומה מתומחר בנפרד, מפורט בעמוד ",
  { text: "כמה עולה ניסור או קידוח בטון", href: "/pricing/" },
  ".",
];

/** `/pricing/` — the answer block plus what actually moves the number. */
export const pricingAnswer: Faq = {
  q: "כמה עולה ניסור בטון, וממה מורכב המחיר?",
  a: "אין מחיר אחד לניסור בטון: המחיר נקבע לפי כמות החיתוך ומידת הקושי שלו — עובי הבטון וצפיפות הזיון, אורך החתך או מספר הקידוחים וקוטרם, הגישה לאתר והציוד הנדרש. קידוח אנחנו מתמחרים לכל חור, ללא מינימום הזמנה; ניסור נהוג בענף לתמחר לפי מטר חיתוך ועובי, והצעה מדויקת ניתנת אחרי שרואים את העבודה.",
};

/**
 * How the trade commonly prices each service — the /pricing/ table's second column.
 * Deliberately "בענף" wording, not "אצלנו": the owner chose not to publish figures
 * (2026-10-22) and has not yet confirmed which unit HE quotes (business-facts §C).
 */
export const pricingBasis: Record<string, string> = {
  "wall-sawing": "לפי מטר חיתוך ועובי הקיר, או לפי פתח",
  "core-drilling": "אצלנו: מחיר לכל קידוח, ללא מינימום הזמנה",
  "floor-ceiling-sawing": "לפי מטר חיתוך, עובי הפלטה והגישה לשתי הקומות",
  "wire-saw": "לפי פרויקט — שטח החתך, עובי האלמנט וההכנות",
  demolition: "לפי היקף הפירוק, הפינוי וההנפה",
};

export interface PricingFactor {
  title: string;
  text: string;
  icon: IconName;
}

export const pricingFactors: PricingFactor[] = [
  {
    icon: "layers",
    title: "עובי הבטון וצפיפות הזיון",
    text: "הגורם המשמעותי ביותר. ככל שהאלמנט עבה יותר, החיתוך ארוך יותר ולעיתים מחייב מעבר משיטה לשיטה — למשל ממסור דיסק לכבל יהלום. זיון צפוף מאט את החיתוך ושוחק את היהלום מהר יותר. לכן אנחנו שואלים על עובי הקיר או הרצפה לפני שנוקבים במספר.",
  },
  {
    icon: "mapPin",
    title: "גישה, קומה ופריקת ציוד",
    text: "ציוד ניסור כבד. עבודה בקומת קרקע עם חניה צמודה שונה מהותית מעבודה בקומה גבוהה בבניין ללא מעלית שירות, או באתר שבו הציוד צריך לעבור מרחק. הגישה משפיעה על זמן ההקמה ולעיתים על הציוד שאפשר בכלל להביא.",
  },
  {
    icon: "saw",
    title: "היקף העבודה וכמות הפתחים",
    text: "בעבודה קטנה, חלק גדול מהעלות הוא ההגעה והקמת הציוד ולא החיתוך עצמו. לכן בענף פתח בודד יקר יחסית לגודלו, ואם מתוכננות כמה עבודות — כדאי לרכז אותן לביקור אחד.",
  },
  {
    icon: "drill",
    title: "שיטת החיתוך הנדרשת",
    text: "מסור דיסק, מסור יד, מקדח ליבה וכבל יהלום נבדלים בעלות ההקמה ובקצב. כבל יהלום, למשל, מחייב קידוחי מעבר להשחלה וגידור אזור, ולכן מתומחר אחרת מניסור קיר רגיל.",
  },
  {
    icon: "clock",
    title: "תנאי האתר ושעות העבודה",
    text: "עבודה בבניין מאוכלס עם הגבלת שעות, אתר פעיל עם דרישות בטיחות, או חלל שמחייב חיתוך יבש עם שאיבת אבק — כולם משפיעים על משך העבודה ועל ההיערכות הנדרשת.",
  },
  {
    icon: "shield",
    title: "עבודות נלוות",
    text: "פינוי הבטון שנחתך אינו כלול בכל עבודה — כשצריך אותו, הוא נקבע בהצעת המחיר. מתומחרים בנפרד גם הנפה במנוף לחלקים כבדים, סריקת בטון לאיתור זיון או כבלי דריכה, ופסולת בניין שאינה תוצאה של הניסור.",
  },
];

/** What the quoted price does and doesn't cover — the pre-purchase question. */
export const pricingIncluded: string[] = [
  "הגעה, הקמת הציוד וסימון העבודה לפי המידות שסוכמו",
  "החיתוך או הקידוח עצמו, כולל מעבר דרך הזיון",
  "איסוף מים ואבק והגנה על סביבת העבודה",
  "מסירת שטח נקי ומוכן להמשך עבודה",
];

export const pricingExtra: string[] = [
  "פינוי הבטון שנחתך מהאתר — כשנדרש, לפי הסיכום בהצעת המחיר",
  "תכנון קונסטרוקטיבי ואישור מהנדס — באחריות המזמין",
  "חיזוק הפתח: קורת פלדה, משקוף מתכת או יציקה משלימה",
  "הנפה במנוף של אלמנטים כבדים",
  "סריקת בטון לאיתור זיון, צנרת או כבלי דריכה",
  "ניתוק והסטה של צנרת, חשמל או תעלות בקו החיתוך",
];

/** `/about/` — deepened without inventing a single unsourced fact. */
export const aboutAnswer: Faq = {
  q: "מי זו בטון פלוס ומה בדיוק אנחנו עושים?",
  a: "בטון פלוס עוסקת בניסור, קידוח והריסה מבוקרת של בטון בטכנולוגיית יהלום, ופועלת באזור גוש דן והמרכז. אנחנו לא קבלני שיפוץ ולא קבלני בנייה — אנחנו הגורם שנקרא כשצריך לפתוח, לקדוח או להסיר בטון בצורה מדויקת, בלי לפגוע במה שנשאר עומד.",
};

/**
 * The named human behind the business — the site's single largest E-E-A-T gap until
 * 2026-08-30 (backlog §7.3). Every sentence here is **his own**, supplied by the owner
 * on that date together with consent to publish his name and photographs.
 *
 * Nothing in this object may be embellished, extended or "improved" with a plausible
 * detail. It is a first-person claim by a real, identifiable person: if he did not say
 * it, it does not go here. New facts go through the owner and `docs/business-facts.md`.
 *
 * His own "למעלה מעשור בענף הבנייה" was held back while the site claimed 2005. That claim
 * came off 2026-10-25 (owner: not true), so the conflict is gone — but only that fragment is
 * on record, so it returns only in the exact sentence he supplies (business-facts §A).
 */
export interface Owner {
  name: string;
  role: string;
  intro: string;
  paras: string[];
}

export const owner: Owner = {
  name: "אור שוורץ",
  role: "בעלים, בטון פלוס",
  intro:
    "אני מוביל את בטון פלוס — ניסור וקידוח יהלום בגוש דן והמרכז, בבנייני מגורים מאוכלסים ובאתרי בנייה פעילים.",
  paras: [
    "התחלתי את דרכי בעבודות שלד ובשיפוצים מורכבים, ושם ראיתי את הצורך באנשי מקצוע שיודעים לבצע הריסות ופתיחות בבטון בצורה כירורגית, נקייה ובטוחה. ההתמקצעות בטכנולוגיית ניסור היהלום הייתה מבחינתי הצעד הטבעי.",
    "אני איש שטח, לא מנהל מרחוק. אני עובד באופן שוטף עם מסורי דיסק על מסילות לפתיחת פתחים בקירות, מתפעל מקדחי ליבה בכל הקטרים לתשתיות ולצנרת, ומפעיל מסור כבל יהלום כשמדובר באלמנטים עבים ומורכבים במיוחד — פירי מעליות או חומות הדף.",
    "העבודות שאני מוזמן אליהן הכי הרבה הן פתיחת חלונות ודלתות בקירות בטון, כולל ממ״דים, בבתים שעוברים שיפוץ; ניסור תקרות להוספת מדרגות; וקידוחים מדויקים להעברת תשתיות תקשורת, אינסטלציה ומיזוג אוויר בבניינים קיימים.",
    "לפני שנוגעים בקיר צריך להבין מה הוא מחזיק. ברגע שיש ספק קל שבקלים לגבי עמוד, קורה תומכת או קיר נושא — ובכל שינוי מבני בממ״ד — אני לא לוקח הימורים על יציבות המבנה. אם אין ודאות מוחלטת בתוכנית, אני עוצר ומחכה לתוכנית הנדסית חתומה בידי מהנדס לפני שמפעילים את המסור. זה לא עיכוב, זו העבודה.",
  ],
};

/**
 * "בעלים" — the role without the business name. One derivation, used by both the visible
 * byline (`components/Byline.tsx`) and the `Person` node's `jobTitle`, so the two cannot drift.
 */
export const ownerJobTitle: string = owner.role.split(",")[0]?.trim() ?? owner.role;

export interface AboutSection {
  title: string;
  /** Paragraphs; one with a link inside its sentences is a list of parts (`components/LinkedText`). */
  paras: readonly RichText[];
}

export const aboutSections: AboutSection[] = [
  {
    title: "למה יהלום ולא פטישון",
    paras: [
      "ההבדל אינו רק בכלי אלא באופן שבו הכוח מועבר למבנה. פטישון מפורר בטון בהלימות שמתפשטות דרך הקיר, התקרה והרצפה — ובבטון מזוין הן עלולות לייצר סדקים הרחק מנקודת העבודה. להב או כבל יהלום חותכים את הבטון והפלדה בשחיקה מבוקרת לאורך קו מסומן, בלי הלימות ובלי רעידות.",
      "מכאן נגזר כל השאר: הפתח יוצא במידה מדויקת עם קצוות ישרים שאפשר להתקין עליהם משקוף מיד, אין נזק שצריך לתקן סביב, ובחיתוך רטוב גם האבק כמעט נעלם. זו הסיבה שהשיטה מתאימה לבניין מאוכלס, למשרד פעיל ולעבודה צמודה לשכנים.",
    ],
  },
  {
    title: "איך עבודה מתנהלת אצלנו",
    paras: [
      // GEO plan §8.5: the /pricing/ sentence follows «…ולחסוך ביקור מקדים.» — outside the owner's
      // biography (`owner`), which is never edited.
      [
        "כל עבודה מתחילה בבירור פרטים: מה בדיוק צריך לפתוח או לקדוח, מה עובי האלמנט וסוג הבנייה, באיזו קומה, ומה הגישה לציוד. לרוב תמונה אחת בוואטסאפ מספיקה כדי לתת הערכה ראשונית ולחסוך ביקור מקדים. בעמוד העלויות, תחת ",
        { text: "איך מקבלים הצעה מדויקת בשיחה אחת", href: "/pricing/" },
        ", נוספת לפרטים האלה גם השאלה אם יש תוכנית או אישור מהנדס.",
      ],
      "בשטח הסדר קבוע: סימון מדויק לפי המידות שסוכמו, גידור והגנה על הסביבה, חיתוך בעומק מבוקר, הוצאת האלמנט בחלקים שניתן לשלוט בהם, ואז ניקיון — ופינוי הבטון מהאתר כשסוכם. אנחנו מוסרים שטח שהקבלן או בעל הבית יכולים להמשיך ממנו מיד.",
    ],
  },
  {
    title: "עם מי אנחנו עובדים",
    paras: [
      "החלק הגדול של העבודה מגיע מקבלני שיפוצים, קבלני בנייה, מהנדסים ומנהלי פרויקטים — לקוחות שיודעים בדיוק מה הם צריכים ומצפים לספק משנה שמגיע בזמן, עומד במידות ולא מייצר להם בעיה חדשה באתר.",
      "לצידם אנחנו עובדים מול בעלי דירות ובתים וּועדי בתים, שבשבילם זו לרוב עבודה חד-פעמית ומלווה בחששות מוצדקים מרעש, אבק ונזק. שתי הקבוצות מקבלות את אותה עבודה; מה שמשתנה הוא כמה צריך להסביר לאורך הדרך.",
    ],
  },
];

/** The scope boundary — stated plainly, because it is a differentiator and a safety rule. */
export const aboutPolicy: { title: string; text: string }[] = [
  {
    title: "לא פותחים פתח באלמנט נושא בלי מהנדס",
    text: "בקיר נושא, בקיר ממ״ד, ברצפה או בתקרה — מיקום הפתח, מידותיו והחיזוק סביבו נקבעים על ידי קונסטרוקטור, ובקיר ממ״ד רק אם פיקוד העורף התיר את הפתח; ואנחנו מבצעים לפי ההנחיה. גם אם מבקשים אחרת. זה לא נוקשות, זו הסיבה שאפשר לסמוך על התוצאה.",
  },
  {
    title: "לא חותכים דרך מערכות פעילות",
    text: "צנרת, חשמל או תעלות שעוברים בקו החיתוך מנותקים ומוסטים על ידי בעל המקצוע המתאים לפני שאנחנו מתחילים. בתקרה דרוכה לא נוגעים בלי תכנית כבלי דריכה.",
  },
  {
    title: "אומרים כשהשיטה אינה מתאימה",
    text: "לא כל עבודה צריכה ניסור יהלום. כשפירוק פשוט יעשה את העבודה בפחות כסף, נגיד את זה — עדיף לקוח שחוזר מאשר עבודה מיותרת אחת.",
  },
];

export interface TrustStat {
  value: string;
  label: string;
  icon: IconName;
}

export const trustStats: TrustStat[] = [
  // 2005, "+1,000" and insurance removed 2026-10-25 (owner: not true). Only confirmed items:
  // the owner's engineer rule and "איש שטח" (his own bio), no minimum charge (owner,
  // 2026-10-25), schedule. Removal is not included on every job (Q12), so it is not a trust item. The hero already shows the area and the method.
  { value: "מהנדס", label: "לפני כל חיתוך באלמנט נושא", icon: "shield" },
  { value: "הבעלים", label: "בשטח, לא מנהל מרחוק", icon: "star" },
  { value: "ללא מינימום", label: "גם לקידוח בודד", icon: "drill" },
  { value: "בזמן", label: "עמידה בלוחות זמנים", icon: "clock" },
];

export interface ProcessStep {
  title: string;
  text: string;
}

export const processSteps: ProcessStep[] = [
  { title: "פנייה", text: "מתקשרים או שולחים וואטסאפ עם פרטי העבודה." },
  { title: "תיאום ובדיקה", text: "מתאמים הגעה ובודקים את היקף העבודה בשטח." },
  { title: "הצעת מחיר", text: "מקבלים הצעת מחיר ברורה, ללא הפתעות." },
  { title: "ביצוע מדויק", text: "מנסרים וקודחים ביהלום, בלוח הזמנים שסוכם." },
  { title: "ניקיון ומסירה", text: "מנקים ומוסרים שטח עבודה מסודר; פינוי הבטון — לפי מה שסוכם." },
];

export interface Differentiator {
  title: string;
  text: string;
  icon: IconName;
}

export const differentiators: Differentiator[] = [
  {
    icon: "diamond",
    title: "טכנולוגיית להב יהלום",
    text: "חיתוך מדויק עם פחות רעש, אבק ונזק למבנה — מתאים גם לסביבת מגורים ומשרדים.",
  },
  {
    icon: "clock",
    title: "עמידה בלוחות זמנים",
    text: "מגיעים בזמן ומסיימים בזמן — מתאימים לעבודה צמודה לקבלנים ובאתרי בנייה.",
  },
  {
    icon: "shield",
    title: "בטיחות לפני הכול",
    text: "גידור אזור העבודה והגנה על הסביבה, ובאלמנט נושא — רק לפי תוכנית חתומה של מהנדס.",
  },
  {
    icon: "star",
    title: "הבעלים בשטח",
    // The clause "שהלקוחות חוזרים אליו וממליצים" was removed 2026-09-01: it asserts repeat
    // custom and recommendations with nothing behind it. That is social proof, the same
    // category as the three fabricated testimonials removed on 2026-08-17 — and this site
    // has a permanent stop-ship on unsourced customer claims. It may return only as a real,
    // attributed quote. "משנת 2005" came off 2026-10-25 (owner: not true); this card now
    // rests on the owner's own bio ("אני איש שטח, לא מנהל מרחוק").
    text: "אור שוורץ, הבעלים, עובד בעצמו עם מסורי הדיסק, מקדחי הליבה ומסור הכבל — יחס אישי וביצוע לפי מה שסוכם.",
  },
];

/* ------------------------------------------------------------------------------------
 * Homepage (GEO plan §5, approved 2026-11-13). Copy only — rendered by components/Hero.tsx,
 * components/ServiceSelector.tsx, components/ServicesGrid.tsx (the core-service block) and
 * components/GuidesRow.tsx. No figure, no duration, no availability promise, and every link
 * points to a built route (scripts/check-links.mjs fails the build otherwise).
 * ---------------------------------------------------------------------------------- */

/**
 * The homepage hero (GEO plan §5.1). The lead is the hero's own: `site.shortPitch` is synced from
 * the roster (golden rule 2) and still feeds the footer and the layout description. The hours are
 * printed by `<Hours />`, which LTR-isolates each range — never `site.hours` as a string.
 *
 * Chips are confirmed facts only: "מעל 20 שנה ניסיון" and "ביטוח צד ג׳" came off 2026-10-25 (owner:
 * not true — business-facts §A/§B). «עמידה בלוחות זמנים» gave way to «הבעלים בשטח»: the trust bar, a
 * why-us card and a process step already carry the schedule promise. «ללא מינימום — גם לקידוח בודד»
 * belongs to the drilling pages and stays in the trust bar.
 */
export const homeHero = {
  eyebrow: "ניסור, קידוח והריסה מבוקרת ביהלום",
  /** The H1 in two runs; `titleAccent` renders in the CTA colour. */
  title: "ניסור בטון וקידוח יהלום —",
  titleAccent: "חיתוך בקו מסומן, בלי שבירה",
  lead: "בטון פלוס — ניסור וקידוח בטון ביהלום בגוש דן והמרכז: פתחים לדלתות ולחלונות, מעברים לצנרת ולמזגן, ופתחים ברצפה ובתקרה.",
  callLabel: "התקשרו",
  whatsappLabel: "שלחו תמונה בוואטסאפ",
  /** The form is the third goal, after a call and WhatsApp — so a text link, not a button. */
  formPrefix: "או מלאו",
  formLabel: "טופס הצעת מחיר",
  // Followed by `hoursLines` — the hours are still 🔶 confirm in business-facts §A (plan D12).
  hoursLabel: "שעות פעילות:",
  chips: ["באלמנט נושא — רק עם מהנדס", "הבעלים בשטח", "חיתוך נקי ושקט"],
} as const;

/** One row of the homepage selector (GEO plan §5.2). */
export interface SelectorRow {
  /** GTM id. The `-whatsapp` suffix is what GA4's `contact_click` counts (ux-cro-security §4). */
  cta: `selector-${string}-whatsapp`;
  /** The link text: the need, worded for the page that owns the query (keyword-map §8). */
  need: string;
  /** One line, restating the target page's own copy. */
  answer: string;
  href: string;
  /** The WhatsApp prefill. «היי, הגעתי מדף הבית באתר…» tells a homepage lead from a job-page one. */
  whatsappText: string;
}

export interface HomeSelector {
  eyebrow: string;
  title: string;
  lead: string;
  /** Each row's WhatsApp button label — the site's own (the closing banner, the quote card). */
  whatsappLabel: string;
  rows: readonly SelectorRow[];
  /** The line under the list, to the `/services/` answer-block question. */
  other: RichText;
}

/**
 * «הצעת מחיר בלי טופס» (GEO plan §5.2): static links under the hero — no script, no pop-up. Each
 * row links the page that answers the need and offers a WhatsApp message that already names it.
 * Every answer restates live copy: the door, window, AC, dryer and hood job leads; the wall-removal
 * answer block with its partition rule; the floor-ceiling answer block; the wire-saw description;
 * the ממ״ד page's approved scope (Q13, Q14). `/services/` keeps its own `serviceChooser`.
 *
 * The slab and thick-element labels avoid the reserved «פתח למדרגות בתקרה» and «ניסור קורת בטון» —
 * re-point those two rows when the planned pages ship. The wall row says «קיר בטון» because the
 * wall-removal page leaves block walls out.
 */
export const homeSelector: HomeSelector = {
  eyebrow: "הצעת מחיר בלי טופס",
  title: "בחרו את העבודה — ההודעה בוואטסאפ כבר מוכנה",
  lead: "כל שורה מובילה לעמוד שמסביר את העבודה; כפתור הוואטסאפ שלידה פותח הודעה שאומרת לנו במה מדובר, ואתם רק מצרפים תמונה.",
  whatsappLabel: "שלחו וואטסאפ",
  rows: [
    {
      cta: "selector-door-whatsapp",
      need: "פתח לדלת בקיר בטון",
      answer: "ניסור יהלום עד מפלס הרצפה, במידות שקבעו ספק הדלת או מהנדס הקונסטרוקציה.",
      href: "/services/wall-sawing/door-opening/",
      whatsappText:
        "היי, הגעתי מדף הבית באתר ואשמח לקבל הצעת מחיר. העבודה: פתח לדלת בקיר בטון — חדש או הרחבה של פתח קיים. אשלח תמונה של הקיר ואת מידות הפתח.",
    },
    {
      cta: "selector-window-whatsapp",
      need: "חלון חדש או הגדלת חלון",
      answer: "ניסור במידת הפתח שנקבעה בכתב; הגוש נתמך מבפנים והאזור שמתחת לחלון מגודר.",
      href: "/services/wall-sawing/window-opening/",
      whatsappText:
        "היי, הגעתי מדף הבית באתר ואשמח לקבל הצעת מחיר. העבודה: חלון חדש, הגדלת חלון או הפיכת חלון לדלת בקיר בטון. אשלח תמונה של הקיר ואת המידות.",
    },
    {
      cta: "selector-ac-whatsapp",
      need: "חור למזגן",
      answer: "מעבר עגול לצנרת, לניקוז ולכבל — בנקודה, בקוטר ובשיפוע שמתקין המיזוג קבע.",
      href: "/services/core-drilling/air-conditioner/",
      whatsappText:
        "היי, הגעתי מדף הבית באתר ואשמח לקבל הצעת מחיר. העבודה: קידוח חור למזגן בקיר בטון. אשלח תמונה של הקיר ואת הנקודה והקוטר שהמתקין קבע.",
    },
    {
      cta: "selector-mamad-whatsapp",
      need: "מעבר למזגן או לצנרת בקיר ממ״ד",
      answer:
        "קדח למעבר בעל אישור פיקוד העורף, רק לפי הנחיה בכתב של מהנדס קונסטרוקציה; המעבר עצמו אינו כלול.",
      href: "/services/core-drilling/mamad/",
      whatsappText:
        "היי, הגעתי מדף הבית באתר ואשמח לקבל הצעת מחיר. העבודה: קידוח בקיר ממ״ד למעבר מזגן או צנרת. אשלח תמונה של הקיר, את פרטי המעבר שנבחר ואת הנחיית המהנדס אם כבר יש.",
    },
    {
      cta: "selector-dryer-whatsapp",
      need: "חור למייבש כביסה",
      answer: "חור יציאה עגול למייבש מפליט, בקוטר ובכיוון שבהוראות היצרן.",
      href: "/services/core-drilling/dryer-vent/",
      whatsappText:
        "היי, הגעתי מדף הבית באתר ואשמח לקבל הצעת מחיר. העבודה: חור יציאה למייבש כביסה. אשלח תמונה של הקיר ואת הקוטר שבהוראות היצרן.",
    },
    {
      cta: "selector-hood-whatsapp",
      need: "חור לקולט אדים או לוונטה",
      answer: "חור עגול לצינור של קולט שפולט החוצה או של ונטה, בקוטר שבהוראות היצרן.",
      href: "/services/core-drilling/range-hood/",
      whatsappText:
        "היי, הגעתי מדף הבית באתר ואשמח לקבל הצעת מחיר. העבודה: חור לקולט אדים או לוונטה. אשלח תמונה של הקיר ואת הקוטר שבהוראות היצרן.",
    },
    {
      cta: "selector-wall-whatsapp",
      need: "הורדת קיר בטון בדירה",
      answer:
        "מנתקים את הקיר מהתקרה ומהרצפה בניסור יהלום ומוציאים אותו בחלקים. מחיצת בטון מורידים אחרי שמהנדס אישר בכתב שאינה נושאת, וקיר נושא רק לפי תוכנית חתומה ובהיתר בנייה.",
      href: "/services/demolition/wall-removal/",
      whatsappText:
        "היי, הגעתי מדף הבית באתר ואשמח לקבל הצעת מחיר. העבודה: הורדת קיר בטון בדירה. אשלח תמונה של הקיר ושל מיקומו בדירה, ותוכנית מהנדס אם כבר יש.",
    },
    {
      cta: "selector-slab-whatsapp",
      need: "פתח ברצפה או בתקרה — למדרגות או לפיר",
      answer:
        "ניסור בעומק מבוקר לפי תוכנית קונסטרוקטור; החלק החתוך נתמך ומורד לקומה שמתחת ולא נופל.",
      href: "/services/floor-ceiling-sawing/",
      whatsappText:
        "היי, הגעתי מדף הבית באתר ואשמח לקבל הצעת מחיר. העבודה: פתח ברצפה או בתקרה מבטון. אשלח תמונה, את המידות ואת תוכנית המהנדס אם כבר יש.",
    },
    {
      cta: "selector-thick-whatsapp",
      need: "חיתוך קורה, עמוד או יסוד עבה",
      answer: "כבל יהלום, בלי מגבלת עומק חיתוך — אחרי תמיכה זמנית ולפי הנחיית מהנדס.",
      href: "/services/wire-saw/",
      whatsappText:
        "היי, הגעתי מדף הבית באתר ואשמח לקבל הצעת מחיר. העבודה: חיתוך קורה, עמוד או יסוד בטון. אשלח תמונה, מידות משוערות ואת הנחיית המהנדס אם כבר יש.",
    },
  ],
  other: ["עבודה אחרת? ", { text: "איך יודעים איזה שירות מתאים לעבודה שלי", href: "/services/" }],
};

/**
 * The core-service block (GEO plan §5.3) — the heading and intro of the homepage services section.
 * It replaces the grid's H2 «שירותי ניסור וקידוח בטון», which `/services/` owns (keyword-map §8), and
 * keeps the neutral «מחפשים קבלן ניסור בטון?» that `/` owns. The H2 is a statement: `TeamTeaser`
 * holds the page's one answer block. The second paragraph names and links each pillar, so it does
 * not repeat the `/services/` answer block; a ב־ prefix stays outside its link. The section closes
 * with the one hub anchor every section uses (§8.1).
 */
export const homeServices: { title: string; intro: readonly RichText[]; hubLink: ContextLink } = {
  title: "חיתוך בטון ביהלום: קיר, רצפה, תקרה ואלמנטים עבים",
  intro: [
    [
      "מחפשים קבלן ניסור בטון? בטון פלוס מתמחה בחיתוך בטון ביהלום ועובדת בגוש דן והמרכז, בבנייני מגורים מאוכלסים ובאתרי בנייה פעילים. אנחנו עובדים מול קבלני שיפוץ ובנייה, מהנדסים ומנהלי פרויקטים, וגם מול בעלי דירות וּועדי בתים. הערים ומה שמשתנה בין אתר לאתר מפורטים בעמוד ",
      { text: "אזורי השירות", href: "/service-areas/" },
      ".",
    ],
    [
      "השיטה נקבעת לפי האלמנט. פתח לדלת או לחלון בקיר נפתח ב",
      { text: "ניסור קירות בטון", href: "/services/wall-sawing/" },
      "; מעבר עגול לצנרת או למזגן — ב",
      { text: "קידוח בטון ביהלום", href: "/services/core-drilling/" },
      "; פתח ברצפה או בתקרה — ב",
      { text: "ניסור רצפות ותקרות בטון", href: "/services/floor-ceiling-sawing/" },
      ", כשהחלק החתוך נתמך ומורד ולא נופל; קורה, עמוד או יסוד עבה — ב",
      { text: "ניסור בכבל יהלום", href: "/services/wire-saw/" },
      "; ואלמנט שמסירים כולו — ב",
      { text: "פירוק והריסה מבוקרת", href: "/services/demolition/" },
      ". באלמנט נושא אנחנו חותכים רק לפי תוכנית חתומה של מהנדס קונסטרוקציה. בקידוח: מחיר לכל קידוח, ללא מינימום הזמנה — גם לקידוח בודד; ומה קובע את המחיר בשאר העבודות — בעמוד ",
      { text: "כמה עולה ניסור בטון", href: "/pricing/" },
      ".",
    ],
  ],
  hubLink: { label: "כל שירותי הניסור והקידוח", href: "/services/" },
};

/**
 * The homepage guides row (GEO plan §5.4, §8.4.2): four guides by slug — `components/GuidesRow.tsx`
 * reads each one's exact title from `articles` (two of them are frozen sentences, used word for
 * word) — then the hub. Text links only: a thumbnail would need a manifest placement, which only the
 * Media Studio toolkit writes (CLAUDE.md §15). The lead stays true when a new guide ships unsigned.
 */
export const homeGuides: {
  title: string;
  lead: string;
  slugs: readonly string[];
  hubLink: ContextLink;
} = {
  title: "ארבע שאלות שכדאי לברר לפני שמתחילים",
  lead: "כל מדריך פותח בתשובה קצרה וממשיך בפירוט, ומדריך שאור שוורץ קרא נושא את שמו.",
  slugs: ["engineer-approval", "sawing-vs-demolition", "mamad-drilling", "noise-hours"],
  hubLink: { label: "מדריכים לניסור וקידוח בטון", href: "/guides/" },
};

export interface Faq {
  q: string;
  a: string;
}

export const faqs: Faq[] = [
  {
    q: "כמה עולה ניסור בטון?",
    a: "אין מחיר אחד: המחיר נקבע לפי עובי הבטון וצפיפות הזיון, היקף החיתוך או מספר הקידוחים, הגישה לאתר והציוד הנדרש. בקידוח — מחיר לכל חור, ללא מינימום הזמנה. שלחו תמונה של הקיר ואת המידות, ונחזור עם הצעת מחיר ברורה.",
  },
  {
    q: "האם הניסור ביהלום יוצר הרבה רעש ואבק?",
    a: "ניסור ביהלום שקט ונקי משמעותית משיטות אחרות, ולכן מתאים גם לעבודה בבית מאוכלס, במשרד או בבניין פעיל.",
  },
  {
    q: "האם החיתוך פוגע ביציבות המבנה?",
    a: "לא. אנחנו עובדים מדויק ובמידת הצורך לפי הנחיות קונסטרוקטור, כך שהפתח נפתח בלי לסכן את יציבות המבנה.",
  },
  {
    // GEO plan §5.6, option B (approved by the user 2026-11-13 — logged under business-facts §K
    // Q6): durations are an open owner question, so the answer says what the time depends on and
    // states none. Renders on /, /pricing/ and in the FAQPage on /faq/. The /faq/ line «…לחזור
    // לשגרה באותו יום» is the same Q6 issue and stays until the owner decides.
    q: "כמה זמן לוקחת עבודת ניסור או קידוח?",
    a: "משך העבודה תלוי בגודל הפתח, בעובי הבטון ובצפיפות הזיון, במספר הקידוחים, בגישה לציוד ובשעות שבהן מותר לעבוד בבניין, ולעיתים גם בתמיכה שהחלק החתוך דורש. הערכת זמן ניתנת יחד עם הצעת המחיר, אחרי שרואים את העבודה.",
  },
  {
    q: "האם אתם מגיעים לאזור שלי?",
    a: "אנחנו פועלים בכל גוש דן והמרכז — מתל אביב, רמת גן וגבעתיים ועד פתח תקווה, הרצליה, כפר סבא, נתניה וראשון לציון. התקשרו ונבדוק זמינות לאזור שלכם.",
  },
];

/**
 * Reviews: the three placeholder testimonials (invented names/quotes) were REMOVED on
 * 2026-08-17 along with the /reviews/ route — a fabricated review is a Google policy
 * violation (docs/business-facts.md §B). When REAL, attributed customer reviews exist
 * (ideally from a Google Business Profile), reintroduce a `reviews` array + route then,
 * and only then consider Review/AggregateRating schema.
 */

/**
 * Every static content route, in one place — app/sitemap.ts derives the sitemap from
 * this list plus `services`. A new static page MUST be added here or it silently misses
 * /sitemap.xml (the build gate's parity check catches drift). `/thank-you/` is
 * deliberately absent: it is a noindex conversion target, not a content page.
 */
export const staticRoutes: string[] = [
  "/",
  "/services/",
  "/pricing/",
  "/service-areas/",
  "/about/",
  "/faq/",
  "/contact/",
  "/privacy/",
  "/accessibility/",
  // The knowledge hub index; article URLs come from `articles` in lib/articles (sitemap.ts).
  "/guides/",
  // The renderings' gallery and the home of the image disclosure note (CLAUDE.md §15).
  "/gallery/",
];

/**
 * Real per-route content dates for `<lastmod>` (backlog §1.2), ISO yyyy-mm-dd.
 *
 * Hand-maintained ON PURPOSE. `new Date()` at build time would stamp every URL as
 * freshly changed on every deploy, which makes the signal worthless — worse than
 * omitting it. **Bump a route's date only when its CONTENT actually changes**, not for
 * a styling tweak or a dependency bump. A route with no entry simply omits `lastmod`,
 * which is valid.
 */
export const routeUpdated: Record<string, string> = {
  // GEO plan §5 and §8 (approved 2026-11-13): the homepage hero, selector, core-service block,
  // guides row and new section order; the entity line in each static hero; the duration FAQ
  // answer (/, /pricing/, /faq/); the /pricing/ links on /services/, /about/, /faq/ and /guides/.
  "/": "2026-11-13",
  "/services/": "2026-11-13",
  "/pricing/": "2026-11-13",
  "/service-areas/": "2026-11-13",
  "/about/": "2026-11-13",
  "/faq/": "2026-11-13",
  "/contact/": "2026-11-13",
  "/privacy/": "2026-06-15",
  "/accessibility/": "2026-06-15",
  "/guides/": "2026-11-13",
  "/gallery/": "2026-10-29",
  // All five service pages were rewritten to depth in wave 2; the GEO plan blocks (hero lead,
  // «בקצרה», price drivers, buyer checks, chips, FAQ additions, in-copy links) landed 2026-11-13.
  "/services/wall-sawing/": "2026-11-13",
  "/services/core-drilling/": "2026-11-13",
  "/services/floor-ceiling-sawing/": "2026-11-13",
  "/services/wire-saw/": "2026-11-13",
  "/services/demolition/": "2026-11-13",
};

/** The ISO date a route's content last changed, or `null` if it is not tracked. */
export function updatedFor(path: string): string | null {
  return routeUpdated[path] ?? null;
}

/**
 * ISO `yyyy-mm-dd` → Israeli `dd/mm/yyyy` (CLAUDE.md §6).
 *
 * Deliberately string surgery rather than `Date`: `new Date("2026-08-17")` parses as UTC
 * midnight and can render as the previous day west of Greenwich. These are content dates,
 * not instants — they must not shift with the reader's timezone.
 */
export function formatDateIL(iso: string): string {
  const [y, m, d] = iso.split("-");
  return y && m && d ? `${d}/${m}/${y}` : iso;
}

/**
 * The areas we actually work in, typed rather than bare strings.
 *
 * ✅ Coverage resolved 2026-08-30 (owner): the service area is **גוש דן והמרכז**, matching
 * `schema.areaServed` exactly. ירושלים and מודיעין were removed from the list and the
 * "פריסה ארצית" claim was removed from `faqs` — all sources now agree.
 *
 * A wider claim than the business can actually service costs more than it wins: it does
 * nothing for proximity-weighted local ranking, and it generates leads that have to be
 * declined. Do not re-widen this without an owner decision and a business-facts §E update.
 *
 * `prefixed` carries the ב־ preposition already applied, because interpolating a bare
 * `ב${name}` is wrong the moment a name takes a definite article or an אזור qualifier
 * (`/local-seo-il` §7). `kind` drives the schema type when the silo lands — `City` for a
 * city, `AdministrativeArea` for a region.
 *
 * `slug` is the canonical URL form reserved for `/locations/[city]/` (roadmap sprint 4).
 * **No location page exists yet, so nothing may link to it.** It lives here so the names
 * have one agreed form when the silo is built — not because a route is waiting.
 */
export interface ServiceArea {
  slug: string;
  name: string;
  kind: "city" | "region";
  prefixed: string;
}

export const serviceAreas: ServiceArea[] = [
  { slug: "תל-אביב", name: "תל אביב", kind: "city", prefixed: "בתל אביב" },
  { slug: "רמת-גן", name: "רמת גן", kind: "city", prefixed: "ברמת גן" },
  { slug: "גבעתיים", name: "גבעתיים", kind: "city", prefixed: "בגבעתיים" },
  { slug: "בני-ברק", name: "בני ברק", kind: "city", prefixed: "בבני ברק" },
  { slug: "פתח-תקווה", name: "פתח תקווה", kind: "city", prefixed: "בפתח תקווה" },
  { slug: "גבעת-שמואל", name: "גבעת שמואל", kind: "city", prefixed: "בגבעת שמואל" },
  { slug: "חולון", name: "חולון", kind: "city", prefixed: "בחולון" },
  { slug: "בת-ים", name: "בת ים", kind: "city", prefixed: "בבת ים" },
  { slug: "ראשון-לציון", name: "ראשון לציון", kind: "city", prefixed: "בראשון לציון" },
  { slug: "הרצליה", name: "הרצליה", kind: "city", prefixed: "בהרצליה" },
  { slug: "רעננה", name: "רעננה", kind: "city", prefixed: "ברעננה" },
  { slug: "כפר-סבא", name: "כפר סבא", kind: "city", prefixed: "בכפר סבא" },
  { slug: "נתניה", name: "נתניה", kind: "city", prefixed: "בנתניה" },
  { slug: "ראש-העין", name: "ראש העין", kind: "city", prefixed: "בראש העין" },
];

const areaIndex = new Map(serviceAreas.map((a) => [a.name, a]));

/**
 * Resolve an area by name, failing the build if the name is unknown.
 *
 * The groups below used to repeat the city names as loose strings, so a typo rendered a
 * chip for a city we do not serve and nothing caught it. Now it stops `npm run build`.
 */
export function area(name: string): ServiceArea {
  const found = areaIndex.get(name);
  if (!found) {
    throw new Error(`Unknown service area "${name}" — add it to serviceAreas or fix the name.`);
  }
  return found;
}

/** Service areas grouped by real geography, for `/service-areas/`. */
export interface AreaGroup {
  title: string;
  note: string;
  areas: ServiceArea[];
}

export const serviceAreaGroups: AreaGroup[] = [
  {
    title: "תל אביב וגוש דן",
    note: "ליבת אזור הפעילות שלנו — הגעה שוטפת, כולל עבודה בבנייני מגורים מאוכלסים ובמשרדים פעילים.",
    areas: ["תל אביב", "רמת גן", "גבעתיים", "בני ברק", "חולון", "בת ים"].map(area),
  },
  {
    title: "מזרח גוש דן והשרון",
    note: "אזור עם שילוב של שכונות ותיקות ובנייה חדשה — לכל אחת מהן מאפייני בטון וגישה שונים.",
    areas: ["פתח תקווה", "גבעת שמואל", "ראש העין", "הרצליה", "רעננה", "כפר סבא", "נתניה"].map(area),
  },
  {
    title: "דרום גוש דן והשפלה",
    note: "עבודות שיפוץ ותשתית בערים הגדולות שמדרום וממזרח לתל אביב.",
    areas: ["ראשון לציון"].map(area),
  },
];

/** What actually changes between sites — true across the whole area, no per-city claims. */
export const areaLogistics: {
  title: string;
  text: string;
  icon: IconName;
  /** Optional follow-up link to the page that covers the topic in full. */
  link?: { text: string; href: string };
}[] = [
  {
    icon: "mapPin",
    title: "גישה, חניה ופריקת ציוד",
    text: "ציוד הניסור כבד ודורש גישה סבירה ונקודת פריקה. ברחובות צרים ובאזורים עם חניה מוסדרת אנחנו מתאמים מראש מקום לרכב העבודה, ובבניינים ללא מעלית שירות בודקים איך הציוד מגיע לקומה. שווה לומר לנו את הקומה ואת מצב הגישה כבר בשיחה הראשונה.",
  },
  {
    icon: "layers",
    title: "סוג הבנייה משתנה בין שכונה לשכונה",
    text: "בשכונות הוותיקות רווחת בנייה עם קירות בטון מזוינים בצפיפות, ובבנייה החדשה נפוצות תקרות דרוכות ורצפות בעובי אחר. שני המקרים דורשים גישה שונה: הראשון משפיע על משך הניסור, השני מחייב עבודה לפי תכנית כבלי הדריכה. לכן אנחנו שואלים על שנת הבנייה.",
  },
  {
    icon: "clock",
    title: "שעות עבודה מותרות",
    text: "את השעות שבהן מותר לבצע עבודות רועשות בבניין מגורים קובעות תקנות למניעת מפגעים (מניעת רעש), התשנ״ג–1992, וחוק עזר של רשות מקומית יכול לקבוע שעות אחרות; בבתים משותפים מתווספים לכך כללי הוועד. אנחנו עובדים בשעות המותרות באותה רשות ומתאמים מראש עם ועד הבית או עם מנהל הבניין כשצריך.",
    link: { text: "השעות לפי התקנות ולפי עיר", href: "/guides/noise-hours/" },
  },
  {
    icon: "drill",
    title: "מים, חשמל וניקוז",
    text: "רוב עבודות הניסור והקידוח מתבצעות ברטוב, ולכן נדרשת נקודת מים זמינה ותכנון לאן המים מתנקזים — במיוחד בקומות גבוהות ובעבודה מעל שכן. באתרים ללא חיבורים זמינים נבדוק מראש פתרון חלופי.",
  },
];

/**
 * The `PageHero` lead of six static pages (GEO plan §5.7, approved 2026-11-13). Each line names the
 * brand, what the business does and the area, and each is built differently — none uses the
 * «בטון פלוס [verb] … בגוש דן והמרכז» frame several job lines share. `/about/` already passed and
 * keeps its lead. On `/pricing/` the second sentence of the old lead follows the new line; the
 * `/contact/` line replaced the whole lead, so «— ונחזור אליכם» is gone (Q8). The phone stays out of
 * every string: the pages print it LTR-isolated. Placed after `serviceAreas`, whose length is the
 * count on `/service-areas/`.
 */
export const pageLeads = {
  services:
    "ניסור קירות, קידוח ליבות, ניסור רצפות ותקרות, ניסור בכבל יהלום והריסה מבוקרת: אלה חמישה שירותי ניסור וקידוח בטון ביהלום, ובטון פלוס מציעה את כולם בגוש דן והמרכז.",
  pricing:
    "בבטון פלוס אין מחירון קבוע: עבודות ניסור וקידוח בטון בגוש דן והמרכז מתומחרות לפי הבטון, ההיקף והגישה. בקידוח: מחיר לכל קידוח, ללא מינימום הזמנה — גם לקידוח בודד. כאן מפורט מה משפיע על המחיר, מה כלול ומה מתומחר בנפרד.",
  serviceAreas: `מנתניה ועד ראשון לציון: ${serviceAreas.length} הערים שבהן בטון פלוס מנסרת וקודחת בטון, כולן בגוש דן והמרכז, עם אותו ציוד ואותם כללי בטיחות.`,
  faq: "התשובות של בטון פלוס לשאלות שמגיעות אלינו לפני ניסור או קידוח בטון בגוש דן והמרכז: מתי צריך מהנדס, כמה רעש ואבק יש ומה קובע את המחיר.",
  contact:
    "בטלפון, בוואטסאפ או בטופס מבקשים מבטון פלוס הצעת מחיר לניסור, לקידוח או להריסה מבוקרת של בטון בגוש דן והמרכז; תמונה של הקיר עוזרת לנו להבין את העבודה.",
  guides:
    "מתוך העבודה בשטח, בניסור וקידוח בטון בגוש דן והמרכז, בטון פלוס מפרסמת כאן מדריכים להחלטות שלפני ההזמנה — מהנדס, היתר, ממ״ד ושעות עבודה — וכל מדריך מפנה לנוסח הרשמי כשיש כזה.",
} as const;

/** `/guides/` — under the pillar list of «מהמדריך לעבודה עצמה» (GEO plan §8.5). */
export const guidesPricingNote: RichText = [
  "הטבלה שמסכמת איך מתמחרים את חמשת השירותים — בעמוד ",
  { text: "כמה עולה ניסור בטון וממה מורכב המחיר", href: "/pricing/" },
  ".",
];

/**
 * ניסור יהלום מול שבירה בפטישון — the comparison an assistant can lift and a customer
 * can act on. Qualitative on purpose: these are general trade properties of the two
 * methods, not measured claims about this business.
 */
export interface ComparisonRow {
  criterion: string;
  sawing: string;
  breaking: string;
}

export const sawingVsBreaking: ComparisonRow[] = [
  {
    criterion: "דיוק הפתח",
    sawing: "קו ישר במידה מדויקת, קצוות חלקים",
    breaking: "קצוות משוננים, מידה משוערת",
  },
  {
    criterion: "רעידות במבנה",
    sawing: "כמעט ללא רעידות",
    breaking: "הלימות שמתפשטות בקירות ובתקרה",
  },
  {
    criterion: "סיכון לסדקים בסביבה",
    sawing: "נמוך — החיתוך ממוקד בקו",
    breaking: "גבוה יותר, במיוחד בקיר מזוין",
  },
  { criterion: "רעש", sawing: "מתמשך אך נמוך יחסית", breaking: "גבוה מאוד ובפרצים" },
  {
    criterion: "אבק",
    sawing: "מינימלי בחיתוך רטוב",
    breaking: "רב — נדרשת אטימה של החלל",
  },
  {
    criterion: "עבודה בבניין מאוכלס",
    sawing: "מתאים, בתיאום שעות",
    breaking: "מפריע משמעותית לשכנים",
  },
  {
    criterion: "עבודות גמר אחרי",
    sawing: "מעט — הפתח מוכן למשקוף",
    breaking: "תיקון קצוות וטיח לפני המשך",
  },
  {
    criterion: "מתאים במיוחד ל",
    sawing: "פתח מוגדר בקיר קיים, אלמנט נושא, סביבה רגישה",
    breaking: "פירוק מלא של אלמנט שאינו נושא, כשאין דרישת דיוק",
  },
];

/** Which diamond method fits which job — the equipment-choice table. */
export interface MethodRow {
  method: string;
  bestFor: string;
  limit: string;
}

export const methodSelection: MethodRow[] = [
  {
    method: "מסור דיסק על מסילה",
    bestFor: "פתחים מלבניים בקירות, רצפות ותקרות — דלתות, חלונות, מזגנים",
    limit: "עומק החיתוך מוגבל לפי קוטר הדיסק",
  },
  {
    method: "מסור יד יהלום",
    bestFor: "פתחים קטנים, פינות ומקומות שאין בהם מקום למסילה",
    limit: "פחות מדויק מחיתוך על מסילה, לעומק קטן",
  },
  {
    method: "קידוח ליבה (יהלום)",
    bestFor: "מעברים עגולים לצנרת, חשמל, מים, ביוב ותעלות מיזוג",
    limit: "חור עגול בלבד — לא מתאים לפתח מלבני",
  },
  {
    method: "כבל יהלום (Wire Saw)",
    bestFor: "קורות, עמודים, יסודות וקירות תומכים — אלמנטים עבים במיוחד",
    limit: "דורש קידוחי מעבר להשחלת הכבל ואזור עבודה מגודר",
  },
];

/**
 * `/faq/` — sentences after the notes under its two method tables (GEO plan §8.4.4, §8.5), each
 * its own paragraph: FAQ-1 under «ניסור יהלום מול שבירה בפטישון» (to the guide); FAQ-2 (to the
 * floor-ceiling pillar, restating its answer block) and FAQ-3 (to /pricing/) under «איזו שיטת יהלום
 * מתאימה לאיזו עבודה». Body copy, not FAQ answers — the FAQPage on /faq/ is unchanged.
 */
export const faqTableNotes: { sawing: readonly RichText[]; method: readonly RichText[] } = {
  sawing: [
    [
      "מתי כל אחת מהשיטות מתאימה לפתח מסוים, ומה להכין לפני שמחליטים — במדריך ",
      { text: "ניסור בטון או הריסה", href: "/guides/sawing-vs-demolition/" },
      ".",
    ],
  ],
  method: [
    [
      "גם פתח מלבני ברצפה או בתקרה, למשל לגרם מדרגות או לפיר, נפתח ב",
      { text: "ניסור רצפות ותקרות בטון", href: "/services/floor-ceiling-sawing/" },
      ": החלק המנוסר נתמך ומורד בצורה מבוקרת, והמידות והחיזוק נקבעים מראש על ידי קונסטרוקטור.",
    ],
    [
      "התשובות הקצרות על הצעת מחיר נמצאות בקבוצה ״תיאום, הצעת מחיר וביצוע״ למטה; הפירוט — ",
      { text: "מה כלול במחיר ומה מתומחר בנפרד", href: "/pricing/" },
      " — בעמוד העלויות.",
    ],
  ],
};

/** Topic-grouped FAQs for /faq/ — additional to the general `faqs` shown on the homepage. */
export interface FaqGroup {
  title: string;
  items: Faq[];
}

export const faqGroups: FaqGroup[] = [
  {
    title: "בטיחות ויציבות המבנה",
    items: [
      {
        q: "מתי חייבים אישור קונסטרוקטור לפתיחת פתח?",
        a: "בכל פתח באלמנט נושא: קיר נושא, קיר הקשחה, קיר ממ״ד, וכל פתח ברצפה או בתקרה. שם המהנדס קובע את מיקום הפתח, מידותיו והחיזוק סביבו — ואנחנו מבצעים לפי ההנחיה בלבד; ובקיר ממ״ד פיקוד העורף מחליט אם פתח מותר בכלל. בקיר חלוקה שאינו נושא בדרך כלל אין צורך באישור. כשיש ספק אם הקיר נושא, ההכרעה היא של מהנדס ולא של הקבלן.",
      },
      {
        q: "האם פתיחת פתח בקיר מחלישה את הבניין?",
        a: "פתח מתוכנן ומחוזק כהלכה אינו מחליש את המבנה — הוא חלק מהתכנון. מה שמסוכן הוא פתח לא מתוכנן: מידות שנקבעו בשטח, חיתוך של זיון קריטי, או ויתור על חיזוק. ניסור יהלום דווקא מקטין את הסיכון, כי הוא לא מעביר רעידות לשאר הקיר ולא יוצר סדקים מעבר לקו החיתוך.",
      },
      {
        q: "מה מיוחד בתקרה דרוכה?",
        a: "בתקרה דרוכה עוברים כבלי פלדה במתיחה גבוהה, וחיתוך שלהם מסוכן ופוגע בתקרה כולה. לכן בתקרות דרוכות עובדים אך ורק לפי תכנית כבלי הדריכה ובאישור מהנדס, ולעיתים אחרי סריקה לאימות מיקום הכבלים. בלי תכנית — לא קודחים ולא מנסרים.",
      },
    ],
  },
  {
    title: "רעש, אבק ועבודה בבית מאוכלס",
    items: [
      {
        q: "אפשר לנסר בטון בדירה שגרים בה?",
        a: "כן, וזה חלק גדול מהעבודות שלנו. ניסור יהלום אינו יוצר רעידות והרעש שלו נמוך משמעותית משבירה בפטישון, כך שאפשר לעבוד בבניין מאוכלס בשעות המותרות. נדרש לפנות את אזור העבודה, לכסות רהיטים ולתאם מראש עם השכנים כשמדובר בקיר משותף.",
      },
      {
        q: "כמה אבק נוצר בעבודה?",
        a: "בחיתוך רטוב כמעט ואין אבק — המים לוכדים את אבקת הבטון בזמן החיתוך. מה שדורש תכנון הוא דווקא המים: הגנה על הרצפה, איסוף, ומניעת זליגה לקומה שמתחת. כשמים אינם אפשריים, למשל במשרד מאויש או בחדר שרתים, עוברים לחיתוך יבש עם שאיבת אבק צמודה.",
      },
      {
        q: "צריך לפנות את הדירה בזמן העבודה?",
        a: "לא את כל הדירה — אבל כן את החדרים משני צידי הקיר או מעל ומתחת לאזור החיתוך. מומלץ לכסות רהיטים סמוכים ולנתק חשמל באזור העבודה. ברוב עבודות הניסור הביתיות אפשר לחזור לשגרה באותו יום.",
      },
    ],
  },
  {
    title: "תיאום, הצעת מחיר וביצוע",
    items: [
      {
        q: "מה כדאי להכין לפני שמתקשרים להצעת מחיר?",
        a: "ארבעה פרטים מייעלים את השיחה: מה העבודה (פתח לדלת, מעבר צנרת, פירוק מדרגות), עובי הקיר או הרצפה וסוג הבנייה, הקומה ומצב הגישה לציוד, והאם יש תכנית או אישור מהנדס. תמונה של האזור בוואטסאפ עוזרת מאוד — לרוב היא מספיקה כדי לתת הערכה ראשונית.",
      },
      {
        q: "האם אתם מפנים את פסולת הבטון?",
        a: "פינוי הבטון שנחתך אינו כלול בכל עבודה: כשצריך אותו, מסכמים אותו מראש והוא מופיע בהצעת המחיר. בסיום אנחנו מנקים את אזור העבודה ומוסרים אותו מסודר. פסולת בניין אחרת שכבר נמצאת באתר אינה חלק מהעבודה.",
      },
      {
        q: "אפשר לעבוד באתר בנייה פעיל בשלבי שלד?",
        a: "כן. אנחנו עובדים באופן שוטף מול קבלנים ומנהלי פרויקטים ומשתלבים בלוח הזמנים של האתר ובדרישות הבטיחות שלו. באתר פעיל התיאום המרכזי הוא זמינות הגישה לאזור העבודה ואספקת מים וחשמל.",
      },
    ],
  },
];

// serviceAreas moved above serviceAreaGroups (which now resolves through it) — see §areas.
