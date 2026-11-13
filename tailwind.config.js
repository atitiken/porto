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
        sans: ['"Space Grotesk"', "system-ui", "sans-serif"],
      },
      colors: {
        term: {
          bg: "var(--term-bg)",
          surface: "var(--term-surface)",
          elevated: "var(--term-elevated)",
          border: "var(--term-border)",
          active: "var(--term-active)",
          accent: "var(--term-accent)",
          secondary: "var(--term-secondary)",
          warn: "var(--term-warn)",
          text: "var(--term-text)",
          muted: "var(--term-muted)",
        },
      },
    },
  },
  plugins: [],
};
