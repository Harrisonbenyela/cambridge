/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        navy: {
          DEFAULT: "#0b2545",
          light: "#12335f",
        },
        forest: {
          DEFAULT: "#1b4d2e",
          light: "#2f6b3f",
        },
        leaf: {
          DEFAULT: "#6ec82a",
          light: "#8fdb52",
          dark: "#529420",
        },
        gold: {
          DEFAULT: "#d4a017",
          light: "#e8c04a",
        },
        cream: "#f7f5ee",
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        body: ['"Inter"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
