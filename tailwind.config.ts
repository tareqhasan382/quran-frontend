import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/modules/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/shared/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0f9f6",
          100: "#d1ede2",
          200: "#a3dbc6",
          300: "#74c4a5",
          400: "#4ba884",
          500: "#2d8c6a",
          600: "#227056",
          700: "#1d5a47",
          800: "#1a493b",
          900: "#173d32",
          950: "#0c231d",
        },
      },
      fontFamily: {
        arabic: ["var(--font-arabic)", "serif"],
        sans: ["var(--font-geist-sans)", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
