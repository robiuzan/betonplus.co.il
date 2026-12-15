"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Icon from "@/components/Icon";
import { services, site } from "@/lib/site";
import { trackEvent } from "@ishub/site-kit/analytics";
import {
  TOKEN_WAIT_MS,
  TURNSTILE_SITE_KEY,
  newIdempotencyKey,
  nowMs,
  postLead,
  waitForLeadAppStart,
  type LeadAppFields,
} from "@/lib/lead-app";
import { whenTurnstileReady } from "@/lib/turnstile";

type Status = "idle" | "submitting" | "error";

interface FieldErrors {
  name?: string;
  phone?: string;
}

/**
 * Lead/quote form. Delivers via Web3Forms (https://api.web3forms.com/submit) so leads arrive
 * by email with no backend (static export). The PUBLIC access key comes from the manifest
 * (site.formAccessKey), with a NEXT_PUBLIC_WEB3FORMS_KEY env override for local dev; the delivery
 * inbox (site.email) is set in the Web3Forms dashboard. Includes a honeypot for spam protection.
 *
 * Conversion path: confirmed success → trackEvent("lead_submit") → navigate to /thank-you/
 * (the URL-based conversion GA4/Ads can count). Delivery failure → offer a WhatsApp deep link
 * prefilled with the user's own submission, so the lead is never simply lost.
 *
 * Every submit also posts the lead to the WebSquad lead app (lib/lead-app.ts), in parallel with
 * Web3Forms. The visitor sees success — and `lead_submit` fires — when EITHER post succeeds; the
 * failure block (with the WhatsApp fallback) shows only when both fail. The lead-app post is guarded
 * by a Cloudflare Turnstile check that loads on the first touch of the form, and carries an
 * idempotency key that stays the same while the visitor retries the same submission. After the
 * e-mail confirms, the visitor waits only until the lead-app request has started
 * (waitForLeadAppStart, at most TOKEN_WAIT_MS from submit); the request is `keepalive`, so it
 * finishes after the navigation.
 *
 * dataLayer contract (docs/data-tracking-infrastructure.md §3): `form_error` when validation
 * blocks a submit (which field, never its value), `lead_fallback` when delivery failed and the
 * WhatsApp fallback is shown, `lead_submit` only on confirmed delivery. No PII in any of them.
 * All three go through `trackFormEvent` below, which sends the full parameter shape every time.
 */
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_KEY = site.formAccessKey ?? process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

/**
 * Normalize an Israeli phone number for delivery. Accepts everything a real customer
 * types — 055-6601006, 0556601006, +972556601006, 03-1234567, spaces/dashes/dots —
 * and returns bare digits (leading 0), or null only when it cannot be a phone number.
 */
function normalizeIsraeliPhone(raw: string): string | null {
  let digits = raw.replace(/[\s\-().]/g, "");
  if (digits.startsWith("+972")) digits = `0${digits.slice(4)}`;
  else if (digits.startsWith("972")) digits = `0${digits.slice(3)}`;
  return /^0\d{8,9}$/.test(digits) ? digits : null;
}

/**
 * Push one of the three form events with the FULL parameter shape, every time.
 *
 * GTM merges each dataLayer push into a single persistent model, so a key set by an earlier
 * event survives until something overwrites it. Sending only the keys that apply would attach a
 * previous `form_error`'s `field: "phone"` to a later successful `lead_submit` — the conversion
 * still counts, but its parameters silently describe a different event. Passing `undefined` for
 * the keys that do not apply overwrites the stale value, and GA4 omits undefined parameters
 * rather than reporting them as empty.
 *
 * Verified against container GTM-KWGGH438 v5, whose GA4 event tag reads `form`, `reason` and
 * `field` as Data Layer Variables with no default value.
 */
function trackFormEvent(
  event: "lead_submit" | "lead_fallback" | "form_error",
  params: { reason?: "delivery" | "no_key"; field?: "name" | "phone" } = {},
): void {
  trackEvent(event, { form: "lead", reason: undefined, field: undefined, ...params });
}

