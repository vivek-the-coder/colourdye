/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#D62828', // Primary Red
          darkRed: '#A31D1D', // Primary Red Hover
          charcoal: '#0F0F10', // Dark
          steel: '#4A5568', // Secondary Technical
          light: '#F3F4F6', // Surface
          border: '#E5E7EB', // Borders
          white: '#FFFFFF'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
