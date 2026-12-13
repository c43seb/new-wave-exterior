"use client";

import ClickSpark from "@/components/reactbits/ClickSpark";

/**
 * A small "sparkling clean" burst of stars wherever someone clicks or taps.
 * Wraps React Bits' ClickSpark around the page content. Sparks are drawn on
 * tiny throwaway canvases with pointer-events: none, so they never block
 * clicks, and reduced-motion users get a much shorter, static version.
 *
 * Colors are fixed (canvas can't read CSS variables) and chosen to read on
 * both the light and dark theme: the brand blues plus a touch of the sun gold.
 * To remove the effect, drop <SiteSparkle> from app/layout.tsx.
 */
export function SiteSparkle({ children }: { children: React.ReactNode }) {
  return (
    <ClickSpark
      shape="star"
      sparkColor={["#1b5ca3", "#5fa0e6", "#5fa0e6", "#e7a94e"]}
      sparkCount={7}
      sparkSize={11}
      sparkRadius={26}
      duration={550}
      randomness={0.5}
      glow={0.4}
      className="!h-auto"
    >
      {children}
    </ClickSpark>
  );
}
