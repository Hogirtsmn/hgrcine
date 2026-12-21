/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Outfit"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        cinema: {
          bg: '#08080e',
          surface: '#11111b',
          card: '#161624',
          accent: '#f43f5e',
          gold: '#f59e0b',
        },
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(244, 63, 94, 0.45)',
        'glow-emerald': '0 0 35px -8px rgba(16, 185, 129, 0.5)',
      },
    },
  },
  plugins: [],
};
