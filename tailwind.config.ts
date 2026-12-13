import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg-rgb) / <alpha-value>)",
        "bg-raised": "rgb(var(--bg-raised-rgb) / <alpha-value>)",
        "bg-sunken": "var(--bg-sunken)",
        ink: "rgb(var(--ink-rgb) / <alpha-value>)",
        "ink-soft": "var(--ink-soft)",
        "ink-faint": "var(--ink-faint)",
        accent: "rgb(var(--accent-rgb) / <alpha-value>)",
        "accent-strong": "rgb(var(--accent-strong-rgb) / <alpha-value>)",
        "accent-soft": "var(--accent-soft)",
        night: "rgb(var(--night-rgb) / <alpha-value>)",
        "night-raised": "var(--night-raised)",
        cream: "rgb(var(--cream-rgb) / <alpha-value>)",
        sun: "rgb(var(--sun-rgb) / <alpha-value>)",
        "sun-soft": "var(--sun-soft)",
        line: "var(--line)",
        "line-strong": "var(--line-strong)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        sm: "8px",
        DEFAULT: "12px",
        card: "24px",
        sheet: "40px",
      },
      maxWidth: {
        wrap: "1240px",
      },
      screens: {
        xs: "375px",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
