import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";
import typography from "@tailwindcss/typography";
import containerQueries from "@tailwindcss/container-queries";
import lineClamp from "@tailwindcss/line-clamp";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{md,mdx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--color-background)",
        surface: "var(--color-surface)",
        "text-primary": "var(--color-text-primary)",
        "text-dim": "var(--color-text-dim)",
        ember: "var(--color-ember)",
        amber: "var(--color-amber)",
        teal: "var(--color-teal)",
        ring: "var(--color-ring)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      boxShadow: {
        glass: "0 20px 60px rgba(11, 15, 26, 0.65)",
        glow: "0 0 0 1px rgba(236, 122, 55, 0.6), 0 10px 40px rgba(21, 184, 166, 0.3)",
      },
      backdropBlur: {
        glass: "8px",
      },
      fontFamily: {
        sans: [
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-100% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        shimmer: "shimmer 3s ease-in-out infinite",
      },
    },
  },
  plugins: [
    typography({
      className: "prose",
    }),
    containerQueries,
    lineClamp,
    plugin(({ addVariant }) => {
      addVariant("supports-backdrop", "@supports (backdrop-filter: blur(1px))");
    }),
  ],
};

export default config;
