"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { enabledServices } from "@/data/services";
import { serviceMedia as media } from "@/data/serviceMedia";

/**
 * Editorial service list. On desktop, hovering or focusing a row swaps the
 * large image on the right; on phones each row shows its own image.
 */
export function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const current = enabledServices[active];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
      <ol data-stagger className="border-t border-line">
        {enabledServices.map((s, i) => {
          const on = i === active;
          const m = media[s.slug];
          return (
            <li key={s.slug} className="border-b border-line">
              <div
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group grid grid-cols-[auto_1fr] items-baseline gap-x-5 py-7 sm:gap-x-8 sm:py-9"
              >
                <span className={`label tabular-nums transition-colors ${on ? "text-ink" : "text-ink-faint"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
                    <h3
                      className={`text-[clamp(2rem,3.8vw,3.25rem)] transition-[color,transform] duration-500 ease-out lg:group-hover:translate-x-2 ${
                        on ? "text-ink" : "text-ink/45 max-lg:text-ink"
                      }`}
                    >
                      {s.name}
                      {s.isNew ? (
                        <span className="label ml-3 inline-block -translate-y-3 rounded-full border border-line-strong px-2 py-1 align-middle text-[9.5px] text-ink-soft">
                          New
                        </span>
                      ) : null}
                    </h3>
                    <Link
                      href={`/quote?service=${s.slug}`}
                      className="link-grow shrink-0 text-[13.5px] text-ink-soft hover:text-ink"
                    >
                      Add to quote +
                    </Link>
                  </div>
                  <p className="mt-3 max-w-[48ch] text-[15px] leading-relaxed text-ink-soft">
                    {s.shortDescription}
                  </p>
                  {m ? (
                    <div className="relative mt-5 aspect-[16/10] overflow-hidden rounded-card lg:hidden">
                      <Image src={m.src} alt={m.alt} fill sizes="90vw" className="object-cover" style={{ objectPosition: m.position }} />
                    </div>
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="relative hidden lg:block">
        <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-card bg-bg-sunken">
          {enabledServices.map((s, i) => {
            const m = media[s.slug];
            if (!m) return null;
            return (
              <Image
                key={s.slug}
                src={m.src}
                alt={i === active ? m.alt : ""}
                fill
                sizes="40vw"
                style={{ objectPosition: m.position }}
                className={`object-cover transition-[opacity,transform] duration-[900ms] ease-out ${
                  i === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
                }`}
              />
            );
          })}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#061423]/85 via-[#061423]/30 to-transparent" />
          <div className="absolute inset-x-6 bottom-6 flex items-end justify-between text-white">
            <p className="font-display text-[28px] leading-none">{current?.name}</p>
            <p className="label text-white/70">{String(active + 1).padStart(2, "0")} / {String(enabledServices.length).padStart(2, "0")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
