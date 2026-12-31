/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        kashti: {
          ivory: '#FFF8E9',
          cream: '#FFF8E9',
          green: '#38834A',
          forest: '#174D32',
          botanical: '#174D32',
          yellow: '#F6C644',
          lime: '#B8D77A',
          white: '#FFFFFF',
          brown: '#79502F',
          text: '#1B281F',
          gold: '#F6C644',
        },
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        hindi: ['"Noto Sans Devanagari"', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 24px 60px -20px rgba(23, 77, 50, 0.14)',
        soft: '0 12px 32px -12px rgba(23, 77, 50, 0.10)',
      },
    },
  },
  plugins: [],
};
