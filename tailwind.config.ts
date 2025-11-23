/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    "bg-blue-600", "hover:bg-blue-700",
    "bg-green-600", "hover:bg-green-700",
    "bg-red-600", "hover:bg-red-700",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
