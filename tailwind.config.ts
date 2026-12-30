import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      colors: {
        lab: {
          bg: "var(--bg)",
          surface: "var(--surface)",
          card: "var(--card)",
          border: "var(--border)",
          "border-strong": "var(--border-strong)",
          fg: "var(--fg)",
          secondary: "var(--fg-secondary)",
          muted: "var(--muted)",
          ref: "var(--accent-ref)",
          ghost: "var(--accent-ghost)",
          ok: "var(--accent-ok)",
        },
      },
    },
  },
  plugins: [],
};

export default config;
