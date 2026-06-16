/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: { 900:'#080809', 800:'#0c0c0e', 700:'#111114', 600:'#16161a', 500:'#1e1d22', 400:'#252428' },
        gold: { 400:'#d4a84b', 300:'#e0b85e', 200:'#f0d890', 100:'rgba(212,168,75,0.12)' },
        ink:  { 100:'#f0ede8', 200:'#c8c5be', 300:'#9a9791', 400:'#6a6864', 500:'#3d3c3a' },
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body:    ['Inter', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'Cascadia Code', 'monospace'],
      },
      animation: {
        'float': 'float 7s ease-in-out infinite',
        'spin-slow': 'spinSlow 32s linear infinite',
        'spin-slow-r': 'spinSlowR 48s linear infinite',
      },
    },
  },
  plugins: [],
}
