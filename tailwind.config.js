/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Epilogue', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        bg: '#F6F2EC',
        card: '#EDE9E1',
        deep: '#E4DFD5',
        ink: '#1A1714',
        muted: '#8A7F74',
        accent: '#C4874A',
        'accent-light': '#E8C89A',
        charcoal: '#2C2825',
        cream: '#FDFAF6',
      },
    },
  },
  plugins: [],
}
