"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/config";
import { navLinks } from "@/data/nav";
import { Logo } from "@/components/Logo";
import { trackEvent } from "@/lib/analytics";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on route change / Esc, and lock scroll while it's open.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`mx-auto flex max-w-[1320px] items-center justify-between gap-4 rounded-full py-2 pl-5 pr-2 transition-[background,box-shadow,border-color] duration-500 ease-out sm:pl-6 ${
          scrolled || open
            ? "border border-line bg-[#071a2d]/70 shadow-[inset_0_1px_0_rgba(255,255,255,.05),0_14px_40px_-14px_rgba(0,0,0,.8)] backdrop-blur-xl"
            : "border border-transparent"
        }`}
      >
        <Link href="/" aria-label={`${siteConfig.businessName} — home`} className="py-1">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`link-grow text-[14px] ${active ? "text-ink" : "text-ink-soft hover:text-ink"}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <a
            href={siteConfig.phoneHref}
            onClick={() => trackEvent("phone_click", { location: "header" })}
            className="link-grow mr-3 hidden text-[14px] tabular-nums text-ink-soft hover:text-ink md:inline"
          >
            {siteConfig.phone}
          </a>
          <Link
            href="/quote"
            className="tap-target hidden items-center rounded-full bg-gradient-to-b from-[#2f86ee] to-[#1252c0] px-5 text-[14px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_8px_24px_-8px_rgba(59,156,255,.8)] transition-[filter] duration-300 hover:brightness-[0.92] sm:inline-flex"
          >
            Free quote
          </Link>
          <button
            type="button"
            className="tap-target inline-flex items-center justify-center rounded-full lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-6" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-px w-6 bg-ink transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-6 bg-ink transition-transform duration-300 ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="mx-auto mt-2 max-w-[1320px] rounded-card border border-line bg-[#071a2d]/95 p-6 shadow-[0_20px_50px_-20px_rgba(0,0,0,.6)] backdrop-blur-xl lg:hidden"
        >
          <ul className="flex flex-col">
            {[{ label: "Home", href: "/" }, ...navLinks].map((link, i) => (
              <li key={link.href} className="border-b border-line last:border-0">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-4 font-display text-[30px] leading-none text-ink"
                >
                  {link.label}
                  <span className="label text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid grid-cols-2 gap-2.5">
            <a
              href={siteConfig.phoneHref}
              className="tap-target flex items-center justify-center rounded-full border border-line-strong text-[14.5px] font-medium"
            >
              Call
            </a>
            <a
              href={siteConfig.textHref}
              className="tap-target flex items-center justify-center rounded-full border border-line-strong text-[14.5px] font-medium"
            >
              Text
            </a>
            <Link
              href="/quote"
              onClick={() => setOpen(false)}
              className="tap-target col-span-2 flex items-center justify-center rounded-full bg-gradient-to-b from-[#2f86ee] to-[#1252c0] shadow-[inset_0_1px_0_rgba(255,255,255,.3),0_10px_28px_-10px_rgba(59,156,255,.8)] text-[14.5px] font-medium text-white"
            >
              Get a free quote
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
