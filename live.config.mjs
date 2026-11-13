/**
 * The fleet live-kit's settings for betonplus.co.il — the announcement bar, the seasonal card and
 * the homepage updates strip (3locksmiths.co.il/fleet/live-kit, owner decision 2026-10-11). Read by
 * components/live/Live.tsx and by every scripts/live/ gate. The registers themselves are
 * content/live/_campaigns.mjs and content/live/_updates.mjs.
 */
const config = {
  site: "betonplus.co.il",
  url: "https://betonplus.co.il",
  dir: "content/live",
  siteConfig: "site.config.json",

  /**
   * Calm pages: no seasonal line, no card (a safety or wartime line still shows). Exact paths, or
   * prefixes ending in "*". The conversion page (noindex) and the two legal pages. No page here
   * tells the reader to call 100/101/102, and there are no emergency pages.
   *
   * The 404 is not listed: Cloudflare serves out/404.html under the visitor's own mistyped path,
   * so a path rule can never match it. It marks itself calm instead — app/not-found.tsx renders
   * `<div data-live-calm-page hidden />` (kit README step 5a) — and its body already offers the
   * call and the services.
   */
  calm: [
    "/thank-you/",
    "/privacy/",
    "/accessibility/",
    // Shelter pages: no seasonal promotion beside Home Front Command rules. Confirmed by the
    // owner 2026-10-27 (business-facts Q10); the wartime line still shows.
    "/guides/mamad-drilling/",
    "/services/core-drilling/mamad/",
  ],
  /**
   * No card here, but the bar is normal: the lead form page — the card would compete with it.
   * (live.js also never opens the card while any form field has focus, so the homepage form is
   * covered without listing "/".)
   */
  noDialog: ["/contact/"],

  /**
   * Sources a register line may never cite (files, or folders ending in "/"): the image manifest's
   * alt texts and captions describe AI renderings — illustrations, never a record of a job — so no
   * tip may rest on one (CLAUDE.md §15).
   */
  forbiddenSources: ["content/images/"],

  /** The homepage strip sits in the site's own container (app/globals.css `.container-x`). */
  updatesContainerClass: "container-x",

  /**
   * This site's own ⛔ patterns, on top of the fleet's (lib/live/claims.mjs). Every 🔶 row of
   * docs/business-facts.md and every unconfirmed value in lib/site.ts / site.config.json, written as
   * STEMS so a rewording cannot slip past: no surface may state any of them. Applied to every
   * visible register string by scripts/live/check-live-register.mjs.
   *
   * Reworked by the 2026-10-11 review: the first stems caught the exact phrasings but only 26 of 126
   * near-misses — "מעל עשרים שנה", "קבלן ותיק", "סביב השעון", "מגיעים מהר", "גם בירושלים", "מאות
   * פרויקטים" and the site's own "בלוח הזמנים שסוכם" all passed (now 126 of 126, with no hit on the
   * draft or on the guides' own advice). Three traps shape the rules:
   *   - no `\b` (ASCII-only in JavaScript): a short stem that also sits inside an innocent word gets
   *     an explicit edge, `(?:^|[\s,.!?:;()–—-])` before and `(?=$|[\s,.!?:;()–—-])` after — "זמין"
   *     is inside "להזמין" / "המזמין", "מחר" inside "מתומחר", "ותק" inside "ותקרות";
   *   - final letters: "תשלום" does not match "תשלומים", nor "רישיון" "רישיונות" — `[םמ]`, `[נן]`;
   *   - advice is not a claim: the guides say "מומלץ לכסות", "ממליצים על סריקה", "בזמן החיתוך",
   *     "במינימום רעש", "שוחק מהר", "שכונות ותיקות" — those stems need their claim context.
   * They were also written to stand in for four fleet rules that had lost their backslashes and
   * matched nothing: arrival-hours-or-days, free-or-financing, reviews-or-volume, rank-or-score.
   * The kit fixed those (re-synced 2026-10-12; they fire again, and no line here trips them); the
   * site's own rules below are stricter and stay.
   *
   * Mutation-tested 2026-10-12 (kit README step 1) with a fresh set: 120 near-miss rewordings of
   * every 🔶 row, fed through findClaim(text, true, claims) — the 2026-10-11 stems caught 44 of them
   * (36.7%); these rules catch 120 of 120. Three further sets were written AFTER each widening and
   * run before any tuning against them: they caught 24 of 36, 22 of 35 and 24 of 32 (≈ 63–75% —
   * the honest estimate for a rewording nobody has tried yet), and every family they exposed was
   * then closed (all 223 now caught). Zero hits on every visible string of the registers, and
   * zero on the 1,009 visible sentences of the export that make no 🔶 claim. A stem list is a net,
   * not a proof: the owner's line-by-line approval stays the control.
   * The misses were whole families: tenure in other words ("שנים רבות", "צוות מנוסה", "חצי יובל",
   * "מאז שנת אלפיים וחמש"), counts without a number ("המון פרויקטים", "לקוחות רבים"), prices
   * without a sign ("ב-190 בלבד", "שקלים בודדים", "משתלם"), availability ("בכל שעה", "פנויים
   * השבוע", "שעות גמישות", "ביום אחד"), every guarantee ("מבטיחים", "לכל החיים"), credentials beyond
   * the insurance words ("סיווג", "הכשרה", "מהנדס בצוות"), profiles ("מידרג", "Google"),
   * equipment brands, and regions spelled without their article ("בגליל ובנגב", "ושומרון"). The
   * same review found the 2026-10-11 stems hitting the site's own innocent sentences: "מהיר" on
   * the wire saw's cable speed and on the guides' method comparisons, "לילה" inside "הגלילה",
   * "זמינה" on a water point, "צד שלישי" on the privacy page's form service, "עמידה ב" on legal
   * compliance. Four more traps, so:
   *   - a word that is also a measure or a tool: "גליל" (the core is a cylinder), "משקל"
   *     (contains "שקל"), "מבטיח" (the guides' "the plan ensures") — those take their claim form only;
   *   - a stem that is a promise only with a subject: "זמינים" (we) vs "חיבורים זמינים", "מהיר"
   *     (the service) vs "מהיר יותר" (the method);
   *   - a negation is not a claim: "אין כרגע צילומים של עבודות" (the accessibility statement);
   *   - what the fleet rule already blocks stays the fleet's: "באותו יום" is there, not here.
   * Kept on purpose: "בהקדם", "ללא התחייבות", "בלוח הזמנים" — the site's own sentences that use
   * them DO make the 🔶 promise.
   */
  claims: [
    // §A: "founded 2005" / "מעל 20 שנה" — not true (owner, 2026-10-25), removed from the site — and
    // the owner's own "למעלה מעשור", which ships only in his exact sentence — no tenure claim of any length, in digits or in words, nor
    // experience in other words ("שנים רבות", "צוות מנוסה", "דור שני", "עבר עשיר"). "מנוסה" takes
    // edges: "מנוסר" (sawn) is everywhere in the guides.
    {
      id: "tenure",
      re: /2005|משנת|מאז\s*(?:שנת\s*)?\d|מאז שנ(?:ת|ות)|שנות ה(?:אלפיים|תשעים|שמונים|שבעים|שישים)|אלפיים ו\S+|מעל\s*\d+\s*שנ|\d+\s*\+?\s*שנ(?:ה|ים|ות)|(?:עשר|עשרים|שלושים|ארבעים|חמש|שש|שבע|שמונה|תשע)(?:ה|ת)?\s+(?:ו?\S+\s+)?שנ(?:ה|ים|ות)(?=$|[\s,.!?:;()–—-])|שנים של ניסיון|שנות (?:ניסיון|ותק|פעילות|עבודה)|שנה ניסיון|(?:המון|הרבה|שפע|עשרות|רב|עשיר|עצום|מצטבר|מוכח|ארוך|ממושך|רחב)\s+ניסיון|ניסיון\s+(?:רב|של|עשיר|עצום|מצטבר|מוכח|ארוך|ממושך|רחב|בן|מעשי)|ניסיונ(?:נו|ם|ו)(?=$|[\s,.!?:;()–—-])|צברנו|בעלי ניסיון|(?:^|[\s,.!?:;()–—-])[והבלש]?מנוס(?:ה|ים|ות)(?=$|[\s,.!?:;()–—-])|שנים רבות|רבות שנים|(?:במשך|מזה|כבר|לאורך|מלפני)\s+(?:ה)?שנים|עשרות שנים|עשור|יובל|דור (?:שני|שלישי|רביעי|המשך|שלם)|דורות|עבר (?:עשיר|ארוך|מקצועי|מוכח)|מסורת (?:משפחתית|של|ארוכה)|ותיקים|(?:קבל[נן](?:י|ים)?|צוות|עסק|חברה|מקצוע|מנסר(?:ים)?|אנחנו|אנו|ספק(?:ים)?)\s+(?:\S+\s+)?ו?ותיק|ו?ותיק(?:ים|ה)?\s+ב(?:תחום|ענף|שוק|מקצוע)|(?:^|[\s,.!?:;()–—-])[וה]?ו?ותיקי(?=$|[\s,.!?:;()–—-])|(?:^|[\s,.!?:;()–—-])[והבלמש]{0,2}ותק(?=$|[\s,.!?:;()–—-])|(?:מה|מן ה)מאה (?:ה)?(?:קודמת|שעברה|ה-?20|העשרים)/,
    },
    // §B: "+1,000 פרויקטים בוצעו" — not true (owner, 2026-10-25), removed — no project, job or customer count, in digits or in words,
    // nor a count without a number ("המון פרויקטים", "לקוחות רבים", "אינספור פתחים").
    {
      id: "project-count",
      re: /1,?000|אלף|אלפיים|\d[\d,]*\s*\+|\+\s*\d|פרויקטים בוצעו|\d[\d,.]*\s*(?:פרויקט|עבוד|לקוח|פתחים|קירות|קידוחים|חורים|מבנים|בניינים|בתים|דירות|משפחות|אתרים|הזמנות|קבלנים)|(?:^|[\s,.!?:;()–—-])[והבלמשכ]{0,2}(?:מאות|עשרות|אלפי|רבבות|מאה|מאתיים)\s+(?!ק״ג|קילו|ס״מ|סנטי|מ״מ|מילי|מטר|מ״ר|טון|גרם|ליטר|אחוז|שני|שנו|מעלו|שקל|ש״ח)\S|(?:המון|הרבה|אינספור|שלל|(?:מספר|כמות|היקף)\s+(?:רב|רבה|עצום|עצומה|גדול|גדולה|אדיר|אדירה|ענק|מרשים|מרשימה|גבוה)\s+של|לא מעט)\s+(?:\S+\s+)?(?:פרויקט|עבוד|לקוח|פתח|קירות|קידוח|חור|מבנ|בניינ|בתים|דיר|משפח|אתר|הזמנ|קבלנ)|(?:פרויקט|עבוד|לקוח|פתח|קידוח|חור|בניינ|מבנ|דיר|משפח|אתר|הזמנ|קבלנ)\S*\s+רב(?:ים|ות)(?=$|[\s,.!?:;()–—-])|אינספור|(?:^|[\s,.!?:;()–—-])[וש]?עבדנו(?=$|[\s,.!?:;()–—-])/,
    },
    // §B: "ביטוח צד ג׳" — not true (owner, 2026-10-25), removed — licences, certificates, registration,
    // training, standards, an engineer on staff. "צד שלישי" only as insurance cover: the privacy
    // page's "שירות צד שלישי" is the form provider.
    {
      id: "insurance-or-licence",
      re: /ביטוח|מבוטח|פוליס|צד ג|(?:לצד|נזקי צד|כלפי צד)\s*שלישי|רי?שיו[נן]|תעוד|הסמכ|מוסמ|מורש|קבלן רשום|קבלנים רשומים|רשומ(?:ים|ה)? בפנקס|רשום בפנקס|פנקס הקבלנים|רשם הקבלנים|קבל[נן](?:י|ים)? מוכר|(?:עם|בעלי|בעל|כולל)\s+רישוי|רישוי (?:מלא|עסק)|סיווג|הכשר(?:ה|ות)|הוכשר|קורס (?:מקצועי|מפעילי|הסמכה|בטיחות)|מהנדס(?:ים)?\s+(?:\S+\s+)?(?:בצוות|משלנו|צמוד|מטעמנו|שלנו|קבוע|קבועים|במשרה|בחברה|מלווה|מלווים|פנימי)|צוות (?:של )?מהנדסים|מאושרים (?:על ידי|ע״י|ע"י|מטעם)|משרד העבודה|משרד הבינוי|(?:עומדים|עומד|עומדת|עונים|עונה)\s+(?:\S+\s+)?(?:בתקן|בתקנים|התקן|התקנים|תקן|תקנים|לתקן|לתקנים)|\bISO\b|(?:אישור|היתר|תעודת|הסמכת)\s+(?:\S+\s+)?(?:עבודה בגובה|מפעיל|מנופאי|בטיחות)|עבודה בגובה|(?:קבל[נן](?:י|ים)?|אנשי מקצוע|איש מקצוע|מקצוענים|מנסרים|צוות|עסק|חברה|ספק)\s+(?:\S+\s+)?מוכר(?:ים|ה|ת)?(?=$|[\s,.!?:;()–—-])/,
    },
    // §C: ₪150 למ״ר / ₪190 למ׳ (a price, with or without the sign or the unit: "ב-190 בלבד",
    // "שקלים בודדים"), costs, budget and savings ("משתלם", "חוסכים כסף", "עלויות נסתרות"), minimum
    // call-out, travel fee, payment terms ("שוטף +30", "חשבונית", "בהקפה"), VAT, "ללא התחייבות".
    // "שקל" takes edges without a מ- prefix: "משקל" (weight) is in the guides.
    {
      id: "price-terms",
      re: /₪|ש״ח|ש"ח|למ״ר|למ׳|מע״מ|החל\s+מ-?\s*\d|(?:^|[\s,.!?:;()–—-])[וכבל]{0,2}מע[״׳"']?מ(?=$|[\s,.!?:;()–—-])|\d[\d,.]*\s*(?:ש״ח|שקל(?:ים)?)?\s*ל(?:מטר|מ״ר|מ׳|מ״א|יחידה|פתח|קידוח|חור|שעה|יום)|\d[\d,.]*\s*(?:בלבד|ומעלה|ואילך)|(?:^|[\s,.!?:;()–—-])[ובלכה]{0,2}שקל(?:ים)?(?=$|[\s,.!?:;()–—-])|מינימום (?:הזמנה|עבודה|לעבודה|קריאה|הגעה|לחיוב)|מחיר מינימום|(?:ללא|בלי|אין)\s+(?:מינימום|התחייבות|חיוב|עלות)|(?:לא|ללא|בלי|אין|אפס)\s+(?:\S+\s+)?(?:תוספת|תוספות|חיובים)(?=$|[\s,.!?:;()–—-])|(?:^|[\s,.!?:;()–—-])(?:נגבה|גובים|נגבית|ייגבה|יגבה)(?=$|[\s,.!?:;()–—-])|דמי (?:הגעה|ביקור|נסיעה)|תשלו[םמ]|(?:לשלם|משלמ\S*)\s+(?:רק|אחרי|בסוף|בסיום|מראש|במזומן|באשראי|לפי|בהעברה|ב-?\d)|תמחור|מתומחר|תעריף|משתלמ|חסכוני|(?:^|[\s,.!?:;()–—-])[ובלהמש]{0,2}עלויות(?=$|[\s,.!?:;()–—-])|תקציב|חשבוני(?:ת|ות)|(?:עלויות|חיובים|תשלומים|תוספות|הפתעות)\s+נסתר|שוטף\s*(?:\+|פלוס)|(?:^|[\s,.!?:;()–—-])ב?(?:הקפה|מזומן)(?=$|[\s,.!?:;()–—-])|חיסכון (?:של |ב)?(?:כסף|עלויות|הוצאות|אלפי|שקל|\d)|(?:חוסכ|לחסוך|נחסוך)\S*\s+(?:\S+\s+)?(?:כסף|בכסף|עלויות|בעלויות|הוצאות|בהוצאות|שקל|אלפי|אלפים)|(?:הצעה|הצעת מחיר|הצעתנו)\s+(?:\S+\s+)?(?:לא|שאינה|אינה)\s+מחייבת|(?:לא|אינה|אינו)\s+מחייב(?:ת|ים)?\s+(?:אתכם|אותך|אותכם|אתכן|לכלום|בכלום|בשום)/,
    },
    // §A: the hours (א׳–ה׳ 07:00–18:00 · ו׳ 07:00–13:00) are 🔶 — and NOT 24/7, so no hours, days
    // or availability promise of any kind. "זמין" only as a promise about US — after a subject
    // ("אנחנו זמינים") or before a when/where ("זמינים גם בערב", "בוואטסאפ"): the site's own
    // "נקודת מים זמינה", "חיבורים זמינים" and "כל השירותים זמינים בכל אזורי הפעילות" are not
    // promises, and "להזמין" / "המזמין" (ordering) stay allowed. "לילה" takes an edge ("הגלילה").
    {
      id: "hours-or-availability",
      re: /\d{1,2}:\d{2}|24\s*[/\-–×x]\s*7|24 שעות|עשרים וארבע|כל (?:שעות )?היממה|מסביב לשעון|סביב השעון|שעות (?:ה)?(?:פעילות|פתיחה)|[א-ו]׳\s*[–-]\s*[א-ו]׳|ימים בשבוע|כל (?:ימות|ימי) השבוע|פתוחים|(?:^|[\s,.!?:;()–—-])[והש]?פתוח(?=$|[\s,.!?:;()–—-])|(?:אנחנו|אנו|צוות|הצוות|נציג\S*|טכנאי\S*|מנסר\S*|קבלן|הקבלן|בעל(?:י)? (?:ה)?מקצוע)\s+(?:\S+\s+){0,2}זמי[נן]|(?:^|[\s,.!?:;()–—-])[ובלש]?זמי[נן](?:ים|ה)?\s+(?:גם|תמיד|כמעט|עכשיו|כעת|היום|מחר|השבוע|סביב|לאורך|במהלך|עד|לכם|עבורכם|בשבילכם|במיוחד|מסביב|24|מ-?\d|ב(?:כל (?:שעה|שעות|עת|רגע|זמן|יום|ימות|ימי)|ערב|ערבים|לילה|לילות|שבת|שישי|חג|חגים|סופ|טלפון|וואטסאפ|ווטסאפ|ווצאפ|נייד)|ל(?:כל|עבודות|עבודה|קריאות|פניות|שיחות|שאלות|ייעוץ|הגעה|ביצוע))|^\s*זמינים|זמינות (?:גבוהה|מלאה|מיידית|מהירה|גמישה|רציפה|קבועה|תמידית|שוטפת|מירבית|מרבית|מקסימלית|24|של|בכל|לאורך)|תמיד\s+(?:\S+\s+)?(?:עונ|זמינ|פה|כאן|נגיע|מגיע|חוזר|נחזור|נענה|איתכם)|(?:^|[\s,.!?:;()–—-])[ובלש]?הזמינ(?:ים|ות)(?=$|[\s,.!?:;()–—-])|כבר עכשיו|בשבת|מוצ״ש|מוצאי (?:שבת|חג)|בחג|בשישי|ביום שישי|בימי שישי|בערבים|(?:^|[\s,.!?:;()–—-])[ובל]?(?:ה)?(?:לילה|לילות)(?=$|[\s,.!?:;()–—-])|בשעות (?:ה)?(?:בוקר|ערב|לילה|צהריים|נוחות|שנוחות|שמתאימות|גמישות)|סופ״ש|סופ"ש|סופי שבוע|סוף (?:ה)?שבוע|בחגים|חול המועד|חוה״מ|(?:התראה|הודעה) קצרה|ערבי (?:חג|שבת|חגים)|(?:^|[\s,.!?:;()–—-])[וב]?ערב (?:חג|שבת)|(?:^|[\s,.!?:;()–—-])[ובל]?(?:ה)?שבתות(?=$|[\s,.!?:;()–—-])|(?:^|[\s,.!?:;()–—-])[ובל]?(?:כל|בכל)\s+(?:שעה|שעות|עת|רגע|הזמן|יום|ימות|ימי)(?=$|[\s,.!?:;()–—-])|גמיש(?:ים|ה|ות)?\s+(?:ב|ל)?(?:שעות|זמנים|מועד|מועדים|תיאום|ימים)|(?:שעות|זמנים|מועדים)\s+(?:\S+\s+)?גמיש|בשעה (?:שנוחה|שמתאימה)|פנוי(?:ים|ה|ות)?\s+(?:ל|ב|השבוע|היום|מחר|עכשיו|כעת)|(?:תור|תורים|מקום|זמן|מועד|מועדים|חלון|חלונות)\s+(?:\S+\s+)?פנוי|(?:אנחנו|אנו|צוות|הצוות)\s+(?:\S+\s+)?פנוי/,
    },
    // Speed and emergency promises — nothing on record supports one. (A superset of the kit's own
    // "arrival-hours-or-days" rule; "באותו יום" is left to that rule.) "מהר" / "מיד" only after a
    // verb of service: the guides use them for tools ("שוחק מהר") and for the clean edge ("להמשיך
    // מיד למשקוף"). "מהיר" only as the SERVICE's speed ("שירות מהיר", "נחזור במהירות", "מהיר
    // ומדויק"): the site compares methods ("רטוב ... מהיר יותר", "היא מהירה וזולה") and describes
    // the wire saw's cable ("נע במהירות גבוהה"). "כונן" takes an edge ("מתכוננים").
    {
      id: "speed-or-emergency",
      re: /חירום|דחו[ףפ]|דחיפ|בהול|בהילות|מיידי|מייד|בהקדם|עוד היום|באותו (?:ה)?(?:בוקר|ערב|שבוע)|בו ביום|למחרת|(?:^|[\s,.!?:;()–—-])[והלכב]?מחר(?=$|[\s,.!?:;()–—-])|(?:^|[\s,.!?:;()–—-])(?:עוד|כבר)\s+(?:ה|ל)?(?:השבוע|היום|הערב|הלילה|מחר|החודש|הבוקר|הצהריים)|תוך\s*(?:\d+\s*)?(?:דקות|שעות|שעתיים|שעה|יום|יומיים|ימים|שבוע|שבועיים|ימי עבודה)|(?:ב|תוך|בתוך)\s*(?:כמה|מספר|מס׳|מעט|פחות מ-?\s*\S*)\s+(?:דקות|שעות|ימים|ימי עבודה)|ביום (?:אחד|עבודה אחד)|בחצי יום|זמן (?:קצר|שיא|תגובה|הגעה|מענה)|תוך זמן|במהרה|זריז|אקספרס|(?:ללא|בלי)\s+(?:המתנה|תור|תורים|עיכוב|לחכות|להמתין|זמן המתנה|רשימת המתנה)|(?:שירות|מענה|תגובה|הגעה|ביצוע|טיפול|פתרון|תיאום|חזרה|מסירה|סיום|עבודה|ניסור|קידוח|חיתוך|פירוק|הריסה|זמינות|הצעה|הצעת מחיר)\s+(?:\S+\s+)?(?:מהיר(?:ה|ים|ות)?|במהירות)(?!\s+(?:יותר|גבוהה|גבוה))|מהירות (?:תגובה|הגעה|מענה|ביצוע|שירות|טיפול)|(?:^|(?<!היא|הוא|זה|זו)[\s,.!?:;()–—-])[וה]?מהיר(?:ה|ים|ות)?\s+ו|^\s*(?:ה)?מהיר(?:ה|ים)?(?=$|[\s,.!?:;()–—-])|(?:דיוק|איכות|מקצועיות|אמינות|יעילות)\s+ומהירות|(?:מגיע|עונ|חוזר|נחזור|נגיע|נענה|מתחיל|נתחיל|יוצא|נצא|להגיע|לחזור|לענות|להגיד|נגיד|מטפל|נטפל|מבצע|נבצע|מסיימ|נסיים|מתאמ|נתאם)\S*\s+(?:\S+\s+)?(?:מהר|מיד|במהירות|בהקדם)(?=$|[\s,.!?:;()–—-])|(?:^|[\s,.!?:;()–—-])[ובלה]?(?:כונן|כוננים|כוננות|תורנות|תורן)(?=$|[\s,.!?:;()–—-])|חילוץ|לחלץ|לכודים|קריס(?:ה|ת|ות)|(?:אנחנו|אנו|צוות|הצוות|טכנאי\S*|מנסר\S*)\s+(?:\S+\s+)?בדרך(?=$|[,.!?:;()–—-]|\s+(?:אליכם|אליך|לאתר|אל))/,
    },
    // §E: coverage is גוש דן והמרכז, 14 named cities (✅ owner, 2026-08-30) — never national, never a
    // region or a city outside it (ירושלים and מודיעין were removed that day), nor "and beyond".
    // The area groups' own "השרון" and "השפלה" (lib/site.ts serviceAreaGroups) are confirmed and
    // stay allowed, and so does "בדרום גוש דן". Regions match with or without their article
    // ("בגליל", "ושומרון"), but "גליל" alone is the drill core ("משאיר במרכז גליל"), and
    // "רחובות" is a city only at the end of a list item ("ברחובות צרים" is streets).
    {
      id: "coverage",
      re: /ארצי|בכל (?:רחבי )?(?:הארץ|ישראל)|כל הארץ|בכל (?:אזור|עיר)(?=$|[\s,.!?:;()–—-])|לכל (?:אזור|עיר|מקום|הערים|היישובים)|מכל מקום|בכל מקום|בכל (?:הערים|היישובים|יישוב)|פריסה|מהצפון|מהדרום|מצפון\s+(?:ו?עד\s+)?ל?דרום|צפון ודרום|הצפון והדרום|(?:^|[\s,.!?:;()–—-])ב(?:צפון|דרום)(?!\s+(?:גוש|תל|ה?מרכז|ה?שרון|ה?שפלה|ה?עיר|רמת|פתח|ראשון))|(?:^|[\s,.!?:;()–—-])(?:ו?ל|וב|מה|לה|בה|וה)(?:צפון|דרום)(?=$|[,.!?:;()–—-]|\s+(?:ה?ארץ|הרחוק|ו))|צפון הארץ|דרום הארץ|(?:גוש דן|המרכז|האזור|תל אביב|השרון|השפלה|הסביבה)\s+ומעבר|ומעבר (?:לגוש|למרכז|לאזור|לשרון|לשפלה)|(?:^|[\s,.!?:;()–—-])ו?עד\s+\S+(?:\s+\S+)?\s+ומעבר|ומעבר\s*$|(?:וגם|גם)\s+מחוץ|מחוץ ל(?:גוש|מרכז|אזור)|יו״ש|יהודה ושומרון|(?:^|[\s,.!?:;()–—-])(?:[ובלמ]{0,2}ה(?:גליל|נגב|שומרון|גולן|ערבה|קריות)|[ובלמ]{1,2}(?:גליל|נגב|שומרון|גולן))(?=$|[\s,.!?:;()–—-])|(?:^|[\s,.!?:;()–—-])[ובלמ]{0,2}(?:ירושלים|מודיעין|חיפה|באר.?שבע|אשדוד|אשקלון|חדרה|נס ציונה|קרי?ית\s+\S+|עפולה|טבריה|נהריה|כרמיאל|אילת|לוד|רמלה|יבנה|עכו|צפת|הוד השרון|רמת השרון|אור יהודה|יהוד|שוהם|אלעד|גני תקווה|סביון|באר יעקב|קדימה|כפר יונה|אבן יהודה|גדרה|מזכרת בתיה|זכרון יעקב|קיסריה|בית שמש|מבשרת|מעלה אדומים|אריאל|טייבה|כפר קאסם|צור יגאל|כוכב יאיר|חריש|אור עקיבא|פרדס חנה|טירת כרמל|יקנעם|נצרת|בית שאן|נתיבות|דימונה|אופקים|רהט|קצרין)(?=$|[\s,.!?:;()–—-])|(?:^|[\s,.!?:;()–—-])[ובל]{0,2}רחובות(?=$|[,.!?:;()–—-]|\s+ו)/,
    },
    // §B: no real reviews exist (the fabricated ones were removed 2026-08-17; the clause
    // "שהלקוחות חוזרים אליו וממליצים" on 2026-09-01). "מומלץ" / "ממליצים" only as praise of the
    // business: the guides advise with them ("מומלץ לכסות רהיטים", "ממליצים על סריקה").
    {
      id: "social-proof",
      re: /המלצות|המלצה חמה|המלצת לקוח|ממליצ(?:ים|ות|ה)?\s+(?:\S+\s+)?(?:עלינו|עליו|עליה|עליהם|בחום)|(?:כולם|לקוחות|הלקוחות|לקוחותינו|קבלנים|הקבלנים|חברים)\s+(?:\S+\s+)?(?:ממליצ|אוהב|מעריכ|מרוצ|משבח|מתלהב|מספרים|אומרים|מעיד)|(?:ה)?לקוחות שלנו|לקוחותינו|[הי]?מליצו\s+(?:\S+\s+)?על(?:ינו|יו|יה|יהם)|וממליצ(?:ים|ות|ה)?(?=$|[\s,.!?:;()–—-])|(?:קבל[נן](?:י|ים)?|חברה|צוות|עסק|ספק|מנסר(?:ים)?|שירות|מקצוע)\s+(?:\S+\s+)?ה?מומל[צץ]|המומלצ|מומלץ ביותר|מומלצים|(?:^|[\s,.!?:;()–—-])[וה]?מרוצ(?:ים|ה|ות)(?=$|[\s,.!?:;()–—-])|שביעות רצון|ביקורות|ביקורת (?:חיובית|מעולה|מצוינת)|חוו(?:ת|״)\s*ד(?:עת)?\s+(?:מעולות|טובות|חיוביות|מצוינות|מצויינות|מדהימות|נלהבות|של לקוחות|לקוחות|מלקוחות)|ציון (?:מושלם|מלא|גבוה|מעולה|מקסימלי|ממוצע)|דירוג|מדורג|כוכבים|פה לאוזן|חוזרים אלי|(?:לקוחות|הלקוחות)\s+(?:\S+\s+)?חוזרים|(?:מספרים|אומרים) עלינו|מוניטין|שם טוב/,
    },
    // lib/site.ts trustStats / processSteps / differentiators and the about page: on-time and
    // no-surprises promises have no source — in the site's own words too ("בלוח הזמנים שסוכם",
    // "שמגיע בזמן"). "בזמן" followed by a noun is "during" ("בזמן החיתוך") and stays allowed, and
    // "עמידה ב" only with a schedule — the privacy page's "עמידה בדרישות חוקיות" is compliance.
    {
      id: "on-time-promise",
      re: /מגיעים בזמן|מסיימים בזמן|(?:מגיע|מסיימ|מסיים|גומר|מוסר|להגיע|לסיים|נגיע|נסיים)\S*\s+(?:\S+\s+)?בזמן|(?:^|[\s,.!?:;()–—-])ו?בזמן(?=$|[,.!?:;)]|\s+ו(?!ב?כסף))|בדיוק בזמן|תמיד בזמן|בזמנים|עמידה ב(?:לוח|לוחות|זמנים|מועד|מועדים|יעד|יעדים|תאריך|דדליין|הבטחה|התחייבות)|עומדים ב(?:לוח|זמנים|מועד)|בלוח (?:ה)?זמנים|לוחות (?:ה)?זמנים|במועד|(?:ללא|בלי)\s+(?:הפתעות|עיכוב|עיכובים|דחיות|איחור)/,
    },
    // Not a claim, a sensitivity rule (site survey 2026-10-11): shelter wording stays out of every
    // seasonal surface — "ממ״ד" in any spelling and the protected room by any of its names. The
    // wartime line is the top-level `reduced` entry, worded by the owner.
    {
      id: "shelter-wording",
      re: /ממ״ד|ממ"ד|ממ׳׳ד|ממ״ק|ממ׳׳ק|ממ״מ|מיגון|מקלט|מוגן|חדר ביטחון/,
    },
    // §D: no photographs or videos of this business's own work, team or equipment exist (🔶) — no
    // line may point at them. Not a bare "גלריה": in this trade it is also the mezzanine ("בניית
    // גלריה"); not a bare "ניסרנו": the guides narrate procedure ("אחרי שניסרנו את ההיקף"); and
    // not a negation — the accessibility statement says "אין כרגע צילומים של עבודות".
    {
      id: "work-photos",
      re: /גלריית (?:עבודות|תמונות|פרויקטים)|(?<!אין\s+(?:\S+\s+)?)(?:תמונות|צילומים|צילומי)\s+(?:מ|של\s+)?(?:ה)?(?:עבודות|פרויקטים|שטח|עבודה|ביצוע|צוות|ציוד)|(?:תמונות|צילומי)\s+לפני\s*(?:ו|\/|-|–)?\s*אחרי|(?:עבודות|פרויקטים|פתחים|קידוחים|חורים|ניסורים)\s+ש(?:ביצענו|ניסרנו|קדחנו|עשינו|פתחנו|הרסנו)|גלריה (?:של|עם)\s+(?:\S+\s+)?(?:עבודות|פרויקטים|פתחים|תמונות|קידוחים)|אלבום|תיק עבודות|פורטפוליו|(?:ראו|צפו|הציצו|תראו|היכנסו)\s+(?:\S+\s+){0,2}(?:ה)?(?:עבודות|פרויקטים|תמונות|גלרי|סרטונ)|(?:סרטונ(?:ים)?|סרטון|וידאו|סרטי)\s+(?:מ|של\s+)?(?:ה)?(?:שטח|עבודות|עבודה|פרויקט|ביצוע|ניסור|קידוח|אתר)|(?:תמונות|צילומים|צילומי|סרטונ\S*|וידאו)\s+(?:\S+\s+){0,3}(?:ש|ו)?(?:ניסרנו|קדחנו|ביצענו|עשינו|פתחנו|הרסנו|פירקנו|חתכנו)/,
    },
    // §A / §F: the legal entity, a street address, an office, a warehouse or branches, a Google
    // Business Profile and any off-site profile or listing (`sameAs: []`) are all 🔶 — no line may
    // assert one exists. Google in Latin letters only as a place to find us: the privacy page names
    // "Google Analytics"; "פרופיל" only as a business profile ("פרופיל פלדה" is a steel section).
    {
      id: "entity-or-profiles",
      re: /בע״מ|ח״פ|ח\.פ|סניפ|המשרד(?:ים)? שלנו|רח(?:וב|׳)\s+\S+\s+\d|גוגל|פייסבוק|אינסטגרם|טיקטוק|יוטיוב|לינקדאין|ב-?\s*[Gg]oogle|[Gg]oogle (?:Maps|Business|Reviews|My)|[Ff]acebook|[Ii]nstagram|[Tt]ik ?[Tt]ok|[Yy]ou[Tt]ube|[Ll]inked[Ii]n|[Ww]aze|ווייז|מידרג|[Mm]idrag|דפי זהב|[Bb]144|חברה רשומה|רשם החברות|עוסק (?:מורשה|פטור)|עסק משפחתי|(?:משרד|מחסן|מפעל|סניף|חנות|אולם תצוגה|מוקד|בסיס)\S*\s+(?:\S+\s+)?(?:שלנו|הראשי)|(?:^|[\s,.!?:;()–—-])[ובל]?ה(?:משרד|משרדים|מחסן|מפעל|מוקד)\s+(?:שלנו\s+)?ב|משרד(?:י)?נו|מחסננו|כתובתנו|הכתובת שלנו|פרופיל (?:ה)?עסקי|(?:ה)?פרופיל שלנו|עסק שלי|כרטיס (?:ה)?עסק|עקבו אחרינו|רשתות (?:ה)?חברתיות|(?:^|[\s,.!?:;()–—-])ב?רשתות(?=$|[,.!?:;()–—-])/,
    },
    // No rank, no score, no "the best" — a superset of the kit's "rank-or-score" rule (written
    // while that rule was inert; it works again since the 2026-10-12 re-sync).
    {
      id: "rank-or-best",
      re: /מספר\s*1(?!\d)|מס[׳']\s*1(?!\d)|מקום ראשון|\d[.,]\d\s*ב?גוגל|ציון\s*\d|הכי (?:טוב|טובים|מומלץ|זול|מקצועי|מקצועיים|מנוסה|מנוסים|אמין|אמינים|מהיר)|הטוב(?:ים|ה)?\s+(?:ביותר|ב(?:גוש|אזור|תחום|ארץ|מרכז|עיר))|המוביל(?:ים|ה)?(?=$|[\s,.!?:;()–—-])|(?:^|[\s,.!?:;()–—-])ו?מובילים(?=$|[\s,.!?:;()–—-])|מוביל(?:ים|ה)?\s+ב(?:תחום|ארץ|אזור|גוש|מרכז|ישראל|שוק)|ללא תחרות|אין כמונו|(?:קבלן|הקבלן|חברה|החברה|עסק|העסק|צוות|הצוות|מנסר\S*|ספק|הספק)\s+(?:\S+\s+)?(?:ה)?יחיד(?:ים|ה)?(?=$|[\s,.!?:;()–—-])|(?:ה)?יחיד(?:ים|ה)? (?:ב(?:גוש|אזור|מרכז|ארץ|תחום|ישראל)|ש(?:מציע|עושה|נותן|מבצע))/,
    },
    // §C: a warranty is "not claimed" — so no guarantee, money-back or durability promise either
    // (the fleet's "guarantee" / "warranty" rules catch "מובטח" and "אחריות" only). "מבטיח" in
    // the singular is the guides' "the plan ensures" ("הניסור מבטיח שהוצאתם בדיוק…") and stays
    // allowed; "מבטיחים" / "נבטיח" / "הבטחה" are ours. "סיכון" only as "no risk".
    {
      id: "guarantee-or-durability",
      re: /(?:^|[\s,.!?:;()–—-])ו?(?:מבטיחים|נבטיח|הבטחנו)(?=$|[\s,.!?:;()–—-])|(?:^|[\s,.!?:;()–—-])[ובה]?הבטח(?:ה|ות|תנו)(?=$|[\s,.!?:;()–—-])|מתחייב(?:ים|ת|ות)?|נתחייב|התחייבות (?:ל|ש|שלנו|מלאה)|מחויבים ל|עומדים מאחורי|(?:ללא|בלי|אפס|אין)\s+(?:כל\s+)?סיכון|החזר (?:כספי|מלא|כסף)|כסף בחזרה|נחזיר (?:את )?(?:ה)?כסף|לכל החיים|לנצח|לתמיד|לשנים (?:רבות|ארוכות|קדימה)|לעשרות שנים|יחזיק(?:ו)?\s+(?:\S+\s+)?(?:שנים|לשנים|מעמד|לנצח)|עמיד(?:ים|ה|ות)?\s+(?:\S+\s+)?(?:לשנים|לאורך|לנצח|לתמיד|ל?כל החיים)|עמידות (?:לאורך|לשנים|לטווח)|(?:לא|שלא|אף פעם לא)\s+(?:\S+\s+)?(?:יי?סדק|יי?סדקו|ייפגע|יתפרק|יזוז)(?=$|[\s,.!?:;()–—-])|(?:מאה|100)\s*(?:%|אחוז)|אחוזי (?:הצלחה|דיוק|שביעות)|(?:לא|שלא|אל)\s+(?:\S+\s+)?(?:משלמים|תשלמו|תשלם)(?=$|[\s,.!?:;()–—-])|(?:ללא|בלי)\s+לשלם|(?:ה)?(?:הגעה|נסיעה|ביקור|ייעוץ|בדיקה|הובלה|פינוי)\s+(?:\S+\s+)?עלינו(?=$|[\s,.!?:;()–—-])/,
    },
    // No equipment brand or country of make appears anywhere on the site, so any one would be an
    // unconfirmed claim about this business's kit ("ציוד הילטי", "ציוד גרמני מתקדם").
    {
      id: "brand-or-origin",
      re: /הילטי|הוסקוורנה|האסקוורנה|טירוליט|מקיטה|דיוולט|סדימה|פנטרודר|[Hh]ilti|[Hh]usqvarna|[Tt]yrolit|[Mm]akita|[Bb]osch|[Dd]e[Ww]alt|[Cc]edima|[Pp]entruder|[Bb]rokk|(?:ציוד|מסור|מסורים|מסורי|מקדח|מקדחים|מקדחי|להב|להבים|להבי|מכונות|מכונה|כלים|כלי)\s+(?:\S+\s+)?(?:גרמני|שוודי|איטלקי|יפני|אירופאי|אמריקאי|מיובא|מקורי)|(?:תוצרת|מתוצרת|מיוצר ב|ייצור)\s*(?:גרמניה|שוודיה|איטליה|יפן|אירופה|ארה״ב|חוץ|חו״ל)/,
    },
  ],
  /**
   * The page a quoted file renders, so a guide-based tip must link to that guide (the gate checks
   * it): lib/articles/<slug>.ts → /guides/<slug>/, app/<route>/page.tsx → /<route>/. Files that
   * feed many pages (lib/site.ts, components/) answer null.
   */
  pageOfSource: (file) => {
    const a = /^lib\/articles\/([a-z0-9-]+)\.ts$/.exec(file);
    if (a && a[1] !== "index" && a[1] !== "types") return `/guides/${a[1]}/`;
    const p = /^app\/((?:[a-z0-9-]+\/)*)page\.tsx$/.exec(file);
    return p ? `/${p[1]}` : null;
  },
  allowClaims: [],
};

export default config;
