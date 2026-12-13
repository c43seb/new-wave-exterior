"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Adds GSAP motion to the home page without touching its markup structure.
 * Children opt in with data attributes:
 *   data-hero     — hero elements, animated in on load (in DOM order)
 *   data-reveal   — fades/slides up once when scrolled into view
 *   data-stagger  — its direct children reveal one after another on scroll
 *   data-film     — scales up to full size as it scrolls into view (scrubbed)
 *
 * Content is fully visible without JS, and users with
 * prefers-reduced-motion get no animation at all.
 */
export function HomeAnimations({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero]", {
          autoAlpha: 0,
          y: 24,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            autoAlpha: 0,
            y: 32,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });

        // The glass film grows to full size as it scrolls into view.
        gsap.utils.toArray<HTMLElement>("[data-film]").forEach((el) => {
          gsap.fromTo(
            el,
            { scale: 0.9, y: 40 },
            {
              scale: 1,
              y: 0,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 100%", end: "top 30%", scrub: 0.6 },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
          gsap.from(group.children, {
            autoAlpha: 0,
            y: 28,
            duration: 0.7,
            ease: "power2.out",
            stagger: 0.08,
            scrollTrigger: { trigger: group, start: "top 85%", once: true },
          });
        });
      });
    },
    { scope }
  );

  return <div ref={scope}>{children}</div>;
}
