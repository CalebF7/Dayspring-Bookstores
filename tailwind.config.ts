import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Primary accent — warm literary gold (upgraded from pure orange)
        amber: "#E8822A",
        "amber-gold": "#D4A853",
        "amber-light": "#FBBF24",
        // Neutrals
        charcoal: "#0B0B0C",
        surface: "#161618",
        "surface-hover": "#202023",
        stone: "#9E9A90",
        // Parchment white — softer than #FFF for text
        parchment: "#F4F1EA",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        jakarta: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
      },
      animation: {
        scroll: "scroll 60s linear infinite",
        "scroll-reverse": "scroll-reverse 60s linear infinite",
        spinner: "spinner 0.8s linear infinite",
        "float-up": "float-up 1s ease-out forwards",
        "bounce-subtle": "bounce-subtle 2.5s ease-in-out infinite",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
      },
      keyframes: {
        scroll: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "scroll-reverse": {
          "0%": { transform: "translateX(50%)" },
          "100%": { transform: "translateX(0)" },
        },
        spinner: {
          "0%": { opacity: "1" },
          "100%": { opacity: "0.15" },
        },
        "float-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "bounce-subtle": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.7" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