export default function ContactForm() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [fallbackHref, setFallbackHref] = useState<string | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  // ── WebSquad lead app: Turnstile token + idempotency key ──────────────────────────────────
  const turnstileHost = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const checkStarted = useRef(false);
  const token = useRef("");
  const tokenWaiters = useRef<Array<(t: string) => void>>([]);
  /** One key per submission: kept across retries of the same content, new for a changed one. */
  const attempt = useRef<{ key: string; signature: string } | null>(null);

  /** Load Turnstile and render the widget. Once per form, on its first touch. */
  function startCheck() {
    if (checkStarted.current) return;
    checkStarted.current = true;
    whenTurnstileReady(() => {
      const host = turnstileHost.current;
      if (!host || !window.turnstile || widgetId.current) return;
      widgetId.current = window.turnstile.render(host, {
        sitekey: TURNSTILE_SITE_KEY,
        language: "he",
        theme: "light",
        size: "flexible",
        // Managed mode passes silently for most visitors; the box shows only when it must ask.
        appearance: "interaction-only",
        callback: (t: string) => {
          token.current = t;
          tokenWaiters.current.splice(0).forEach((resolve) => resolve(t));
        },
        "expired-callback": () => {
          token.current = "";
        },
        "error-callback": () => {
          token.current = "";
        },
      });
    });
  }

  /** The current token, or "" if none arrives within `ms`. */
  function waitForToken(ms: number): Promise<string> {
    if (token.current) return Promise.resolve(token.current);
    return new Promise((resolve) => {
      const timer = setTimeout(() => resolve(""), ms);
      tokenWaiters.current.push((t) => {
        clearTimeout(timer);
        resolve(t);
      });
    });
  }

  /** A token works once: drop it and ask Turnstile for a fresh one (for a retry). */
  function resetCheck() {
    token.current = "";
    if (widgetId.current && window.turnstile) {
      try {
        window.turnstile.reset(widgetId.current);
      } catch {
        /* the widget is already gone */
      }
    }
  }

  // Free the widget when the form goes away.
  useEffect(
    () => () => {
      if (widgetId.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetId.current);
        } catch {
          /* the widget is already gone */
        }
      }
      widgetId.current = null;
    },
    [],
  );

  /**
   * The second post: wait for a token (≤ TOKEN_WAIT_MS from now), then send. Returns two promises:
   * `started` — `true` once the request has been sent, `false` if it never will be (no token);
   * `saved` — whether the lead app answered 2xx. Neither rejects, and `false` never blocks the lead.
   */
  function sendToLeadApp(
    fields: LeadAppFields,
    key: string,
    honeypot: string,
  ): { started: Promise<boolean>; saved: Promise<boolean> } {
    let markStarted: (didStart: boolean) => void = () => {};
    const started = new Promise<boolean>((resolve) => {
      markStarted = resolve;
    });
    const saved = (async () => {
      startCheck(); // autofill + Enter can submit with no focus event
      const turnstileToken = await waitForToken(TOKEN_WAIT_MS);
      if (!turnstileToken) {
        markStarted(false);
        return false;
      }
      token.current = "";
      try {
        // postLead calls fetch() synchronously, so the request is on its way once it returns.
        const post = postLead(fields, {
          idempotencyKey: key,
          turnstileToken,
          formId: "contact-form",
          honeypot,
        });
        markStarted(true);
        return await post;
      } finally {
        resetCheck();
      }
    })();
    return { started, saved };
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const submittedAt = nowMs();
    const form = e.currentTarget;
    const data = new FormData(form);
    if ((data.get("_honey") as string)?.length) return; // bot

    // Per-field validation with Hebrew messages (noValidate keeps browser defaults out).
    const name = ((data.get("name") as string) ?? "").trim();
    const phoneRaw = ((data.get("phone") as string) ?? "").trim();
    const phone = normalizeIsraeliPhone(phoneRaw);
    const nextErrors: FieldErrors = {};
    if (name.length < 2) nextErrors.name = "נא להזין שם מלא.";
    if (!phoneRaw) nextErrors.phone = "נא להזין מספר טלפון לחזרה.";
    else if (!phone) nextErrors.phone = "נא להזין מספר טלפון ישראלי תקין, למשל 055-6601006.";
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.phone || !phone) {
      (nextErrors.name ? nameRef : phoneRef).current?.focus();
      trackFormEvent("form_error", { field: nextErrors.name ? "name" : "phone" });
      return;
    }

    const message = (data.get("message") as string) ?? "";
    const city = (data.get("city") as string) ?? "";
    const service = (data.get("service") as string) ?? "";

    // WhatsApp fallback carrying the user's OWN submission — shown only if delivery fails.
    const waText = [
      "היי, מילאתי את הטופס באתר ולא נשלח.",
      `שם: ${name}`,
      `טלפון: ${phone}`,
      city && `עיר: ${city}`,
      service && `שירות: ${service}`,
      message && `פרטים: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");
    setFallbackHref(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(waText)}`);

    setStatus("submitting");

    // No access key (local dev only): simulate so the form works without delivery. Production
    // builds always ship a provisioned key; an empty key in production is a misconfig, so the
    // e-mail path counts as failed and only the lead-app post can still save the lead.
    if (!WEB3FORMS_KEY && process.env.NODE_ENV !== "production") {
      await new Promise((r) => setTimeout(r, 600));
      router.push("/thank-you/"); // dev simulation: no trackEvent — conversions stay real
      return;
    }

    // One idempotency key per submission: a retry of the same content reuses it, so the lead app
    // never stores it twice; changed content (or a new submission) gets a fresh key.
    const signature = JSON.stringify([name, phone, city, service, message]);
    if (attempt.current?.signature !== signature) {
      attempt.current = { key: newIdempotencyKey(), signature };
    }

    // Both posts start now and run in parallel. The e-mail path is never held up by the lead app.
    // Once it confirms, the visitor stays on "sending" until the lead-app request has STARTED
    // (`keepalive`: it finishes on its own after the page navigates, its response is not awaited),
    // and no longer than TOKEN_WAIT_MS from submit. No token by then: the e-mail alone counts.
    const leadApp = sendToLeadApp(
      { name, phone, message, serviceName: service, cityName: city },
      attempt.current.key,
      (data.get("_honey") as string) ?? "",
    );
    const mailOk = await sendToWeb3Forms({ name, phone, city, service, message });
    if (mailOk) {
      await waitForLeadAppStart(leadApp.started, submittedAt);
    } else if (!(await leadApp.saved)) {
      // Both posts failed → the WhatsApp fallback renders below. Counted separately from
      // lead_submit so a delivery outage shows up as a spike here, not as silence.
      setStatus("error");
      trackFormEvent("lead_fallback", { reason: WEB3FORMS_KEY ? "delivery" : "no_key" });
      return;
    }

    // Past this point the lead IS delivered — by e-mail, by the lead app, or both. Success
    // handling stays OUTSIDE any try so nothing here can report a delivered lead as a failure.
    attempt.current = null;
    // GTM conversion hook: fires only on a CONFIRMED send. No PII in dataLayer.
    trackFormEvent("lead_submit");
    router.push("/thank-you/");
  }

  /** The Web3Forms post: the e-mail to the business inbox. Never throws. */
  async function sendToWeb3Forms(fields: {
    name: string;
    phone: string;
    city: string;
    service: string;
    message: string;
  }): Promise<boolean> {
    if (!WEB3FORMS_KEY) return false;
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: "פנייה חדשה מאתר בטון פלוס",
          from_name: site.name,
          ...fields,
        }),
      });
      const result: { success?: boolean } = await res.json();
      return res.ok && !!result.success;
    } catch {
      return false;
    }
  }

  // No `outline-none`: it suppressed the global 3px :focus-visible ring from globals.css
  // on every field, leaving a border-colour change as the only focus cue (WCAG 2.4.7).
  const fieldCls =
    "w-full rounded-xl border border-line bg-white px-4 py-3 text-ink transition-colors focus:border-steel";
  const fieldErrCls = "border-red-400 focus:border-red-500";

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={startCheck}
      onInput={startCheck}
      className="grid gap-4"
      noValidate
    >
      {/* honeypot */}
      <input
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {/* The asterisk on required fields had no legend, so its meaning was conventional
          rather than stated — and a screen-reader user hears "כוכבית" with no explanation. */}
      <p className="mb-3 text-sm text-muted">
        <span aria-hidden="true">* </span>שדות המסומנים בכוכבית הם שדות חובה.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink">שם מלא *</span>
          <input
            ref={nameRef}
            name="name"
            type="text"
            required
            autoComplete="name"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "name-error" : undefined}
            onInput={() => errors.name && setErrors((p) => ({ ...p, name: undefined }))}
            className={`${fieldCls} ${errors.name ? fieldErrCls : ""}`}
          />
          {errors.name && (
            <span id="name-error" className="mt-1 block text-sm text-red-700">
              {errors.name}
            </span>
          )}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink">טלפון *</span>
          <input
            ref={phoneRef}
            name="phone"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            onInput={() => errors.phone && setErrors((p) => ({ ...p, phone: undefined }))}
            className={`${fieldCls} text-end ${errors.phone ? fieldErrCls : ""}`}
          />
          {errors.phone && (
            <span id="phone-error" className="mt-1 block text-sm text-red-700">
              {errors.phone}
            </span>
          )}
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink">עיר / אזור</span>
          <input name="city" type="text" className={fieldCls} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink">סוג העבודה</span>
          <select name="service" defaultValue="" className={fieldCls}>
            <option value="" disabled>
              בחרו שירות…
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="אחר">אחר / לא בטוח/ה</option>
          </select>
        </label>
      </div>

      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-ink">תיאור העבודה</span>
        <textarea
          name="message"
          rows={4}
          className={fieldCls}
          placeholder="לדוגמה: פתח לדלת בקיר בטון בעובי 20 ס״מ בקומה 2"
        />
      </label>

      {/* Cloudflare Turnstile (managed): renders here on the first touch, visible only if it must ask. */}
      <div ref={turnstileHost} />

      {status === "error" && (
        <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          <p>אירעה שגיאה בשליחה. נסו שוב, התקשרו אלינו, או שלחו את הפרטים ישירות בוואטסאפ:</p>
          {fallbackHref && (
            <a
              href={fallbackHref}
              data-cta="form-whatsapp-fallback"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 rounded-lg bg-[#25d366] px-4 py-2 font-heading font-bold text-[#062e16]"
            >
              <Icon name="whatsapp" className="h-4 w-4" />
              שליחת הפרטים בוואטסאפ
            </a>
          )}
        </div>
      )}

      <button
        type="submit"
        data-cta="form-submit"
        disabled={status === "submitting"}
        className="btn btn-cta mt-1 w-full text-base disabled:opacity-60"
      >
        {status === "submitting" ? "שולח…" : "שליחה וקבלת הצעת מחיר"}
      </button>
      <p className="text-center text-xs text-muted">
        בלחיצה על שליחה אתם מאשרים שניצור איתכם קשר בנוגע לפנייה, בהתאם ל
        <Link href="/privacy/" className="underline hover:text-steel">
          מדיניות הפרטיות
        </Link>
        .
      </p>
    </form>
  );
}
