import type { Config } from "tailwindcss";

// The camp's colors: the orange, navy and lime of the Camp Gan Izzy logo, the sky blue of the camp
// T-shirts, and a warm cream background. ("sun" is the logo's orange, used for the main buttons.)
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sky: { 50: "#eef7ff", 100: "#d9edff", 300: "#8cc8f5", 500: "#3a95dc", 600: "#2577bd", 700: "#1d5f99" },
        navy: { 700: "#2e2e86", 800: "#1e1e64", 900: "#141443" },
        sun: { 300: "#ffc98a", 400: "#f7a043", 500: "#f28a19" },
        lime: { 400: "#a8cf26" },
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
