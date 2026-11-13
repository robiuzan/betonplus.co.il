---
name: conversion-cro
description: Lead conversion on betonplus — click-to-call above the fold, the sticky mobile bar, the Web3Forms lead form (per-field validation, WhatsApp fallback, the /thank-you/ conversion URL — all shipped 2026-08-17), full data-cta coverage, the remaining pricing-page and B2B-path gaps, and the honest-trust-signal gate. Use when conversions are weak, a page is missing its CTAs, or the form needs work. Triggers: "improve conversions", "CRO pass", "form validation", "thank you page", "add click-to-call", "why aren't leads tracked".
---

# Conversion

Three actions, in priority order: **phone call → WhatsApp → lead form.** The structural mechanics are
now in place (wave 1, 2026-08-17); the remaining gaps are proof and per-page depth.

## The current machine — don't regress any of it

- `FloatingCTA` is fixed bottom on mobile (call + WhatsApp), with the `pb-16 lg:pb-0` spacer on the
  wrapper around `<Footer />` (not on `<main>`) so it never covers the footer. Click-to-call is above
  the fold on every page.
- **Job pages** (`/services/<pillar>/<job>/`, 2026-10-24) carry the sticky quote card
  (`ServiceCtaCard`, `jobcard-*`), a body CTA (`job-*`) and `CtaBanner` (`finalcta-*`) — and all three
  WhatsApp links open with the job's own prefilled text (`whatsappText`), so a lead says which page it
  came from; the sticky bar stays generic. Each also has the "מה לשלוח לנו כדי לקבל הצעה" / "ממה מורכב
  המחיר" block (`JobQuoteChecklist`): what to send for a quote and what moves the price, in words.
- **The form** (`components/ContactForm.tsx`): per-field Hebrew errors tied via `aria-invalid` +
  `aria-describedby`, focus moves to the first invalid field, and `normalizeIsraeliPhone()` accepts
  every real Israeli format (05X / 0X landline / +972 prefixed, any separator) while rejecting
  non-numbers. Keep `noValidate` — the custom Hebrew messages are the point.
- **WhatsApp fallback:** on delivery failure the form renders a `wa.me` deep link prefilled with the
  user's own submission (`data-cta="form-whatsapp-fallback"`). The user's data going to the user's own
  app is fine; don't extend the pattern to anything else.
- **`/thank-you/`** is the confirmed-success destination — noindex, excluded from the sitemap, and the
  clean URL-based conversion for GA4/Ads. The form navigates there only after Web3Forms confirms.
- `trackEvent("lead_submit", { form: "lead" })` fires **only on confirmed success** — never on submit,
  and never in the dev simulation. No PII in `dataLayer`. Keep all three properties.
- The consent line links to `/privacy/`.
- **`data-cta` coverage is complete** — every `tel:`/`wa.me`/mailto/submit surface carries one,
  `{location}-{action}`: `header-call`, `hero-call`, `sidebar-*` (pillar quote card), `jobcard-*` and
  `job-*` (job pages), `article-*` (guides), `pricing-*`, `contact-*`, `footer-*`, `sticky-*`,
  `finalcta-*`, `form-submit`, `form-whatsapp-fallback`, `thankyou-*`. A new CTA without one is
  invisible to GTM forever (`/tracking-analytics`). Never rename a family — GA4 history is keyed on it.

## Remaining gaps

### `/pricing/` answers the cost question without a figure

Since 2026-10-24 `/pricing/` is "כמה עולה ניסור בטון? ממה מורכב המחיר" (nav "כמה זה עולה?"): cost
factors per service, a pricing-basis column (`pricingBasis`, heading "איך מתמחרים"), what to send for
a quote, and its own `pricing-call/whatsapp/form` CTAs. The owner decided on 2026-10-22 to publish
**no figures**, so price searches convert through the factors and the "send a photo" path, never
through a number. Don't add one back to "help conversions".

