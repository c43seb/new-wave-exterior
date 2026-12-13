"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/config";
import { trackEvent } from "@/lib/analytics";

/** Floating bottom pill on phones: call, text, or start a quote — always one tap away. */
export function StickyMobileBar() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setHidden(false);
  }

  // Step aside while the on-page quote wizard is on screen.
  useEffect(() => {
    const target = document.getElementById("quote-start");
    if (!target) return;
    const io = new IntersectionObserver(([entry]) => setHidden(!!entry?.isIntersecting), {
      threshold: 0.15,
    });
    io.observe(target);
    return () => io.disconnect();
  }, [pathname]);

  if (pathname === "/quote") return null;

  return (
    <div
      className={`fixed inset-x-3 z-40 transition-[transform,opacity] duration-500 ease-out lg:hidden ${
        hidden ? "pointer-events-none translate-y-[140%] opacity-0" : ""
      }`}
      style={{ bottom: "max(12px, env(safe-area-inset-bottom))" }}
    >
      <div className="flex items-center gap-1 rounded-full border border-line bg-[#071a2d]/85 p-1.5 shadow-[0_12px_32px_-10px_rgba(0,0,0,.6)] backdrop-blur-xl">
        <a
          href={siteConfig.phoneHref}
          onClick={() => trackEvent("phone_click", { location: "sticky_bar" })}
          aria-label={`Call ${siteConfig.phone}`}
          className="tap-target flex items-center justify-center gap-2 rounded-full px-4 text-[14px] font-medium text-ink"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 6.5 6.5L17 13l4 1.5v3a2 2 0 0 1-2 2A15.5 15.5 0 0 1 4.5 5a2 2 0 0 1 2-2z" />
          </svg>
          Call
        </a>
        <a
          href={siteConfig.textHref}
          onClick={() => trackEvent("text_click", { location: "sticky_bar" })}
          aria-label={`Text ${siteConfig.textNumber}`}
          className="tap-target flex items-center justify-center gap-2 rounded-full px-4 text-[14px] font-medium text-ink"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M4 5h16v11H8l-4 4V5z" />
          </svg>
          Text
        </a>
        <Link
          href="/quote"
          className="tap-target ml-auto flex flex-1 items-center justify-center rounded-full bg-gradient-to-b from-[#2f86ee] to-[#1252c0] shadow-[inset_0_1px_0_rgba(255,255,255,.3),0_10px_28px_-10px_rgba(59,156,255,.8)] px-5 text-[14px] font-medium text-white"
        >
          Free quote
        </Link>
      </div>
    </div>
  );
}
