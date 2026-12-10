import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.ts"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1240px" },
    },
    extend: {
      colors: {
        // Brand palette taken from the Orbis Mercator logo
        navy: { DEFAULT: "#0F2748", 50: "#EEF2F8", 100: "#D6DFEC", 700: "#174075", 800: "#0F2748", 900: "#0A1A33" },
        accent: { DEFAULT: "#E47134", light: "#F29A5C", dark: "#A84C18" }, // logo orange; "dark" is for small text on light backgrounds
        ivory: { DEFAULT: "#F7F4EE", dark: "#EDE7DB" },
        charcoal: { DEFAULT: "#18202D", soft: "#4A5263" },
        mist: { DEFAULT: "#E7EDF3", dark: "#CFDAE6" },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15,39,72,0.04), 0 8px 24px -8px rgba(15,39,72,0.12)",
        lift: "0 2px 4px rgba(15,39,72,0.06), 0 20px 40px -12px rgba(15,39,72,0.22)",
      },
      letterSpacing: { eyebrow: "0.18em" },
    },
  },
  plugins: [],
};

export default config;
