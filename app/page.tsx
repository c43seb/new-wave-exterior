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
import { JobClips } from "@/components/JobClips";
import { LoopVideo } from "@/components/LoopVideo";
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

/** Circular type turning slowly around the real logo. */
function PromiseSeal({ text }: { text: string }) {
  return (
    <div className="relative mx-auto h-[210px] w-[210px] shrink-0 sm:h-[250px] sm:w-[250px]">
      <svg viewBox="0 0 200 200" className="seal-spin absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id="promise-seal-path" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
        </defs>
        <circle cx="100" cy="100" r="97" fill="none" stroke="rgba(160,215,255,.22)" />
        <circle cx="100" cy="100" r="63" fill="none" stroke="rgba(160,215,255,.16)" strokeDasharray="2 5" />
        {/* Keep the trailing space (SVG strips it by default) and fill the
            whole circumference, so the join spaces like every other gap. */}
        <text
          fill="#eef6fc"
          fontSize="10.5"
          fontWeight="500"
          letterSpacing="3"
          xmlSpace="preserve"
          style={{ textTransform: "uppercase", whiteSpace: "pre" }}
        >
          <textPath href="#promise-seal-path" textLength="499.5" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <Image
        src="/brand/logo-mark.png"
        alt=""
        width={104}
        height={104}
        className="absolute left-1/2 top-1/2 h-[92px] w-[92px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black shadow-[0_0_50px_-8px_rgba(59,156,255,.75)] ring-1 ring-[#7cc4ff]/35 sm:h-[104px] sm:w-[104px]"
      />
    </div>
  );
}