Two pricing terms **are** confirmed (owner, 2026-10-25, Q2) and are real conversion copy: drilling is
priced **per hole** and there is **no minimum charge** — "ללא מינימום — גם לקידוח בודד" is on the
trust bar, `/pricing/`'s core-drilling row ("אצלנו: מחיר לכל קידוח, ללא מינימום הזמנה"), the FAQ and
the AC page. Use it on single-hole jobs (AC, dryer vent, range hood) — still with no figure. The other
rows stay trade practice ("בענף") until the owner names his sawing unit; never imply a multi-hole
discount. **Removal of the cut concrete is not included on every job** (Q12) — it is set in the
quote, so a CTA or trust item never promises "פינוי כלול".

### One undifferentiated journey (growth plan, Phase 3)

Contractors and homeowners want different things. Contractors: availability, subcontractor terms,
insurance certificate (a question the site must not answer with a claim — the old "ביטוח צד ג׳" line
was not true and came off 2026-10-25), how the job is priced, a quote from a photo. Homeowners: is the building safe,
how much mess, what drives the cost. Concrete additions worth building when asked: a "send a photo on
WhatsApp for a quote" path, a stated response-time promise (**owner must confirm the promise first**),
and per-audience proof placement.

### Proof is still missing (backlog §7.2–7.6)

The form and CTAs can only convert the trust the page has earned. Still absent: photos of real work,
real reviews, verifiable credentials. All owner-supplied. (The named owner is on `/about/` since
2026-08-30; the insurance, "+1,000" and 2005 claims were not true and came off 2026-10-25.) The AI
illustrations of CLAUDE.md §15 make pages visual and show how the work is done, but they are not
proof and must not be sold as proof — a CTA never says "our work", "see our projects" or points at
`/gallery/` as evidence. On `/contact/` they sit below the form, never above it.

## The trust gate

Conversion work that adds pressure without adding proof makes the page worse. Before adding urgency
copy, badges or counters, check `docs/business-facts.md`:

- **Never write a testimonial, customer name, or quote.** The three invented ones this site once
  shipped were removed 2026-08-17 (backlog §7.1) — that mistake is permanent-stop-ship territory now.
  Real attributed reviews (ideally GBP) are the only way social proof returns.
- `+1,000 פרויקטים`, ביטוח צד ג׳ and "משנת 2005" / "מעל 20 שנה" are **not true** (owner,
  2026-10-25) and were removed from every surface — never put them back, not as a counter, a chip, a
  badge or a FAQ. Trust items come only from confirmed facts (the method, the owner's engineer rule and
  "איש שטח" line from his bio, the confirmed area).
- **No invented urgency** — no "X לקוחות החודש", no countdown timers.
- **No unsourced promises.** "מענה מהיר", "במהירות" (as a promise of our speed) and "ללא התחייבות"
  were removed from `CtaBanner`, the quote card, `ContactSection`, `/contact/` and `/thank-you/` on
  2026-10-24 — no such policy is on record (business-facts §C). They return only with the owner's
  confirmation.
- **No price figure** in or near a CTA — the site publishes none (owner decision 2026-10-22).
- **No byline the owner hasn't approved** — job pages and guides show "מאת אור שוורץ" only once
  `ownerApproved` is set, after he has read that page, and logged (business-facts §J). The 4 S1 job
  pages, the first 4 guides and the 5 service pages were approved 2026-10-25, the 6 S2 pages (3 jobs,
  3 guides, built unsigned 2026-10-26) on 2026-10-27; every new page needs its own approval date.
- **No legal shortcut as a hook** — "לא צריך היתר" next to a button without its conditions, who
  decides and the official source (`docs/content-standards.md` §6).
- The highest-value CRO change available is not a button colour — it is replacing absent proof with
  real proof. Escalate to the owner rather than substituting.

## Checklist

- [ ] Call and WhatsApp reachable without scrolling on every page, mobile and desktop.
- [ ] Every CTA carries a `data-cta` following `{location}-{action}`.
- [ ] Form errors stay per-field with `aria-invalid` + `aria-describedby` and focus management.
- [ ] Phone validation still accepts every real Israeli format.
- [ ] WhatsApp fallback intact on POST failure; `/thank-you/` still noindex and sitemap-excluded.
- [ ] `trackEvent` fires only on confirmed success.
- [ ] No trust signal on the page that `docs/business-facts.md` doesn't confirm — no promise words,
      no price figure, no unapproved byline.
- [ ] Job pages: WhatsApp prefill names this job; quote checklist present.
