/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { display: ['Manrope', 'sans-serif'], sans: ['DM Sans', 'sans-serif'] },
      colors: { ink: '#0c1020', mist: '#f6f7fb', accent: '#5b4bff', teal: '#5eead4' },
      boxShadow: { soft: '0 24px 70px rgba(28, 37, 65, .12)' },
    },
  },
  plugins: [],
}
