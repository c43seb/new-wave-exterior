import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/Container";
import { SectionHeading, Eyebrow } from "@/components/SectionHeading";
import { LinkButton, ArrowDisc } from "@/components/Button";
import { FAQAccordion } from "@/components/FAQAccordion";
import { ReviewSection } from "@/components/ReviewSection";
import { HomeAnimations } from "@/components/HomeAnimations";
import { HeroWindow } from "@/components/HeroWindow";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { WordFill } from "@/components/WordFill";
import { QuoteWizard } from "@/components/QuoteWizard";
import { JobClips } from "@/components/JobClips";
import { siteConfig } from "@/lib/config";
import { processSteps } from "@/data/process";
import { faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Window Cleaning in Lakeway, Bee Cave & Austin, TX",
  description:
    "Hand-finished window cleaning, screen cleaning and pressure washing for homes in Lakeway, Bee Cave, West Lake Hills, The Hills and Austin, TX. Get a free quote in under a minute.",
  alternates: { canonical: "/" },
};

const facts = [
  { k: "Open daily", v: "8–5, seven days a week" },
  { k: "Fast replies", v: `We get back to you ${siteConfig.responseTime}` },
  { k: "Pure water", v: "Water-fed poles rinse glass spot-free" },
  { k: "Locally owned", v: `Based in ${siteConfig.serviceAreas[0]}, not a call center` },
];

const reasons = [
  {
    title: "We answer the phone",
    body: "Call or text and talk to a real person — not a voicemail loop.",
  },
  {
    title: "Careful around your home",
    body: "Landscaping, furniture and floors are treated like they're our own.",
  },
  {
    title: "Straightforward pricing",
    body: "You'll know the scope and price before we start. No surprises after.",
  },
];

