/**
 * betonplus.co.il — the homepage updates strip (fleet live-kit). The newest three show after the
 * trust bar; /assets/live.js (and the calm script) hide the strip once the newest item is 45 days
 * old, so a quiet month shows nothing rather than old news. A new item is a real content change.
 *
 * Each item: { date: "YYYY-MM-DD" (the day it went live, never in the future), text (≤ 140, no
 * typed phone number, no price, no promise), href (a page of this site), linkLabel (≤ 18),
 * source (the fact it rests on) }. One item per date. scripts/live/check-live-register.mjs
 * enforces it. Never a customer, street, review, count, price or response time.
 *
 * Adding an item does NOT bump routeUpdated["/"] in lib/site.ts — the strip is not the page's
 * content, and the sitemap's <lastmod> must not move for it.
 *
 * ✅ APPROVED by the owner on 2026-10-12, on the fleet wording sign-off page — approved fingerprint
 *   27c8a0cb72c2 (sha256 of _campaigns.mjs + _updates.mjs as approved). A wording change needs a
 *   new approval; the build refuses a register without its `approved` stamp.
 * ⚠ The newest item is 16/09/2026: from 31/10/2026 the strip hides itself until a newer real
 *   item is added.
 */
const updates = {
  approved: "2026-10-12 — Robi (owner), fleet wording sign-off page, fingerprint 27c8a0cb72c2",
  heading: "מה חדש באתר",
  items: [
    {
      date: "2026-09-16",
      text: "באתר יש עכשיו מדריכים: מתי צריך אישור קונסטרוקטור, האם פתח פוגע ביציבות המבנה, ניסור מול הריסה, וקידוח יבש או רטוב.",
      href: "/guides/",
      linkLabel: "לכל המדריכים",
      source:
        "lib/articles/*.ts — the four guides (datePublished 2026-09-06), live since the 2026-09-16 deploy (commit ecbcc75; ops logs/deploys.csv 2026-09-16T04:54Z)",
    },
    {
      date: "2026-08-31",
      text: "בעמוד האודות: אור שוורץ, הבעלים, מספר בגוף ראשון איך הוא עובד בשטח ולמה הוא עוצר כשאין תוכנית מהנדס.",
      href: "/about/",
      linkLabel: "לעמוד האודות",
      source:
        "lib/site.ts owner — his own words, supplied 2026-08-30 with consent to publish his name; shipped in 9ae3b8e, deployed 2026-08-31 01:41 Israel time (ops logs/deploys.csv 2026-08-30T22:41Z)",
    },
  ],
};

export default updates;
