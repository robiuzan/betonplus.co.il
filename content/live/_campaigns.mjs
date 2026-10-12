/**
 * betonplus.co.il — the announcement bar's lines and when each one shows, plus the one seasonal
 * card. Fleet live-kit register (3locksmiths.co.il/fleet/live-kit; the pilot's
 * content/enriched/_campaigns.mjs explains every field). Checked by
 * scripts/live/check-live-register.mjs before every build.
 *
 * ✅ APPROVED by the owner on 2026-10-12, on the fleet wording sign-off page — approved fingerprint
 *   27c8a0cb72c2 (sha256 of _campaigns.mjs + _updates.mjs as approved). A wording change needs a
 *   new approval; the build refuses a register without its `approved` stamp.
 *
 * THE RULES (fleet-wide, and this site's)
 *   - A tip must be something this site already says: `source` quotes the sentence, in the file
 *     that holds it, and the gate checks the sentence is still there. The SEASON is the only
 *     thing added: when a tip shows, never what it says.
 *   - No offers, prices, hours, availability, speed, emergency, warranty, insurance, tenure,
 *     project counts, coverage or reviews (live.config.mjs claims + the fleet list). Nothing here
 *     is 🔶 in docs/business-facts.md. This business is NOT open 24/7 — no line implies it is.
 *   - No shelter (ממ״ד) wording in any seasonal surface; the wartime line is `reduced`, below.
 *   - One row: a seasonal line ≤ 46 characters as read (with its link label); evergreen ≤ 70.
 *   - Never type a phone number: {phone}, {whatsapp:<word>}.
 *   - Quiet days silence every line; Shabbat and chag silence the seasonal ones (the fleet
 *     calendar, content/live/_calendar.json — synced from the pilot, never edited here).
 *   - from/until carry Israel's offset for that date: +03:00 until 25/10/2026, +02:00 from then
 *     until 26/03/2027, +03:00 again until 31/10/2027, +02:00 after.
 */
