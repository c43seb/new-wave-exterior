import { ReactNode } from "react";

export function Eyebrow({ children, tone = "ink" }: { children: ReactNode; tone?: "ink" | "cream" }) {
  return (
    <p
      className={`label flex items-center gap-3 ${
        tone === "cream" ? "text-cream/60" : "text-ink-faint"
      }`}
    >
      <span aria-hidden="true" className={`block h-px w-8 ${tone === "cream" ? "bg-cream/40" : "bg-ink/30"}`} />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  note,
  tone = "ink",
}: {
  eyebrow: string;
  title: ReactNode;
  note?: ReactNode;
  tone?: "ink" | "cream";
}) {
  return (
    <div data-reveal className="mb-12 grid gap-6 sm:mb-16 lg:grid-cols-[1fr_auto] lg:items-end">
      <div>
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        <h2 className="mt-5 text-[clamp(2.4rem,5.4vw,4.6rem)]">{title}</h2>
      </div>
      {note ? (
        <p className={`max-w-[34ch] text-[15.5px] leading-relaxed ${tone === "cream" ? "text-cream/65" : "text-ink-soft"}`}>
          {note}
        </p>
      ) : null}
    </div>
  );
}
