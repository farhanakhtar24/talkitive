import type { Config } from "tailwindcss";

// Colours are CSS variables from app/globals.css, so each one has a light and
// a dark value and components never need dark: variants.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: token("canvas"),
        surface: token("surface"),
        raised: token("raised"),
        line: token("line"),
        ink: token("ink"),
        muted: token("muted"),
        accent: { DEFAULT: token("accent"), ink: token("accent-ink") },
        bubble: { DEFAULT: token("bubble"), ink: token("bubble-ink") },
        online: token("online"),
        danger: { DEFAULT: token("danger"), ink: token("danger-ink") },
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      keyframes: {
        rise: {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "none" },
        },
      },
      animation: { rise: "rise 180ms ease-out" },
    },
  },
  plugins: [],
};
export default config;
