/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        kutir: {
          green: '#003d29',
          greenDark: '#00291b',
          greenLight: '#00583e',
          mint: '#d2f7ec',
          mintDark: '#9de7d2',
          charcoal: '#231f1e',
          smoke: '#f5f6f6',
          linen: '#f2e4d9',
          rose: '#f9dcdc',
          crimson: '#dc2626',
          amber: '#d97706',
          sky: '#0284c7'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 61, 41, 0.08)',
        'elevated': '0 10px 30px -5px rgba(0, 61, 41, 0.12)',
      }
    },
  },
  plugins: [],
}
