import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#142B29",
          light: "#1E3E3A",
        },
        stone: "#DEDBC9",
        paper: "#F8F6EF",
        water: {
          DEFAULT: "#3F6D66",
          dark: "#2C4E49",
        },
        walnut: "#4A382A",
        gold: {
          DEFAULT: "#C79A3E",
          dark: "#A87E2E",
        },
      },
      fontFamily: {
        display: ["'Piazzolla'", "serif"],
        body: ["'Archivo'", "sans-serif"],
        mono: ["'Space Mono'", "monospace"],
      },
      borderRadius: {
        DEFAULT: "2px",
        sm: "1px",
        md: "2px",
        lg: "3px",
      },
    },
  },
  plugins: [],
};

export default config;
