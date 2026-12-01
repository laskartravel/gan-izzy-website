import type { Config } from "tailwindcss";

// The camp's colors: the orange, navy and lime of the Camp Gan Izzy logo, the sky blue of the camp
// T-shirts, and a warm cream background. ("sun" is the logo's orange, used for the main buttons.)
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sky: { 50: "#eef8ff", 100: "#d6eeff", 300: "#86cdfa", 500: "#178ee0", 600: "#1580d0", 700: "#1366a8" },
        navy: { 700: "#2e2e86", 800: "#1e1e64", 900: "#141443" },
        sun: { 300: "#ffc98a", 400: "#f7a043", 500: "#f28a19" },
        lime: { 400: "#a8cf26" },
        cream: "#fffaf0",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        fun: ["var(--font-fun)", "var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
