"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { siteConfig } from "@/lib/config";
import { scrollToId } from "@/lib/scroll";
import { ArrowDisc } from "@/components/Button";
import { trackEvent } from "@/lib/analytics";

/** When the CSS window-opening animation finishes (ms after page start). */
const OPEN_DONE_MS = 2150;

/**
 * Signature hero: "See [window] clearly."
 * A hairline between the words opens into a window (CSS keyframes, so it
 * plays before hydration). Inside is a pixel-aligned before/after of one window:
 * a water-fed pole brush scrubs across revealing the clean glass, then
 * parks in the middle as a handle the visitor can drag to compare.
 * Reduced motion: no sweep, the comparison simply rests at 50%.
 */
export function HeroWindow() {
  const router = useRouter();
  const pillRef = useRef<HTMLSpanElement>(null);
  const dragging = useRef(false);
  const [address, setAddress] = useState("");
  const [split, setSplit] = useState(50); // % of the window showing "after"
  const [ready, setReady] = useState(false); // handle + labels visible
  const [moving, setMoving] = useState(false); // rinse water runs while the pole moves

  // Intro sweep: 0 → 100 → park at 55.
  useEffect(() => {
    let raf = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      raf = requestAnimationFrame(() => setReady(true));
      return () => cancelAnimationFrame(raf);
    }
    // Start fully "before" while the window is still opening.
    raf = requestAnimationFrame(() => setSplit(0));
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    let cancelled = false;
    let started = false;
    const startSweep = () => {
      if (cancelled || started) return;
      started = true;
      setMoving(true);
      const t0 = performance.now();
      const sweep = 1250;
      const settle = 700;
      const frame = (now: number) => {
        if (dragging.current) return;
        const t = now - t0;
        if (t < sweep) {
          setSplit(ease(t / sweep) * 100);
        } else if (t < sweep + settle) {
          const k = ease((t - sweep) / settle);
          setSplit(100 - k * 45);
        } else {
          setSplit(55);
          setReady(true);
          setMoving(false);
          return;
        }
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    };
    // Begin once the CSS window-opening animation has actually finished
    // (slow loads can delay it), with a timed fallback.
    const opening = pillRef.current
      ?.getAnimations()
      .find((a) => "animationName" in a && String((a as CSSAnimation).animationName).startsWith("pill-open"));
    const fallback = window.setTimeout(startSweep, Math.max(0, OPEN_DONE_MS + 1500 - performance.now()));
    opening?.finished
      .then(() => {
        window.clearTimeout(fallback);
        startSweep();
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      window.clearTimeout(fallback);
      cancelAnimationFrame(raf);
    };
  }, []);

  const setFromClientX = useCallback((clientX: number) => {
    const rect = pillRef.current?.getBoundingClientRect();
    if (!rect) return;
    const p = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.min(100, Math.max(0, p)));
  }, []);

  function onPointerDown(e: React.PointerEvent) {
    dragging.current = true;
    setReady(true);
    setMoving(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setFromClientX(e.clientX);
  }
  function onPointerMove(e: React.PointerEvent) {
    if (dragging.current) setFromClientX(e.clientX);
  }
  function onPointerUp() {
    dragging.current = false;
    setMoving(false);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    trackEvent("quote_form_start", { location: "hero" });
    const value = address.trim();
    window.dispatchEvent(new CustomEvent("nw:quote-prefill", { detail: { address: value } }));
    if (!scrollToId(window.innerWidth < 1024 ? "quote-start" : "quote")) {
      router.push(value ? `/quote?address=${encodeURIComponent(value)}` : "/quote");
    }
  }

  return (
    <section
      className="hero relative flex min-h-[100svh] flex-col items-center overflow-hidden px-5 pb-28 pt-[100px] sm:px-10 lg:pb-10 lg:pt-[92px]"
      aria-labelledby="hero-title"
    >
      {/* Soft paper light lines behind the type */}
      <svg
        aria-hidden="true"
        className="hero-lines pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        {[
          [-80, 780, 520, 560, 980, 300, 1540, 120],
          [-80, 840, 600, 640, 1040, 380, 1540, 200],
          [-80, 700, 420, 520, 900, 220, 1540, 40],
          [-80, 900, 680, 700, 1120, 460, 1540, 300],
          [-80, 620, 360, 440, 820, 160, 1540, -20],
        ].map(([a, b, c, d, e, f, g, h], i) => (
          <path
            key={i}
            d={`M${a} ${b} C ${c} ${d}, ${e} ${f}, ${g} ${h}`}
            fill="none"
            stroke="white"
            strokeWidth={1.2 + (i % 3) * 0.9}
            opacity={0.55 + (i % 2) * 0.25}
          />
        ))}
      </svg>

      <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center">
        <p className="hero-fade label mb-6 text-ink-faint sm:mb-7" style={{ animationDelay: "1.1s" }}>
          <span className="hidden sm:inline">Window &amp; exterior care &middot; </span>
          {siteConfig.address.city}, Texas
        </p>

        <h1 id="hero-title" className="hero-row">
          <span className="hero-word">See</span>
          <span className="sr-only"> your windows </span>
          <span
            ref={pillRef}
            className={`hero-pill ${ready ? "is-ready" : ""}`}
            style={{ "--split": `${split}%` } as React.CSSProperties}
            aria-hidden="true"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <span className="hero-media">
              {/* BEFORE (full) */}
              <span className="hero-layer">
                <Image
                  src="/images/before-after/window-before.jpg"
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 720px) 92vw, 42vw"
                  className="object-cover object-[50%_45%]"
                />
              </span>
              {/* AFTER, revealed left of the brush (the pole leaves clean, rinsed glass behind it) */}
              <span className="hero-layer hero-after">
                <span className="hero-after-align">
                  <Image
                    src="/images/before-after/window-after.jpg"
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 720px) 92vw, 42vw"
                    className="object-cover object-[50%_45%]"
                  />
                </span>
              </span>
            </span>
            <span className="hero-tag hero-tag-after">After</span>
            <span className="hero-tag hero-tag-before">Before</span>
            <span className={`hero-pole ${moving ? "is-moving" : ""}`}>
              <span className="hero-rinse" />
              <svg className="hero-pole-svg" viewBox="0 0 80 240" preserveAspectRatio="xMidYMid meet">
                <defs>
                  <linearGradient id="carbon" x1="0" x2="1">
                    <stop offset="0" stopColor="#0b0f12" />
                    <stop offset=".45" stopColor="#3a434a" />
                    <stop offset="1" stopColor="#0b0f12" />
                  </linearGradient>
                </defs>
                {/* carbon pole, leaving the frame bottom-right */}
                <path d="M47 128 L78 250" stroke="url(#carbon)" strokeWidth="9" strokeLinecap="round" />
                {/* gooseneck */}
                <path d="M30 96 C 44 96, 47 108, 47 130" fill="none" stroke="#14191d" strokeWidth="5" strokeLinecap="round" />
                {/* water hose along the pole */}
                <path d="M33 100 C 48 104, 50 118, 52 134 L80 246" fill="none" stroke="#2b7fa6" strokeWidth="1.6" opacity=".9" />
                {/* brush back */}
                <rect x="19" y="40" width="17" height="112" rx="6" fill="#1a2025" />
                {/* bristles against the glass */}
                <rect x="7" y="43" width="15" height="106" rx="3" fill="#24323b" />
                {Array.from({ length: 12 }).map((_, i) => (
                  <line key={i} x1="7" x2="21" y1={48 + i * 8.6} y2={48 + i * 8.6} stroke="#4c6a7a" strokeWidth="1" opacity=".7" />
                ))}
                {/* rinse jets */}
                <circle cx="27" cy="48" r="2.4" fill="#7cc4e4" />
                <circle cx="27" cy="144" r="2.4" fill="#7cc4e4" />
              </svg>
              <span className="hero-knob">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
                </svg>
              </span>
            </span>
            <span className="hero-hairline" />
          </span>
          <span className="hero-word italic text-ink/55">clearly.</span>
        </h1>

        {/* Keyboard / screen-reader control for the comparison */}
        <label htmlFor="hero-compare" className="sr-only">
          Before and after comparison of a dirty window and the same window cleaned. Slide to reveal
          more of the clean glass.
        </label>
        <input
          id="hero-compare"
          type="range"
          min={0}
          max={100}
          value={Math.round(split)}
          onChange={(e) => {
            setReady(true);
            setSplit(Number(e.target.value));
          }}
          className="sr-only"
        />

        <p
          className="hero-fade mt-3 text-[12.5px] text-ink-faint sm:mt-4"
          style={{ animationDelay: "1.6s" }}
        >
          Drag the pole to scrub the glass
        </p>

        <p
          className="hero-fade mt-6 max-w-[34rem] text-center text-[15.5px] leading-relaxed text-ink-soft sm:mt-7 sm:text-[17px]"
          style={{ animationDelay: "1.25s" }}
        >
          Hand-finished window cleaning, screens and pressure washing for homes across{" "}
          {siteConfig.serviceAreas.slice(0, 3).join(", ")}. Tell us where you live &mdash;
          we&rsquo;ll take it from there.
        </p>

        <form
          onSubmit={onSubmit}
          className="hero-fade mt-6 flex w-full max-w-[30rem] items-center rounded-full border border-line-strong bg-bg-raised/90 p-1.5 pl-5 shadow-[0_0_0_.5px_rgba(0,0,0,.04),0_14px_40px_-16px_rgba(17,26,30,.35)] backdrop-blur focus-within:border-ink sm:mt-7"
          style={{ animationDelay: "1.4s" }}
        >
          <label htmlFor="hero-address" className="sr-only">
            Your home address or ZIP code
          </label>
          <input
            id="hero-address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            autoComplete="street-address"
            placeholder="Home address or ZIP"
            className="min-w-0 flex-1 bg-transparent py-3 text-[16px] text-ink outline-none placeholder:text-ink-faint focus-visible:outline-none sm:text-[15px]"
          />
          <button
            type="submit"
            className="group/btn tap-target inline-flex shrink-0 items-center gap-3 rounded-full bg-ink py-1.5 pl-5 pr-1.5 text-[14px] font-medium text-bg transition-colors duration-300 hover:bg-accent-strong"
          >
            <span className="hidden xs:inline">Get my free quote</span>
            <span className="xs:hidden">Get quote</span>
            <ArrowDisc />
          </button>
        </form>
        <p className="hero-fade mt-4 text-center text-[12.5px] text-ink-faint" style={{ animationDelay: "1.5s" }}>
          Free &middot; No obligation &middot; We reply {siteConfig.responseTime}
        </p>
      </div>

      {/* Bottom bar (desktop) */}
      <div className="hero-rise relative z-10 mt-8 hidden w-full max-w-[1320px] items-center gap-6 text-[13px] text-ink-soft lg:flex">
        <p className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-accent" />
          Booking now &middot; Open daily 8&ndash;5
        </p>
        <span className="hero-rule h-px flex-1 bg-ink/20" />
        {siteConfig.trustClaims.satisfactionGuarantee ? <p>Satisfaction guaranteed</p> : null}
        <span className="hero-rule h-px w-16 bg-ink/20" />
        <a href={siteConfig.textHref} className="link-grow tabular-nums text-ink">
          Call or text {siteConfig.phone}
        </a>
      </div>
    </section>
  );
}
