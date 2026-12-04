/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Softened greens — less saturated, easier on eyes
        forest: {
          DEFAULT: '#2D6A4F',   // was #164B32 — lighter, less intense
          dark:    '#1B4332',   // was #123D2A
          deep:    '#1B4332',
          light:   '#40916C',   // was #1F6B45
        },
        leaf: {
          DEFAULT:  '#52B788',  // was #3D7A45 — much softer
          light:    '#95D5B2',  // was #75A95C
          fresh:    '#74C69D',
        },
        sage: {
          DEFAULT: '#D8F3DC',   // was #DCEAD5 — slightly cooler/lighter
          soft:    '#E9F5EC',
          light:   '#F1FAF3',
        },
        natural: {
          bg:      '#F8FAF8',   // was #F5F7F1 — almost pure white, easy on eyes
          card:    '#FFFFFF',
          beige:   '#F5F3EE',
          section: '#EDF5F0',
        },
        text: {
          primary:   '#2D3A30', // was #1C2B21 — slightly lighter, less harsh
          secondary: '#6B7C6F', // was #5B6B5F
          muted:     '#9BA89E',
        },
        // Keep primary for compatibility
        primary: {
          50:  '#E8F5EE',
          100: '#D1EDE0',
          200: '#A8D8BE',
          300: '#74C69D',
          400: '#52B788',
          500: '#40916C',
          600: '#2D6A4F',
          700: '#1B4332',
          800: '#143327',
          900: '#0D221A',
        },
      },
      fontFamily: {
        sans:    ['Inter', 'Manrope', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-pattern':          "linear-gradient(135deg, rgba(45,106,79,0.80) 0%, rgba(64,145,108,0.70) 100%)",
        'gradient-green':        'linear-gradient(135deg, #2D6A4F 0%, #40916C 50%, #52B788 100%)',
        'gradient-overlay':      'linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.44) 100%)',
        'gradient-overlay-light':'linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.22) 100%)',
      },
      boxShadow: {
        'natural':    '0 4px 6px -1px rgba(45,106,79,0.08), 0 2px 4px -1px rgba(45,106,79,0.05)',
        'natural-lg': '0 10px 15px -3px rgba(45,106,79,0.08), 0 4px 6px -2px rgba(45,106,79,0.04)',
        'glass':      '0 4px 24px rgba(45,106,79,0.10)',
        'glass-sm':   '0 2px 12px rgba(45,106,79,0.07)',
        'glass-lg':   '0 10px 40px rgba(45,106,79,0.14)',
      },
      backdropBlur: {
        xs:   '2px',
        '3xl':'64px',
      }
    },
  },
  plugins: [],
}
