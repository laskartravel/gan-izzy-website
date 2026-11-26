import type { Config } from "tailwindcss";

// The camp's colors: the sky blue of the camp T-shirts, a deep navy for text, sunshine yellow
// for the main buttons, and a warm cream background.
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sky: { 50: "#eef7ff", 100: "#d9edff", 300: "#8cc8f5", 500: "#3a95dc", 600: "#2577bd", 700: "#1d5f99" },
        navy: { 700: "#163a63", 800: "#0f2b4c", 900: "#0a1f38" },
        sun: { 300: "#ffe08a", 400: "#ffd04d", 500: "#f8b820" },
        cream: "#fffaf0",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
