/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0B0F1A",
        surface: "#111827",
        card: "#141C2E",
        border: "#1E2D45",
        accent: "#7C6EFA",
        teal: "#06B6D4",
        rose: "#F43F5E",
        amber: "#F59E0B",
        emerald: "#10B981",
        lavender: "#A78BFA",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
