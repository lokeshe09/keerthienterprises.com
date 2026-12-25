/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0A66C2",
        secondary: "#22B8CF",
        ink: "#0A1428",
        navy: { DEFAULT: "#0F1E3A", light: "#1A2C52" },
        gold: { DEFAULT: "#C49A45", light: "#E3C37E", deep: "#9C7A33" },
        paper: "#F4F5F8",
        line: "#DDE2EA",
        slate2: "#4B5568",
        mist: "#A3AEC2",
      },
      fontFamily: {
        display: ["Geist", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        sans: ["Geist", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};
