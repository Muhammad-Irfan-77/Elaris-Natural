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
        brand: {
          emerald: "#123b16",
          "emerald-dark": "#0a240d",
          "emerald-mid": "#1c5221",
          gold: "#b68f53",
          "gold-light": "#d4b47c",
          "gold-dark": "#8c6934",
          cream: "#fbf3e1",
          ivory: "#fdfaf2",
          green: "#4c8c20",
          "green-dark": "#3a6d17",
          "green-light": "#eef6e6",
          ink: "#1c2419",
          muted: "#636b5f",
          border: "#e5dec9",
          surface: "#f8f4e8",
        },
      },
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Playfair Display", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
