import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/Container";
import { Eyebrow } from "@/components/SectionHeading";
import { LinkButton, ArrowDisc } from "@/components/Button";
import { ServiceIcon } from "@/components/ServiceIcon";
import { HomeAnimations } from "@/components/HomeAnimations";
import { enabledServices, comingSoonServices } from "@/data/services";
import { serviceMedia } from "@/data/serviceMedia";
import { serviceSchema } from "@/lib/schema";
import { ViewTracker } from "@/components/ViewTracker";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Exterior and interior window cleaning, screen cleaning, and pressure washing for homes in Lakeway, Bee Cave, and the Austin area.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <HomeAnimations>
      <ViewTracker event="service_view" params={{ page: "services_index" }} />
      <section className="pb-16 pt-36 sm:pb-24 sm:pt-44">
        <Container>
          <div data-reveal>
            <Eyebrow>Services</Eyebrow>
            <h1 className="mt-6 max-w-[14ch] text-[clamp(3rem,8vw,7rem)] leading-[0.92] tracking-[-0.035em]">
              Everything outside, <em className="text-wave">made clear.</em>
            </h1>
            <p className="mt-7 max-w-[46ch] text-[17px] leading-relaxed text-ink-soft">
              Book one service or bundle a few &mdash; the quote takes under a minute and covers
              everything in a single visit.
            </p>
          </div>
          <nav aria-label="Services on this page" className="mt-12 flex flex-wrap gap-2">
            {enabledServices.map((s) => (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                className="tap-target inline-flex items-center rounded-full border border-line-strong px-4 text-[14px] text-ink-soft transition-colors hover:border-ink hover:text-ink"
              >
                {s.name}
              </a>
            ))}
          </nav>
        </Container>
      </section>

      {enabledServices.map((service, i) => {
        const m = serviceMedia[service.slug];
        const flip = i % 2 === 1;
        return (
          <section key={service.slug} id={service.slug} className="scroll-mt-24 border-t border-line py-20 sm:py-28">
            <Container>
              <div className={`grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
                {m ? (
                  <div data-reveal className="relative aspect-[4/5] overflow-hidden rounded-card bg-bg-sunken">
                    <Image src={m.src} alt={m.alt} fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" style={{ objectPosition: m.position }} />
                  </div>
                ) : null}
                <div data-reveal>
                  <div className="flex items-center gap-4 text-ink-faint">
                    <span className="label tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <ServiceIcon slug={service.slug} className="h-7 w-7" />
                    {service.isNew ? (
                      <span className="label rounded-full border border-line-strong px-2.5 py-1 text-[9.5px] text-ink-soft">New</span>
                    ) : null}
                  </div>
                  <h2 className="mt-5 text-[clamp(2.4rem,4.8vw,4.2rem)]">{service.name}</h2>
                  <p className="mt-4 max-w-[44ch] text-[16.5px] leading-relaxed text-ink-soft">{service.shortDescription}</p>

                  <dl className="mt-9 grid gap-6 border-t border-line pt-7 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <dt className="label text-ink-faint">What&rsquo;s included</dt>
                      <dd className="mt-3">
                        <ul className="space-y-2">
                          {service.whatsIncluded.map((item) => (
                            <li key={item} className="flex gap-3 text-[15px] text-ink">
                              <span aria-hidden="true" className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-ink" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                    <div>
                      <dt className="label text-ink-faint">Best for</dt>
                      <dd className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">{service.bestFor}</dd>
                    </div>
                    <div>
                      <dt className="label text-ink-faint">The result</dt>
                      <dd className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">{service.result}</dd>
                    </div>
                    {service.addOns?.length ? (
                      <div className="sm:col-span-2">
                        <dt className="label text-ink-faint">Popular add-ons</dt>
                        <dd className="mt-2 text-[14.5px] text-ink-soft">{service.addOns.join(" · ")}</dd>
                      </div>
                    ) : null}
                  </dl>

                  <div className="mt-9">
                    <LinkButton href={`/quote?service=${service.slug}`} size="lg">
                      Quote {service.name.toLowerCase()}
                      <ArrowDisc />
                    </LinkButton>
                  </div>
                </div>
              </div>
            </Container>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema(service)) }}
            />
          </section>
        );
      })}

      {comingSoonServices.length > 0 ? (
        <section className="border-t border-line py-20 sm:py-24">
          <Container>
            <Eyebrow>Coming soon</Eyebrow>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {comingSoonServices.map((service) => (
                <li key={service.slug} className="flex items-start gap-5 rounded-card border border-dashed border-line-strong p-7">
                  <ServiceIcon slug={service.slug} className="h-9 w-9 shrink-0 text-ink-faint" />
                  <div>
                    <p className="font-display text-[28px] leading-none">{service.name}</p>
                    <p className="mt-2 text-[14.5px] text-ink-soft">{service.shortDescription}</p>
                    <p className="mt-3 text-[13px] text-ink-faint">Not bookable yet &mdash; mention it in your quote notes and we&rsquo;ll follow up.</p>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <section className="pb-24">
        <Container>
          <div className="flex flex-col items-start gap-6 ocean-band rounded-sheet px-8 py-14 text-cream sm:flex-row sm:items-center sm:justify-between sm:px-14">
            <h2 className="text-[clamp(2rem,4vw,3.2rem)]">
              Not sure what you need? <em className="text-cream/55">We&rsquo;ll advise.</em>
            </h2>
            <LinkButton href="/quote" variant="light" size="lg">
              Start my quote
              <ArrowDisc inverse />
            </LinkButton>
          </div>
        </Container>
      </section>
    </HomeAnimations>
  );
}
