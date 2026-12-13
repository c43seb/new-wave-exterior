/** Wordmark: serif "New Wave" with a tracked-caps "Exterior" and a small wave mark. */
export function Logo({ tone = "ink" }: { tone?: "ink" | "cream" }) {
  const color = tone === "cream" ? "text-cream" : "text-ink";
  return (
    <span className={`inline-flex items-center gap-2.5 ${color}`}>
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="15" stroke="currentColor" strokeOpacity=".35" />
        <path
          d="M6 18.5c2.2 0 2.2-3 4.4-3s2.2 3 4.4 3 2.2-3 4.4-3 2.2 3 4.4 3 2.2-3 2.4-3"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path d="M9 12.5h14" stroke="currentColor" strokeOpacity=".5" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[22px] tracking-[-0.02em]">New Wave</span>
        <span className="mt-[3px] text-[8.5px] font-medium uppercase tracking-[0.42em] opacity-60">
          Exterior
        </span>
      </span>
    </span>
  );
}
