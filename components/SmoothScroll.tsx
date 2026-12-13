"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Site-wide smooth scrolling via Lenis (https://github.com/darkroomengineering/lenis).
 *
 * - Driven by GSAP's ticker so Lenis and ScrollTrigger animations
 *   (see HomeAnimations) stay frame-synced.
 * - Not started at all for prefers-reduced-motion users: they get plain
 *   native scrolling.
 * - Native scroll position is kept, so sticky header, the skip link
 *   (#main-content), and Next.js route scroll-to-top keep working.
 * - Any nested scrollable element should carry `data-lenis-prevent`.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.1,
      // Kill leftover momentum when a link goes to another page, so the
      // new page doesn't open mid-glide.
      stopInertiaOnNavigate: true,
    });

    lenis.on("scroll", ScrollTrigger.update);
    window.__lenis = lenis;

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  return null;
}
