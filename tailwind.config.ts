import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/sections/**/*.{ts,tsx}",
  ],
  // Gradient stops used via interpolation in src/data/*.ts — Tailwind's JIT
  // can't see those, so we keep them generated.
  safelist: [
    "bg-gradient-to-br",
    "bg-gradient-to-r",
    "from-brand-500",
    "from-violet-500",
    "from-fuchsia-500",
    "from-blue-500",
    "from-cyan-400",
    "from-cyan-500",
    "from-amber-500",
    "from-emerald-500",
    "from-rose-500",
    "via-fuchsia-500",
    "via-blue-500",
    "via-teal-500",
    "to-fuchsia-500",
    "to-pink-500",
    "to-cyan-400",
    "to-cyan-500",
    "to-indigo-500",
    "to-orange-500",
    "to-teal-500",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        brand: {
          50: "#f3f0ff",
          100: "#e9e2ff",
          200: "#d5c8ff",
          300: "#b69eff",
          400: "#9670ff",
          500: "#7a4dff",
          600: "#6a31ff",
          700: "#5b22e8",
          800: "#4b1cc0",
          900: "#3f1c9a",
        },
        ink: {
          50: "#f7f7f9",
          100: "#eceef2",
          200: "#d4d8e0",
          300: "#aab1bf",
          400: "#7a8294",
          500: "#525a6c",
          600: "#3a4254",
          700: "#2a3142",
          800: "#1a1f2e",
          900: "#0d111c",
          950: "#06080f",
        },
      },
      backgroundImage: {
        "grid-light":
          "linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)",
        "grid-dark":
          "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(ellipse at center, transparent 0%, var(--tw-gradient-stops))",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(122, 77, 255, 0.45)",
        soft: "0 10px 40px -10px rgba(0,0,0,0.15)",
      },
      animation: {
        "blob-slow": "blob 18s ease-in-out infinite",
        "blob-med": "blob 14s ease-in-out infinite reverse",
        "gradient-x": "gradient-x 8s ease infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
      keyframes: {
        blob: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(40px,-30px) scale(1.1)" },
          "66%": { transform: "translate(-30px,30px) scale(0.95)" },
        },
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
