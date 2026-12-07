/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#ECE8E1",
        foreground: "#17181B",
        muted: "#626262",
        card: "#FFFFFF",
        border: "#D9D4CC",
        primary: "#FF5A1F",
        secondary: "#F5F2ED",
        accent: "#FF5A1F",
      },
    },
  },
  plugins: [],
};
