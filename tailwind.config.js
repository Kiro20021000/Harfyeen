/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0f2a4a", 700: "#163a63", 900: "#0a1c33" },
        teal: { DEFAULT: "#0e9aa7", 600: "#0b7d88", 50: "#e7f6f7" },
        brand: { orange: "#f28c28", "orange-dark": "#c96a0c" },
        whatsapp: { DEFAULT: "#128c47", dark: "#0d6f38" },
      },
      fontFamily: {
        sans: ["Cairo", "Tajawal", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
