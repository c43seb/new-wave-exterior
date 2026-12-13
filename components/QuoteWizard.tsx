"use client";

import { useEffect, useRef, useState } from "react";
import { quoteSchema, contactMethods, windowCountRanges, windowSides } from "@/lib/quote-schema";
import { enabledServices } from "@/data/services";
import { siteConfig } from "@/lib/config";
import { ServiceIcon } from "@/components/ServiceIcon";
import { trackEvent } from "@/lib/analytics";

type FieldErrors = Partial<Record<string, string[]>>;
type ContactMethod = (typeof contactMethods)[number];
type WindowCount = (typeof windowCountRanges)[number];
type WindowSide = (typeof windowSides)[number];

const NOT_SURE = "not-sure";
const STEPS = ["Services", "Your home", "Contact"] as const;

/** (512) 555-0123 as you type; leaves anything non-US alone. */
function formatPhone(raw: string) {
  const d = raw.replace(/\D/g, "");
  if (raw.trim().startsWith("+") || d.length > 10) return raw;
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

function Chip({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`tap-target rounded-full border px-4 text-[14px] transition-[background,border-color,color] duration-200 ${
        selected
          ? "border-accent bg-accent/15 text-ink shadow-[0_0_0_1px_rgba(59,156,255,.45),0_10px_26px_-14px_rgba(59,156,255,.9)]"
          : "border-line-strong bg-bg-raised text-ink hover:border-ink"
      }`}
    >
      {children}
    </button>
  );
}

const inputClasses =
  "tap-target w-full rounded-2xl border border-line-strong bg-[#04101c]/70 px-4 py-3.5 text-[16px] text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-ink-faint focus:border-accent focus:shadow-[0_0_0_4px_rgba(59,156,255,.22)] focus-visible:outline-none aria-[invalid=true]:border-sun";

