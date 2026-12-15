import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Eyebrow } from "@/components/SectionHeading";
import { BlueworksForm } from "@/components/BlueworksForm";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Get a Free Quote",
  description: `Get a free window cleaning, screen cleaning, or pressure washing quote in ${siteConfig.serviceAreas[0]} and the surrounding Austin area — under a minute.`,
  alternates: { canonical: "/quote" },
};

export default function QuotePage() {
  return (
    <section className="pb-24 pt-32 sm:pb-32 sm:pt-40">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>Free quote</Eyebrow>
            <h1 className="mt-5 text-[clamp(2.8rem,6vw,5rem)] leading-[0.95]">
              Clean glass, <em className="text-wave">in under a minute.</em>
            </h1>
            <p className="mt-6 max-w-[38ch] text-[16px] leading-relaxed text-ink-soft">
              {`Tap what you need, add your number, done. We'll reply ${siteConfig.responseTime} with a price and a few open dates. Nothing is billed for a quote.`}
            </p>
            <ul className="mt-8 space-y-3 border-t border-line pt-6 text-[14.5px] text-ink-soft">
              {["No obligation, no pressure", "Real person replies — not a bot", `Open daily · ${siteConfig.businessHours[0]?.hours ?? ""}`].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[14px] text-ink-faint">
              Prefer to talk?{" "}
              <a href={siteConfig.phoneHref} className="text-ink underline underline-offset-4">
                Call {siteConfig.phone}
              </a>{" "}
              or{" "}
              <a href={siteConfig.textHref} className="text-ink underline underline-offset-4">
                text us
              </a>
              .
            </p>
          </div>
          <div>
            <p className="mb-4 text-[15px] leading-relaxed text-ink-soft">
              Your online estimate is a starting price. We&rsquo;ll confirm your exact quote once we see your home.
            </p>
            <BlueworksForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
