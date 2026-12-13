import Image from "next/image";

/** Brand mark (the surfer emblem) beside the "New Wave / Exterior" wordmark. */
export function Logo({ tone = "ink" }: { tone?: "ink" | "cream" }) {
  const color = tone === "cream" ? "text-cream" : "text-ink";
  return (
    <span className={`inline-flex items-center gap-2.5 ${color}`}>
      <Image
        src="/brand/logo-mark.png"
        alt=""
        width={40}
        height={40}
        priority
        className="h-10 w-10 shrink-0 rounded-full bg-black ring-1 ring-[#7cc4ff]/35 shadow-[0_0_18px_-4px_rgba(59,156,255,.6)]"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[22px] tracking-[-0.02em]">New Wave</span>
        <span className="mt-[3px] text-[8.5px] font-medium uppercase tracking-[0.42em] opacity-60">
          Exterior
        </span>
      </span>
    </span>
  );
}

/** The full badge logo (emblem + lettering), for dark surfaces. */
export function LogoBadge({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/brand/logo-full.jpg"
      alt="New Wave Exterior — window cleaning, pressure washing, home services"
      width={900}
      height={851}
      sizes="240px"
      className={`h-auto w-[220px] rounded-card bg-black ${className}`}
    />
  );
}
