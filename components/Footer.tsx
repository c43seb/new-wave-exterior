"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { footerLinks } from "@/data/nav";
import { SocialLinks } from "@/components/SocialLinks";
import { Logo } from "@/components/Logo";
import { trackEvent } from "@/lib/analytics";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night pb-28 pt-20 text-cream sm:pt-28 lg:pb-12">
      <div className="mx-auto max-w-wrap px-5 sm:px-10 lg:px-14">
        <div className="grid gap-12 border-b border-cream/10 pb-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="cream" />
            <p className="mt-5 max-w-[32ch] text-[14.5px] leading-relaxed text-cream/60">
              Window, screen and pressure washing for homes in {siteConfig.serviceAreas[0]} and the
              surrounding Austin area. Locally owned and operated.
            </p>
            <div className="mt-5">
              <SocialLinks />
            </div>
          </div>

          <div>
            <p className="label mb-4 text-cream/40">Contact</p>
            <a
              href={siteConfig.phoneHref}
              onClick={() => trackEvent("phone_click", { location: "footer" })}
              className="link-grow mb-2 inline-block text-[15px] tabular-nums text-cream/85 hover:text-cream"
            >
              {siteConfig.phone}
            </a>
            <br />
            <a
              href={`mailto:${siteConfig.email}`}
              onClick={() => trackEvent("email_click", { location: "footer" })}
              className="link-grow inline-block break-all text-[14px] text-cream/60 hover:text-cream"
            >
              {siteConfig.email}
            </a>
          </div>

          <div>
            <p className="label mb-4 text-cream/40">Hours</p>
            {siteConfig.businessHours.map((h) => (
              <p key={h.days} className="text-[14.5px] leading-relaxed text-cream/75">
                {h.days}
                <br />
                {h.hours}
              </p>
            ))}
          </div>

          <div>
            <p className="label mb-4 text-cream/40">Site</p>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-grow text-[14.5px] text-cream/75 hover:text-cream">
                    {link.label}
                  </Link>
                </li>
              ))}
              {siteConfig.googleBusinessProfileUrl ? (
                <li>
                  <a
                    href={siteConfig.googleBusinessProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-grow text-[14.5px] text-cream/75 hover:text-cream"
                  >
                    Leave a review
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="pointer-events-none mt-10 select-none whitespace-nowrap font-display text-[19vw] leading-[0.8] tracking-[-0.04em] text-cream/[0.06] lg:text-[15.5vw]"
        >
          New Wave
        </p>

        <div className="mt-8 flex flex-wrap justify-between gap-3 text-[12.5px] text-cream/40">
          <p>&copy; {new Date().getFullYear()} {siteConfig.businessName}. Serving {siteConfig.serviceAreas.join(", ")}.</p>
          <p>Free quotes, no obligation.</p>
        </div>
      </div>
    </footer>
  );
}
