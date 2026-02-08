/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef5ff",
          100: "#d9e7ff",
          200: "#b3cfff",
          300: "#86b0ff",
          400: "#5a8cff",
          500: "#3368ff",
          600: "#204ee6",
          700: "#193cc2",
          800: "#162f94",
          900: "#142770"
        }
      }
    }
  },
  plugins: []
};