export default function HomePage() {
  return (
    <HomeAnimations>
      <HeroWindow />

      {/* Statement, then the glass film */}
      <section className="relative overflow-hidden pb-28 pt-28 sm:pb-40 sm:pt-40">
        <div aria-hidden="true" className="glow -right-40 top-10 h-[560px] w-[560px] opacity-60" />
        <Container className="relative">
          <Eyebrow>Why it matters</Eyebrow>
          <WordFill
            className="mt-8 max-w-[22ch] font-display text-[clamp(2.3rem,5.6vw,5rem)] leading-[1.02] tracking-[-0.025em]"
            text="You stop noticing your windows after a while. Then they're clean — and you notice everything."
          />
        </Container>
        <Container className="relative mt-16 sm:mt-20">
          <div
            data-film
            className="relative overflow-hidden rounded-sheet border border-line bg-[#071a2d] shadow-[0_50px_120px_-50px_rgba(0,0,0,.95)]"
          >
            <div className="relative aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]">
              <LoopVideo
                src="/videos/glass-rinse.mp4"
                poster="/videos/glass-rinse.jpg"
                rate={0.8}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,20,35,.35)_0%,rgba(6,20,35,0)_30%,rgba(6,20,35,.2)_60%,rgba(6,20,35,.94)_100%)]" />
              <p className="label absolute left-5 top-5 flex items-center gap-2 rounded-full bg-[#04101c]/55 px-3 py-1.5 text-ink backdrop-blur sm:left-7 sm:top-7">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(59,156,255,.9)]" />
                Pure-water rinse
              </p>
            </div>
            <dl data-stagger className="film-facts">
              {facts.map((f) => (
                <div key={f.k} className="glass-card rounded-[18px] p-4 sm:rounded-card sm:p-6">
                  <dt className="label text-accent">{f.k}</dt>
                  <dd className="mt-2 text-[13.5px] leading-snug text-ink sm:mt-2.5 sm:text-[15px]">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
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
                {`A few quick questions and your number. We'll reply ${siteConfig.responseTime} with a price and a few open dates — no obligation, no pressure.`}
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
            <div data-reveal className="glass-card flex flex-col justify-between gap-10 rounded-sheet p-8 sm:p-12">
              <p className="font-display text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.05] text-ink">
                Tell us about your home, <em className="text-wave">get your starting price.</em>
              </p>
              <div>
                <LinkButton href="/quote" size="lg">
                  Start my free quote
                  <ArrowDisc />
                </LinkButton>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Promise */}
      <section className="pb-28 sm:pb-40">
        <Container>
          <div className="glass-card relative overflow-hidden rounded-sheet px-6 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div aria-hidden="true" className="glow -left-28 -top-28 h-[460px] w-[460px] opacity-80" />
            <div className="relative grid items-center gap-12 lg:grid-cols-[auto_1fr] lg:gap-20">
              <PromiseSeal
                text={
                  siteConfig.trustClaims.satisfactionGuarantee
                    ? "Satisfaction guaranteed · New Wave Exterior · "
                    : "Hand-finished · Locally owned · New Wave Exterior · "
                }
              />
              <div data-reveal>
                <Eyebrow>Our promise</Eyebrow>
                <h2 className="mt-5 max-w-[16ch] text-[clamp(2.4rem,5vw,4.4rem)]">
                  {siteConfig.trustClaims.satisfactionGuarantee ? (
                    <>
                      Not happy? <em className="text-wave">We come back free.</em>
                    </>
                  ) : (
                    <>
                      Built on <em className="text-wave">the details.</em>
                    </>
                  )}
                </h2>
                {siteConfig.trustClaims.satisfactionGuarantee ? (
                  <p className="mt-5 max-w-[46ch] text-[16px] leading-relaxed text-ink-soft">
                    {siteConfig.satisfactionGuaranteeText}
                  </p>
                ) : null}
              </div>
            </div>
            <ul
              data-stagger
              className="relative mt-14 grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-3"
            >
              {reasons.map((r, i) => (
                <li key={r.title} className="bg-[#0a1f34] p-7">
                  <span className="label text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-4 font-display text-[28px] leading-[1.05]">{r.title}</p>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">{r.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Service area */}
      <section className="border-t border-line py-24 sm:py-32">
        <Container>
          <Eyebrow>Where we work</Eyebrow>
        </Container>
        <div className="marquee mt-10">
          <ul className="marquee-track">
            {[...siteConfig.serviceAreas, ...siteConfig.serviceAreas].map((city, i) => {
              const dup = i >= siteConfig.serviceAreas.length;
              return (
                <li
                  key={`${city}-${i}`}
                  aria-hidden={dup ? true : undefined}
                  className={`flex items-center gap-8 pr-8 sm:gap-12 sm:pr-12 ${dup ? "marquee-dup" : ""}`}
                >
                  <span
                    className={`whitespace-nowrap font-display text-[clamp(3rem,8vw,7.5rem)] leading-[1.1] tracking-[-0.03em] ${
                      (i % siteConfig.serviceAreas.length) % 2 === 1 ? "text-wave italic" : ""
                    }`}
                  >
                    {city}
                  </span>
                  <span aria-hidden="true" className="text-[clamp(1.2rem,2.2vw,2.2rem)] text-accent">
                    ✦
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
        <Container>
          <p className="mt-10 text-[15px] text-ink-soft">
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
          <div className="relative isolate overflow-hidden rounded-sheet border border-line bg-[#030d18] text-cream">
            <div aria-hidden="true" className="wave-layer cta-wave">
              <LoopVideo src="/videos/wave.mp4" />
            </div>
            <div aria-hidden="true" className="glow -bottom-40 right-0 h-[420px] w-[620px] opacity-60" />
            <div className="relative px-6 py-20 sm:px-12 sm:py-28 lg:px-16 lg:py-32">
              <h2 data-reveal className="max-w-[14ch] text-[clamp(2.6rem,6vw,5.4rem)]">
                The view you <em className="text-wave">paid for.</em>
              </h2>
              <p data-reveal className="mt-5 max-w-[36ch] text-[16px] leading-relaxed text-cream/75">
                Get a free quote in under a minute. We&rsquo;ll handle the rest.
              </p>
              <div data-reveal className="mt-9 flex flex-wrap items-center gap-3">
                <LinkButton href="/quote" variant="light" size="lg">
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
