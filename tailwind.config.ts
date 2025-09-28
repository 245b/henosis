import type { Config } from "tailwindcss";
import animatePlugin from "tailwindcss-animate";
import typography from "@tailwindcss/typography";
import containerQueries from "@tailwindcss/container-queries";
import lineClamp from "@tailwindcss/line-clamp";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx,mdx}", "./components/**/*.{ts,tsx}", "./content/**/*.{mdx,md}"],
  theme: {
    extend: {
      colors: {
        background: "var(--bg)",
        surface: "var(--surface)",
        primary: "var(--text-primary)",
        muted: "var(--text-dim)",
        ember: "var(--accent-1)",
        amber: "var(--accent-2)",
        teal: "var(--accent-3)",
        ring: "var(--ring)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      boxShadow: {
        glow: "0 20px 45px rgba(20, 184, 166, 0.12)",
        card: "0 20px 40px rgba(12, 20, 32, 0.35)",
      },
      backdropBlur: {
        xs: "2px",
      },
      fontFamily: {
        sans: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      transitionTimingFunction: {
        "in-out-soft": "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [animatePlugin, typography, containerQueries, lineClamp],
};

export default config;
