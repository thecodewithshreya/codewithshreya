import type { Config } from "tailwindcss";

const config: Config = {
  // `dark:` utilities follow the site's theme toggle (html.dark / html.light), not the OS setting.
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    // Class names built in lib/, e.g. the subject colours in lib/palette.ts.
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "Consolas", "monospace"],
      },
      // Semibold is the heaviest weight on the site; heavier utilities map to it.
      fontWeight: { bold: "600", extrabold: "600", black: "600" },
      colors: {
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        panel: "rgb(var(--color-panel) / <alpha-value>)",
        line: "rgb(var(--color-line) / <alpha-value>)",
      },
    },
  },
  plugins: [],
};

export default config;
