"use client";

import { useEffect, useState } from "react";
import ShinyText from "@/components/reactbits/ShinyText";

/**
 * A glint of light that sweeps across a word every few seconds, like sun
 * catching a freshly cleaned window. Wraps React Bits' ShinyText.
 *
 * ShinyText parses colors with a canvas, which can't read CSS variables, so
 * this resolves --ink / --accent from the live theme (and re-resolves when the
 * light/dark preference changes). Before hydration the text renders in plain
 * var(--ink), so there's no flash. Reduced-motion users get static text
 * (ShinyText handles that itself).
 */
export function HeroShine({ children }: { children: string }) {
  const [colors, setColors] = useState({ color: "var(--ink)", shine: "var(--accent)" });

  useEffect(() => {
    const read = () => {
      const css = getComputedStyle(document.documentElement);
      setColors({
        color: css.getPropertyValue("--ink").trim() || "#0f1d26",
        shine: css.getPropertyValue("--accent").trim() || "#1b5ca3",
      });
    };
    read();
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", read);
    // Catch manual theme switches via the data-theme attribute too.
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      mq.removeEventListener("change", read);
      observer.disconnect();
    };
  }, []);

  return (
    <ShinyText
      color={colors.color}
      shineColor={colors.shine}
      speed={2.4}
      delay={3.5}
      angle={110}
      shineWidth={30}
      softness={0.9}
      direction="right"
    >
      {children}
    </ShinyText>
  );
}
