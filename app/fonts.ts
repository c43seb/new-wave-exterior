import { Instrument_Serif, Inter } from "next/font/google";

// Editorial serif for display type (with italic accents) + a calm grotesk
// for everything else. next/font self-hosts both at build time.
export const displayFont = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

export const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
