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
        racing: {
          green: "#0F2318",
          dark: "#0A1910",
        },
        brand: {
          green: "#163A24",
          light: "#F7F5F0",
          cream: "#F8F4ED",
          gold: "#F5B800",
          yellow: "#E0B015",
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'serif'],
        bebas: ['var(--font-bebas)', 'Bebas Neue', 'sans-serif'],
        roboto: ['var(--font-roboto)', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
