/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ARAWEAR brand palette
        beige: {
          50:  '#FDFAF6',
          100: '#F7F1E8',
          200: '#EFE3D0',
          300: '#E3CEAF',
          400: '#C9A882',
          500: '#B08B5E',
        },
        sage: {
          100: '#E8EDE6',
          200: '#C8D4C4',
          300: '#A3B59C',
          400: '#7A9470',
          500: '#5A7353',
        },
        blush: {
          100: '#FAF0F0',
          200: '#F2D9D9',
          300: '#E8BABA',
          400: '#D99090',
          500: '#C06868',
        },
        brand: {
          black: '#0F0F0F',
          dark:  '#1A1A1A',
          gray:  '#6B6B6B',
          light: '#B0B0B0',
          line:  '#E8E8E8',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans:  ['"DM Sans"', 'Inter', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.65rem', { lineHeight: '1rem' }],
      },
      letterSpacing: {
        widest2: '0.25em',
        widest3: '0.35em',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
