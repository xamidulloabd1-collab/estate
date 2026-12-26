import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        graphite: { DEFAULT: "#1F2421", 900: "#141815", 700: "#2C332E" },
        ivory: { DEFAULT: "#F6F3EC", 200: "#EDE8DD" },
        olive: { DEFAULT: "#5B6B4A", 600: "#4A5A3B", 300: "#8A9A78" },
        limestone: { DEFAULT: "#D8CFC0" },
        copper: { DEFAULT: "#B87333" },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        estate: "0 1px 2px rgba(20,24,21,.06), 0 8px 24px rgba(20,24,21,.06)",
      },
    },
  },
  plugins: [],
};
export default config;
