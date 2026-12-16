import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        secondary: "var(--color-fg-muted)",
      },
      spacing: {
        gutter: "24px",
        "container-max": "1120px",
        "section-gap": "56px",
      },
      fontFamily: {
        "body-md": ["var(--font-sans)", "system-ui", "sans-serif"],
        "code-md": ["var(--font-mono)", "ui-monospace", "monospace"],
        "metric-lg": ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
