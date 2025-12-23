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
        primary: '#1C5D99',
        secondary: '#6A8CAF',
        accent: '#2D7BC4',
        background: '#F8F8F8',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #1C5D99 0%, #6A8CAF 50%, #2D7BC4 100%)',
      },
    },
  },
  plugins: [],
}
