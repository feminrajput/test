/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Scan all React source files
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],       // default body font
        heading: ["Poppins", "sans-serif"],  // for titles/headings
      },
    },
  },
  plugins: [],
}
