import { faqs } from "@/data/faqs";

/**
 * Native <details>/<summary> — fully keyboard operable and accessible
 * without any custom JS or ARIA wiring.
 */
export function FAQAccordion() {
  return (
    <div className="border-t border-line">
      {faqs.map((faq, i) => (
        <details key={faq.question} className="group border-b border-line">
          <summary className="tap-target flex cursor-pointer list-none items-center gap-6 py-6 marker:content-none">
            <span className="label w-6 shrink-0 tabular-nums text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
            <span className="flex-1 text-[17px] font-medium leading-snug text-ink sm:text-[19px]">{faq.question}</span>
            <span
              aria-hidden="true"
              className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-strong transition-colors duration-300 group-open:border-accent group-open:bg-accent group-open:text-white"
            >
              <span className="absolute h-px w-3.5 bg-current" />
              <span className="absolute h-3.5 w-px bg-current transition-transform duration-300 group-open:rotate-90" />
            </span>
          </summary>
          <p className="max-w-[60ch] pb-7 pl-12 pr-12 text-[15px] leading-relaxed text-ink-soft">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
