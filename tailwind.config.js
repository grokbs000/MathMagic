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
          50: '#f0f4ff',
          100: '#d9e2ff',
          200: '#b8caff',
          300: '#8ba6ff',
          400: '#5876ff',
          500: '#334cff',
          600: '#1a27ff',
          700: '#0009ff',
          800: '#0007d1',
          900: '#0006a3',
        },
        math: {
          algebra: '#8b5cf6',
          geometry: '#10b981',
          numbers: '#f59e0b',
          stats: '#ef4444',
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
