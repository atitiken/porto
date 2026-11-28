/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
        sans: ['"IBM Plex Sans"', "system-ui", "-apple-system", "sans-serif"],
      },
      colors: {
        term: {
          bg: "rgb(var(--term-bg) / <alpha-value>)",
          surface: "rgb(var(--term-surface) / <alpha-value>)",
          elevated: "rgb(var(--term-elevated) / <alpha-value>)",
          border: "rgb(var(--term-border) / <alpha-value>)",
          "border-control": "rgb(var(--term-border-control) / <alpha-value>)",
          active: "rgb(var(--term-active) / <alpha-value>)",
          secondary: "rgb(var(--term-secondary) / <alpha-value>)",
          warn: "rgb(var(--term-warn) / <alpha-value>)",
          text: "rgb(var(--term-text) / <alpha-value>)",
          muted: "rgb(var(--term-muted) / <alpha-value>)",
        },
      },
    },
  },
  plugins: [],
};
