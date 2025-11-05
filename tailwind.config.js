/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // <— importante ito para gumana dark mode
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      animation: {
    'gradient-x': 'gradient-x 8s ease infinite',
  },
  keyframes: {
    'gradient-x': {
      '0%, 100%': { 'background-position': '0% 50%' },
      '50%': { 'background-position': '100% 50%' },
    },
    },
  },
  plugins: [],
 }
}