export default function HomePage() {
  return (
    <HomeAnimations>
      <HeroWindow />

      {/* Statement */}
      <section className="relative overflow-hidden py-28 sm:py-40">
        <div aria-hidden="true" className="glow -right-40 top-10 h-[560px] w-[560px] opacity-60" />
        <Container className="relative">
          <Eyebrow>Why it matters</Eyebrow>
          <WordFill
            className="mt-8 max-w-[22ch] font-display text-[clamp(2.3rem,5.6vw,5rem)] leading-[1.02] tracking-[-0.025em]"
            text="You stop noticing your windows after a while. Then they're clean — and you notice everything."
          />
          <dl data-stagger className="mt-20 grid gap-px overflow-hidden rounded-card border border-line bg-line shadow-[0_30px_60px_-40px_rgba(0,0,0,.8)] sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.k} className="bg-[#081b2e] p-6 sm:p-7">
                <dt className="label text-accent">{f.k}</dt>
                <dd className="mt-3 text-[15.5px] leading-snug text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Services */}
      <section id="services" className="relative overflow-x-clip pb-28 sm:pb-40">
        <div aria-hidden="true" className="glow -left-48 top-1/3 h-[600px] w-[600px] opacity-40" />
        <Container className="relative">
          <SectionHeading
            eyebrow="What we do"
            title={
              <>
                Four services, <em className="text-wave">one visit.</em>
              </>
            }
            note="Book one or bundle them — pick everything you need in the quote and we'll handle it in a single trip."
          />
          <ServicesShowcase />
        </Container>
      </section>

      {/* On the job — real footage */}
      <section className="pb-28 sm:pb-40">
        <Container>
          <SectionHeading
            eyebrow="On the job"
            title={
              <>
                See us <em className="text-wave">at work.</em>
              </>
            }
            note="Real footage from real homes — not stock video."
          />
          <JobClips />
        </Container>
      </section>

      {/* Process — dark sheet */}
      <section
        id="process"
        className="ocean-band relative z-10 scroll-mt-20 overflow-hidden rounded-t-sheet py-28 text-cream sm:py-36"
      >
        <Container>
          <SectionHeading
            tone="cream"
            eyebrow="How it works"
            title={
              <>
                Clean windows in <em className="text-[#9fd8ff]">three easy steps.</em>
              </>
            }
          />
          <ol data-stagger className="grid gap-12 md:grid-cols-3 md:gap-8">
            {processSteps.map((step, i) => (
              <li key={step.title} className="glass-card rounded-card p-7 sm:p-8">
                <span className="block font-display text-[clamp(4.5rem,8vw,7rem)] leading-[0.8] tracking-[-0.04em] text-cream/20">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 font-body text-[19px] font-medium tracking-normal">{step.title}</h3>
                <p className="mt-2.5 max-w-[34ch] text-[15px] leading-relaxed text-cream/60">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Quote — the one thing this page is for */}
      <section
        id="quote"
        className="relative z-20 -mt-10 scroll-mt-16 overflow-hidden rounded-t-sheet bg-bg py-24 sm:py-32"
      >
        <div aria-hidden="true" className="glow -left-40 top-20 h-[520px] w-[520px] opacity-70" />
        <div aria-hidden="true" className="glow -right-32 bottom-0 h-[420px] w-[420px] opacity-50" />
        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div data-reveal className="lg:sticky lg:top-32 lg:self-start">
              <Eyebrow>Free quote</Eyebrow>
              <h2 className="mt-5 text-[clamp(2.6rem,5.4vw,4.6rem)]">
                Your price, <em className="text-wave">without the back-and-forth.</em>
              </h2>
              <p className="mt-6 max-w-[38ch] text-[16px] leading-relaxed text-ink-soft">
                {`Three quick taps and your number. We'll reply ${siteConfig.responseTime} with a price and a few open dates — no obligation, no pressure.`}
              </p>
              <div className="mt-10 border-t border-line pt-6">
                <p className="label text-ink-faint">Rather talk?</p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <LinkButton href={siteConfig.phoneHref} variant="ghost" size="sm">
                    Call {siteConfig.phone}
                  </LinkButton>
                  <LinkButton href={siteConfig.textHref} variant="ghost" size="sm">
                    Text us
                  </LinkButton>
                </div>
              </div>
            </div>
            <div data-reveal>
              <QuoteWizard id="quote-start" />
            </div>
          </div>
        </Container>
      </section>

      {/* Guarantee + reasons, over the house */}
      <section className="pb-28 sm:pb-40">
        <Container>
          <div className="relative overflow-hidden rounded-sheet">
            <div className="relative aspect-[4/5] sm:aspect-[16/9] lg:aspect-[16/7.5]">
              <Image
                src="/images/site/hero.jpg"
                alt="Limestone Hill Country home with tall, spotless glass windows at golden hour"
                fill
                sizes="(min-width: 1240px) 1140px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/30 to-black/0" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-10 lg:p-14">
              <div className="max-w-[640px]">
                <div data-reveal>
                  <p className="label text-white/60">Our promise</p>
                  <h2 className="mt-4 text-[clamp(2.2rem,4.6vw,4rem)] [text-shadow:0_16px_38px_rgba(0,0,0,.32)]">
                    {siteConfig.trustClaims.satisfactionGuarantee ? (
                      <>
                        Not happy? <em className="text-white/70">We come back free.</em>
                      </>
                    ) : (
                      <>
                        Built on <em className="text-white/70">the details.</em>
                      </>
                    )}
                  </h2>
                  {siteConfig.trustClaims.satisfactionGuarantee ? (
                    <p className="mt-4 max-w-[44ch] text-[15px] leading-relaxed text-white/75">
                      {siteConfig.satisfactionGuaranteeText}
                    </p>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
          <ul data-stagger className="mt-4 grid gap-4 md:grid-cols-3">
            {reasons.map((r, i) => (
              <li key={r.title} className="glass-card rounded-card p-7">
                <span className="label text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-4 font-display text-[28px] leading-[1.05]">{r.title}</p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">{r.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Service area */}
      <section className="border-t border-line py-24 sm:py-32">
        <Container>
          <Eyebrow>Where we work</Eyebrow>
          <ul data-stagger className="mt-10 flex flex-wrap items-baseline gap-x-6 gap-y-2 sm:gap-x-10">
            {siteConfig.serviceAreas.map((city, i) => (
              <li key={city} className="flex items-baseline gap-6 sm:gap-10">
                <span className="font-display text-[clamp(2.4rem,6.4vw,5.6rem)] leading-[1] tracking-[-0.03em]">
                  {city}
                </span>
                {i < siteConfig.serviceAreas.length - 1 ? (
                  <span aria-hidden="true" className="text-[clamp(1.2rem,2vw,2rem)] text-accent">
                    ✦
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[15px] text-ink-soft">
            {`…${siteConfig.serviceAreaNote}. Not sure if you're in range? Send a quote request and we'll tell you.`}
          </p>
        </Container>
      </section>

      <ReviewSection />

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 border-t border-line py-24 sm:py-32">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div data-reveal>
              <Eyebrow>Questions</Eyebrow>
              <h2 className="mt-5 text-[clamp(2.4rem,4.6vw,4rem)]">
                Good to <em className="text-wave">know.</em>
              </h2>
              <p className="mt-5 max-w-[32ch] text-[15px] leading-relaxed text-ink-soft">
                Something else on your mind? Text us at{" "}
                <a href={siteConfig.textHref} className="text-ink underline underline-offset-4">
                  {siteConfig.textNumber}
                </a>
                .
              </p>
            </div>
            <div data-reveal>
              <FAQAccordion />
            </div>
          </div>
        </Container>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema()) }}
        />
      </section>

      {/* Final CTA */}
      <section className="pb-24 sm:pb-32">
        <Container>
          <div className="relative overflow-hidden rounded-sheet bg-night text-cream">
            <Image
              src="/images/site/view.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-[50%_40%] opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-night/90 via-night/55 to-transparent" />
            <div className="relative px-6 py-20 sm:px-12 sm:py-28 lg:px-16 lg:py-32">
              <h2 data-reveal className="max-w-[14ch] text-[clamp(2.6rem,6vw,5.4rem)]">
                The view you <em className="text-cream/60">paid for.</em>
              </h2>
              <p data-reveal className="mt-5 max-w-[36ch] text-[16px] leading-relaxed text-cream/75">
                Get a free quote in under a minute. We&rsquo;ll handle the rest.
              </p>
              <div data-reveal className="mt-9 flex flex-wrap items-center gap-3">
                <LinkButton href="/#quote" variant="light" size="lg">
                  Get my free quote
                  <ArrowDisc inverse />
                </LinkButton>
                <LinkButton href={siteConfig.phoneHref} variant="glass">
                  Call {siteConfig.phone}
                </LinkButton>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </HomeAnimations>
  );
}