export function QuoteWizard({ variant = "card", id }: { variant?: "card" | "page"; id?: string }) {
  const [step, setStep] = useState(0);
  const [services, setServices] = useState<string[]>([]);
  const [windowCount, setWindowCount] = useState<WindowCount | "">("");
  const [windowSide, setWindowSide] = useState<WindowSide | "">("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [contactMethod, setContactMethod] = useState<ContactMethod>("Text");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [topError, setTopError] = useState("");
  const renderedAt = useRef(0);
  const started = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Prefill from ?service= / ?address= and from the hero's address box.
  useEffect(() => {
    renderedAt.current = Date.now();
    const raf = requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const svc = params.get("service");
      if (svc && enabledServices.some((s) => s.slug === svc)) setServices([svc]);
      const addr = params.get("address");
      if (addr) setAddress(addr);
    });

    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<{ address?: string }>).detail;
      if (detail?.address) setAddress(detail.address);
    };
    window.addEventListener("nw:quote-prefill", onPrefill);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("nw:quote-prefill", onPrefill);
    };
  }, []);

  function clearError(field: string) {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  }

  function markStarted() {
    if (!started.current) {
      started.current = true;
      trackEvent("quote_form_start");
    }
  }

  function toggleService(slug: string) {
    markStarted();
    setServices((prev) => {
      if (slug === NOT_SURE) return prev.includes(NOT_SURE) ? [] : [NOT_SURE];
      const without = prev.filter((s) => s !== NOT_SURE);
      return without.includes(slug) ? without.filter((s) => s !== slug) : [...without, slug];
    });
  }

  const realServices = services.filter((s) => s !== NOT_SURE);
  const wantsWindows =
    services.includes(NOT_SURE) || realServices.some((s) => s.startsWith("window-cleaning"));
  const serviceNames = realServices.map((s) => enabledServices.find((x) => x.slug === s)?.name ?? s);

  function go(next: number) {
    setStep(next);
    // Keep the card in view on phones when moving between steps.
    requestAnimationFrame(() => {
      const top = rootRef.current?.getBoundingClientRect().top ?? 0;
      if (top < 0) rootRef.current?.scrollIntoView({ block: "start", behavior: "smooth" });
    });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTopError("");

    const clientErrors: FieldErrors = {};
    if (contactMethod === "Email" && !email.trim()) {
      clientErrors.email = ["Add your email so we can reply there."];
    }

    const raw = {
      name,
      phone,
      email,
      address,
      services: services.includes(NOT_SURE) ? [] : realServices,
      windowSide,
      windowCount,
      propertyType: "",
      contactMethod,
      preferredDate: "",
      message,
      // The line under the submit button tells the customer that sending
      // the request means we'll contact them about it.
      consent: true,
      company,
      renderedAt: renderedAt.current,
    };

    const parsed = quoteSchema.safeParse(raw);
    const fieldErrors = {
      ...(parsed.success ? {} : (parsed.error.flatten().fieldErrors as FieldErrors)),
      ...clientErrors,
    };
    if (!parsed.success || Object.keys(clientErrors).length) {
      setErrors(fieldErrors);
      trackEvent("quote_form_error", { reason: "client_validation" });
      const first = ["name", "phone", "address", "email"].find((f) => fieldErrors[f]);
      if (first) document.getElementById(`q-${first}`)?.focus();
      return;
    }

    setErrors({});
    setStatus("submitting");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        setStatus("error");
        setTopError(
          json.message ||
            `Something went wrong sending that. Please call or text ${siteConfig.phone} so we don't miss you.`
        );
        trackEvent("quote_form_error", { reason: "server", status: res.status });
        return;
      }
      setStatus("success");
      trackEvent("quote_form_submit");
    } catch {
      setStatus("error");
      setTopError(`Connection problem — please try again, or call/text ${siteConfig.phone}.`);
      trackEvent("quote_form_error", { reason: "network" });
    }
  }

  const shell =
    variant === "card"
      ? "glass-card rounded-card p-5 sm:p-9"
      : "glass-card rounded-card p-5 sm:p-10";

  if (status === "success") {
    const first = name.trim().split(/\s+/)[0];
    return (
      <div ref={rootRef} className={shell} role="status" aria-live="polite">
        <div className="quote-step flex flex-col items-start">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b from-[#2f86ee] to-[#1252c0] shadow-[inset_0_1px_0_rgba(255,255,255,.3),0_10px_28px_-10px_rgba(59,156,255,.8)] text-white">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path className="quote-check" d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <h3 className="mt-6 text-[clamp(2rem,4vw,2.8rem)]">
            You&rsquo;re all set{first ? `, ${first}` : ""}.
          </h3>
          <p className="mt-3 max-w-[42ch] text-[15.5px] leading-relaxed text-ink-soft">
            {`We'll ${contactMethod === "Phone call" ? "call" : contactMethod === "Text" ? "text" : "email"} you ${siteConfig.responseTime} with your price and a few open dates. Need it sooner? Reach us directly.`}
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <a
              href={siteConfig.phoneHref}
              onClick={() => trackEvent("phone_click", { location: "quote_success" })}
              className="tap-target inline-flex items-center rounded-full bg-gradient-to-b from-[#2f86ee] to-[#1252c0] shadow-[inset_0_1px_0_rgba(255,255,255,.3),0_10px_28px_-10px_rgba(59,156,255,.8)] px-6 text-[14.5px] font-medium text-white"
            >
              Call {siteConfig.phone}
            </a>
            <a
              href={siteConfig.textHref}
              onClick={() => trackEvent("text_click", { location: "quote_success" })}
              className="tap-target inline-flex items-center rounded-full border border-line-strong px-6 text-[14.5px] font-medium"
            >
              Text us
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={rootRef} id={id} className={`scroll-mt-28 ${shell}`}>
      {/* Progress */}
      <div className="mb-8 flex items-center justify-between gap-4">
        <p className="label text-ink-faint">
          Step {step + 1} <span className="opacity-50">/ {STEPS.length}</span> &middot; {STEPS[step]}
        </p>
        <div className="flex gap-1.5" aria-hidden="true">
          {STEPS.map((s, i) => (
            <span
              key={s}
              className={`h-1 rounded-full transition-all duration-500 ease-out ${
                i <= step ? "w-8 bg-accent shadow-[0_0_10px_rgba(59,156,255,.8)]" : "w-4 bg-ink/15"
              }`}
            />
          ))}
        </div>
      </div>

      <form noValidate onSubmit={submit} onFocus={markStarted}>
        {/* Honeypot — hidden from people, irresistible to bots */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="q-company">Company</label>
          <input
            id="q-company"
            tabIndex={-1}
            autoComplete="off"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>

        {step === 0 ? (
          <fieldset key="s0" className="quote-step">
            <legend className="font-display text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.02]">
              What can we clean for you?
            </legend>
            <p className="mt-2 text-[14.5px] text-ink-soft">Pick as many as you like.</p>
            <div className="mt-6 grid grid-cols-2 gap-2.5">
              {enabledServices.map((s) => {
                const on = services.includes(s.slug);
                return (
                  <button
                    key={s.slug}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleService(s.slug)}
                    className={`group relative flex min-h-[112px] flex-col justify-between rounded-2xl border p-4 text-left transition-[background,border-color,color,transform] duration-200 active:scale-[0.98] ${
                      on
                        ? "border-accent bg-accent/15 text-ink shadow-[0_0_0_1px_rgba(59,156,255,.45),0_10px_26px_-14px_rgba(59,156,255,.9)]"
                        : "border-line-strong bg-bg-raised text-ink hover:border-ink"
                    }`}
                  >
                    <span className="flex items-start justify-between">
                      <ServiceIcon slug={s.slug} className="h-8 w-8 opacity-80" />
                      <span
                        aria-hidden="true"
                        className={`flex h-6 w-6 items-center justify-center rounded-full border transition-colors ${
                          on ? "border-bg bg-bg text-ink" : "border-line-strong"
                        }`}
                      >
                        {on ? (
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        ) : null}
                      </span>
                    </span>
                    <span className="mt-3 text-[14.5px] font-medium leading-snug">{s.name}</span>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              aria-pressed={services.includes(NOT_SURE)}
              onClick={() => toggleService(NOT_SURE)}
              className={`tap-target mt-2.5 w-full rounded-2xl border border-dashed px-4 text-[14px] transition-colors ${
                services.includes(NOT_SURE)
                  ? "border-accent bg-accent/15 text-ink shadow-[0_0_0_1px_rgba(59,156,255,.45),0_10px_26px_-14px_rgba(59,156,255,.9)]"
                  : "border-line-strong text-ink-soft hover:border-ink hover:text-ink"
              }`}
            >
              Not sure yet &mdash; help me figure it out
            </button>

            <div className="mt-8 flex items-center justify-between gap-4">
              <p className="text-[13px] text-ink-faint">
                {services.length ? `${services.includes(NOT_SURE) ? "We'll advise" : `${services.length} selected`}` : "Takes about 45 seconds"}
              </p>
              <button
                type="button"
                disabled={!services.length}
                onClick={() => go(1)}
                className="tap-target inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#2f86ee] to-[#1252c0] shadow-[inset_0_1px_0_rgba(255,255,255,.3),0_10px_28px_-10px_rgba(59,156,255,.8)] px-7 text-[14.5px] font-medium text-white transition-[filter,opacity] duration-200 hover:brightness-[0.92] disabled:cursor-not-allowed disabled:opacity-30"
              >
                Continue
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </fieldset>
        ) : null}

        {step === 1 ? (
          <div key="s1" className="quote-step">
            <h3 className="font-display text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.02]">
              A little about your home
            </h3>
            <p className="mt-2 text-[14.5px] text-ink-soft">
              Rough guesses are perfect &mdash; or skip it and we&rsquo;ll ask.
            </p>

            {wantsWindows ? (
              <>
                <fieldset className="mt-7">
                  <legend className="label text-ink-faint">About how many windows?</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {windowCountRanges.map((v) => (
                      <Chip key={v} selected={windowCount === v} onClick={() => setWindowCount(windowCount === v ? "" : v)}>
                        {v}
                      </Chip>
                    ))}
                  </div>
                </fieldset>
                <fieldset className="mt-7">
                  <legend className="label text-ink-faint">Which sides?</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {windowSides.map((v) => (
                      <Chip key={v} selected={windowSide === v} onClick={() => setWindowSide(windowSide === v ? "" : v)}>
                        {v === "Both interior and exterior" ? "Inside & out" : v.replace(" only", "")}
                      </Chip>
                    ))}
                  </div>
                </fieldset>
              </>
            ) : null}

            <div className="mt-7">
              <label htmlFor="q-message" className="label text-ink-faint">
                Anything we should know? <span className="normal-case tracking-normal opacity-70">(optional)</span>
              </label>
              <textarea
                id="q-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  realServices.includes("pressure-washing")
                    ? "e.g. driveway and back patio, two-story, gate code 1234"
                    : "e.g. two-story, hard-water spots, dog in the backyard"
                }
                className={`${inputClasses} mt-3 resize-none`}
                data-lenis-prevent
              />
            </div>

            <div className="mt-8 flex items-center justify-between gap-4">
              <button type="button" onClick={() => go(0)} className="link-grow text-[14px] text-ink-soft hover:text-ink">
                &larr; Back
              </button>
              <button
                type="button"
                onClick={() => go(2)}
                className="tap-target inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#2f86ee] to-[#1252c0] shadow-[inset_0_1px_0_rgba(255,255,255,.3),0_10px_28px_-10px_rgba(59,156,255,.8)] px-7 text-[14.5px] font-medium text-white transition-[filter,opacity] duration-200 hover:brightness-[0.92]"
              >
                {windowCount || windowSide || message ? "Continue" : "Skip for now"}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>
        ) : null}

        {step === 2 ? (
          <div key="s2" className="quote-step">
            <h3 className="font-display text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.02]">
              Where should we send your quote?
            </h3>
            {serviceNames.length ? (
              <p className="mt-2 text-[14px] text-ink-soft">For: {serviceNames.join(" + ")}</p>
            ) : null}

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="q-name" className="sr-only">Your name</label>
                <input
                  id="q-name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearError("name");
                  }}
                  autoComplete="name"
                  placeholder="Your name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "q-name-error" : undefined}
                  className={inputClasses}
                />
                {errors.name ? <p id="q-name-error" className="mt-1.5 text-[13px] text-sun">{errors.name[0]}</p> : null}
              </div>
              <div>
                <label htmlFor="q-phone" className="sr-only">Mobile number</label>
                <input
                  id="q-phone"
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(formatPhone(e.target.value));
                    clearError("phone");
                  }}
                  autoComplete="tel"
                  placeholder="Mobile number"
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "q-phone-error" : undefined}
                  className={`${inputClasses} tabular-nums`}
                />
                {errors.phone ? <p id="q-phone-error" className="mt-1.5 text-[13px] text-sun">{errors.phone[0]}</p> : null}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="q-address" className="sr-only">Home address or ZIP</label>
                <input
                  id="q-address"
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    clearError("address");
                  }}
                  autoComplete="street-address"
                  placeholder="Home address or ZIP"
                  aria-invalid={!!errors.address}
                  aria-describedby={errors.address ? "q-address-error" : undefined}
                  className={inputClasses}
                />
                {errors.address ? <p id="q-address-error" className="mt-1.5 text-[13px] text-sun">{errors.address[0]}</p> : null}
              </div>
            </div>

            <fieldset className="mt-6">
              <legend className="label text-ink-faint">Best way to reach you</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {(["Text", "Phone call", "Email"] as const).map((m) => (
                  <Chip key={m} selected={contactMethod === m} onClick={() => setContactMethod(m)}>
                    {m === "Phone call" ? "Call" : m}
                  </Chip>
                ))}
              </div>
            </fieldset>

            {contactMethod === "Email" ? (
              <div className="quote-step mt-3">
                <label htmlFor="q-email" className="sr-only">Email</label>
                <input
                  id="q-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearError("email");
                  }}
                  autoComplete="email"
                  placeholder="Email address"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "q-email-error" : undefined}
                  className={inputClasses}
                />
                {errors.email ? <p id="q-email-error" className="mt-1.5 text-[13px] text-sun">{errors.email[0]}</p> : null}
              </div>
            ) : null}

            {topError ? (
              <p role="alert" className="mt-6 rounded-2xl border border-sun/40 bg-sun-soft px-4 py-3 text-[14px] text-sun">
                {topError}
              </p>
            ) : null}

            <div className="mt-8 flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button type="button" onClick={() => go(1)} className="link-grow self-start text-[14px] text-ink-soft hover:text-ink sm:self-auto">
                &larr; Back
              </button>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="group/btn tap-target inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-b from-[#2f86ee] to-[#1252c0] shadow-[inset_0_1px_0_rgba(255,255,255,.3),0_10px_28px_-10px_rgba(59,156,255,.8)] py-1.5 pl-7 pr-1.5 text-[15px] font-medium text-white transition-[filter,opacity] duration-200 hover:brightness-[0.92] disabled:opacity-60"
              >
                {status === "submitting" ? "Sending…" : "Get my free quote"}
                <span aria-hidden="true" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-bg text-ink transition-transform duration-300 group-hover/btn:-rotate-45">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </button>
            </div>
            <p className="mt-4 text-[12px] leading-relaxed text-ink-faint">
              Free and no obligation. By sending, you agree we may contact you about this request by
              phone, text or email. See our{" "}
              <a href="/privacy" className="underline underline-offset-2 hover:text-ink">
                privacy policy
              </a>
              .
            </p>
          </div>
        ) : null}
      </form>
    </div>
  );
}
