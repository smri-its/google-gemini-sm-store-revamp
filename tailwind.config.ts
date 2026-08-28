import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "sm-blue": "#0033ff",
        "sm-blue-dark": "#002199",
        "sm-navy": "#00186b",
        "sm-yellow": "#ffcc00",
        "sm-red": "#d92f2f",
        "sm-sky": "#e6f0ff",
        "holiday-blue": "var(--holiday-blue)",
        "holiday-blue-dark": "var(--holiday-blue-dark)",
        "holiday-ice": "var(--holiday-ice)",
        "holiday-white": "var(--holiday-white)",
        "holiday-silver": "var(--holiday-silver)",
        "holiday-frost": "var(--holiday-frost)",
        "holiday-gold": "var(--holiday-gold)",
      },
      maxWidth: {
        "sm-container": "1366px",
      },
    },
  },
  plugins: [],
};
export default config;
