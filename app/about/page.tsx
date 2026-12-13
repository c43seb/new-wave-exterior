import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/Container";
import { Eyebrow } from "@/components/SectionHeading";
import { LinkButton, ArrowDisc } from "@/components/Button";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "About",
  description: `${siteConfig.businessName} is a locally owned window cleaning business serving ${siteConfig.serviceAreas[0]} and the surrounding Austin area.`,
  alternates: { canonical: "/about" },
};

const values = [
  {
    title: "Work ethic",
    body: "We show up, do the job thoroughly, and don't cut corners to save time.",
  },
  {
    title: "Communication",
    body: "You'll know when we're coming, what's included, and what to expect — no guessing.",
  },
  {
    title: "Attention to detail",
    body: "Sills, tracks, and corners get the same care as the glass itself.",
  },
  {
    title: "Respect for your home",
    body: "We treat landscaping, furniture, and everything around the job site carefully.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="pb-20 pt-32 sm:pb-28 sm:pt-40">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
            <div>
              <Eyebrow>About us</Eyebrow>
              <h1 className="mt-6 max-w-[14ch] text-[clamp(2.8rem,6.4vw,5.6rem)] leading-[0.95] tracking-[-0.03em]">
                A local crew, <em className="text-wave">built on the details.</em>
              </h1>
              <div className="mt-8 max-w-[58ch] space-y-5 text-[16.5px] leading-relaxed text-ink-soft">
                <p>
                  {siteConfig.businessName} is locally owned and operated, serving{" "}
                  {siteConfig.serviceAreas.join(", ")}, and nearby communities. We&rsquo;re a
                  young, motivated team — and we take that as motivation to earn trust the direct
                  way: by showing up, communicating clearly, and doing careful work every time.
                </p>
                <p>
                  We&rsquo;re not trying to be the biggest crew in the area. We&rsquo;re trying to
                  be the one homeowners call again next year, and the one they recommend to a
                  neighbor. That means being easy to reach, straightforward about pricing and
                  scope, and treating every property like it&rsquo;s the only job on the schedule
                  that day.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-sheet">
              <Image
                src="/images/about/water-fed-pole-cleaning.jpg"
                alt="A New Wave Exterior technician exterior window cleaning with a water-fed pole system reaching a second-story window"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="ocean-band rounded-t-sheet py-24 text-cream sm:py-32">
        <Container>
          <h2 className="text-[clamp(2.4rem,5vw,4.4rem)]">
            What we <em className="text-[#9fd8ff]">focus on.</em>
          </h2>
          <div className="mt-14 grid gap-px overflow-hidden rounded-card border border-cream/10 bg-cream/10 sm:grid-cols-2">
            {values.map((v, i) => (
              <div key={v.title} className="bg-[#0a2744]/80 p-8 sm:p-10">
                <span className="label text-cream/35">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-[30px]">{v.title}</h3>
                <p className="mt-2 max-w-[40ch] text-[15px] leading-relaxed text-cream/60">{v.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[clamp(2rem,4vw,3.2rem)]">Want to see if we&rsquo;re a fit?</h2>
              <p className="mt-1.5 text-[15px] text-ink-soft">
                Reach out and tell us what you need — we&rsquo;ll follow up {siteConfig.responseTime}.
              </p>
            </div>
            <LinkButton href="/quote" size="lg">
              Get a free quote
              <ArrowDisc />
            </LinkButton>
          </div>
        </Container>
      </section>
    </>
  );
}
