import Script from "next/script";

/**
 * The Blueworks "Meta Lead" intake form. Every quote request on the site
 * goes through this form, straight into Blueworks (our CRM).
 *
 * This is Blueworks' official embed code (Settings → Intake Forms →
 * "Meta Lead" → "Add to your website"), written as JSX with the same
 * attributes. form-embed.js resizes the iframe to the form's height, so it
 * never shows an inner scrollbar. Don't rebuild the form by hand.
 */
export function BlueworksForm() {
  return (
    <div className="overflow-hidden rounded-card border border-line bg-[#f3f7fb] shadow-[0_40px_100px_-50px_rgba(0,0,0,.9)]">
      <iframe
        data-blueworks-form=""
        src="https://blueworks.app/f/meta-lead-322257?embed=1"
        title="Meta Lead"
        loading="lazy"
        style={{ width: "100%", minHeight: "640px", border: 0 }}
        className="block"
      />
      <Script src="https://blueworks.app/form-embed.js" strategy="afterInteractive" />
    </div>
  );
}