const campaigns = {
  approved: "2026-10-12 — Robi (owner), fleet wording sign-off page, fingerprint 27c8a0cb72c2",
  ui: { close: "סגירה" },

  // From 1024px whenever nothing seasonal shows, and the JavaScript-off state. A photo of the wall
  // is what this site asks for first, everywhere — the guides end on exactly this offer.
  evergreen: {
    topbar: {
      text: "שלחו תמונה של הקיר ב{whatsapp:וואטסאפ} ונגיד אם זה ניסור, הריסה, או קודם מהנדס",
    },
    source:
      "lib/articles/sawing-vs-demolition.ts — ״שלחו תמונה של הקיר בוואטסאפ ונגיד לכם אם זה ניסור, הריסה, או קודם מהנדס.״",
  },

  // The fleet's pre-written wartime line (wording confirmed for 3locksmiths 2026-10-04), shown
  // only while the status switch says `reduced`, on every page. Confirmed for THIS business by
  // the owner on 2026-10-12 (fleet wording sign-off page): בטון פלוס keeps working under Home
  // Front Command restrictions.
  reduced: {
    topbar: { text: "פועלים בכפוף להנחיות פיקוד העורף" },
    source:
      "3locksmiths.co.il docs/business-facts.md §D.12 (wording confirmed by the owner 2026-10-04) · fleet rollout decision 2026-10-11 · confirmed for betonplus.co.il by the owner 2026-10-12 (fleet wording sign-off page)",
  },

  windows: [
    // After the Tishrei holidays the renovation season restarts — contractors and homeowners plan
    // openings. The guide's own question, and the season's one card.
    {
      id: "after-chagim-2026",
      variant: "after-chagim",
      kind: "seasonal",
      from: "2026-10-18T08:00:00+03:00",
      until: "2026-11-29T00:00:00+02:00",
      priority: 30,
      topbar: {
        text: "מתי צריך אישור קונסטרוקטור לפתיחת פתח?",
        link: { label: "למדריך", href: "/guides/engineer-approval/" },
      },
      dialog: {
        title: "מתכננים פתח בקיר אחרי החגים?",
        body: "במחיצה שאינה נושאת אין צורך במהנדס, אבל כשיש ספק אם הקיר נושא, הספק עצמו הוא הסיבה להזמין אותו.",
        call: "חייגו {phone}",
        whatsapp: "וואטסאפ",
        link: { label: "מתי צריך מהנדס", href: "/guides/engineer-approval/" },
        capDays: 14,
      },
      source:
        "lib/articles/engineer-approval.ts — ״מתי צריך אישור קונסטרוקטור לפתיחת פתח?״ · ״במחיצה שאינה נושאת אין צורך במהנדס, אבל כשיש ספק אם הקיר נושא, הספק עצמו הוא הסיבה להזמין אותו.״",
    },

    // The pre-Pesach renovation rush: most of the building is home, so the neighbours hear it.
    {
      id: "pre-pesach-2027",
      variant: "pre-pesach",
      kind: "seasonal",
      from: "2027-02-28T08:00:00+02:00",
      until: "2027-04-21T12:00:00+03:00",
      priority: 20,
      topbar: {
        text: "שיפוץ לפני פסח? תיאום מראש חוסך תלונות",
        link: { label: "למדריך", href: "/guides/engineer-approval/" },
      },
      source:
        "lib/articles/engineer-approval.ts — ״ניסור יהלום שקט יחסית ובלי רעידות, אבל הוא עדיין עבודה שנשמעת, ותיאום מראש חוסך תלונות באמצע היום.״",
    },

    // Spring into the heat: air-conditioner installations, each one a hole through concrete.
    {
      id: "ac-season-2027",
      variant: "ac-season",
      kind: "seasonal",
      from: "2027-04-29T08:00:00+03:00",
      until: "2027-08-01T00:00:00+03:00",
      priority: 20,
      topbar: {
        text: "מזגן חדש? אמרו לנו מה צריך לעבור בחור",
        link: { label: "פרטים", href: "/services/core-drilling/" },
      },
      source:
        "lib/site.ts — ״אמרו לנו מה צריך לעבור בחור ואנחנו נתאים את קוטר הקידוח, כולל מרווח לשרוול ולאיטום.״ · ״מקטרים קטנים למעבר כבל או צינור בודד ועד קטרים גדולים למעברי תעלות מיזוג ואוורור.״ (the core-drilling FAQ on /services/core-drilling/)",
    },

    // Before the 5788 holidays: renovations race to finish — the plan still comes first.
    {
      id: "before-chagim-2027",
      variant: "before-chagim",
      kind: "seasonal",
      from: "2027-08-15T08:00:00+03:00",
      until: "2027-10-01T12:00:00+03:00",
      priority: 20,
      topbar: {
        text: "לפני החגים: תוכנית קודם, ניסור לפיה",
        link: { label: "למדריך", href: "/guides/opening-and-stability/" },
      },
      source: "lib/articles/opening-and-stability.ts — ״תוכנית קודם, ניסור לפיה, ואז המבנה בטוח.״",
    },

    // After the 5788 holidays (and the memorial day that follows them): the season restarts.
    {
      id: "after-chagim-2027",
      variant: "sawing-or-demolition",
      kind: "seasonal",
      from: "2027-10-26T08:00:00+03:00",
      until: "2027-11-28T00:00:00+02:00",
      priority: 20,
      topbar: {
        text: "ניסור בטון או הריסה — מה מתאים לפתח שלי?",
        // "מדריך", not "למדריך": the guide's own question is 40 characters, and the row holds 46.
        link: { label: "מדריך", href: "/guides/sawing-vs-demolition/" },
      },
      source: "lib/articles/sawing-vs-demolition.ts — ״ניסור בטון או הריסה — מה מתאים לפתח שלי?״",
    },
  ],
};

export default campaigns;
