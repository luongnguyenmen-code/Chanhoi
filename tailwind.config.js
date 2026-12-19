/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        val: {
          bg: '#0E151E',
          surface: '#16202C',
          red: '#F05462',
          lime: '#9BE564',
          emerald: '#52D196',
          amber: '#E5B869',
          cream: '#F1EFEA',
        },
      },
      fontFamily: {
        display: ['"Chakra Petch"', '"Space Grotesk"', 'sans-serif'],
        sans: ['"Be Vietnam Pro"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'spin-slow': 'spin 9s linear infinite',
      },
    },
  },
  plugins: [],
};
