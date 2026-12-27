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
        turquoise: {
          50: "#F0FDFA",
          100: "#CCFBF1",
          500: "#14B8A6",
          600: "#0D9488", // Primary Brand Turquoise
          700: "#0F766E",
          900: "#134E4A", // Deep Header/Footer Accent
        },
        gold: {
          100: "#FEF3C7",
          400: "#FBBF24",
          500: "#D4AF37", // Classic Accent Gold
          600: "#B45309",
        },
      },
    },
  },
  plugins: [],
};
export default config;