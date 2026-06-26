/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        brand: {
          50:  '#f0f4ff',
          100: '#e0eaff',
          200: '#c7d9ff',
          300: '#a3bcff',
          400: '#7b96ff',
          500: '#5b6ef5',
          600: '#4550ea',
          700: '#3940d0',
          800: '#3035a8',
          900: '#2d3285',
          950: '#1c1f54',
        },
      },
      boxShadow: {
        'card':      '0 2px 8px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04)',
        'card-hover':'0 20px 40px rgba(91,110,245,0.18), 0 0 0 1px rgba(91,110,245,0.25)',
        'brand':     '0 8px 24px rgba(91,110,245,0.35)',
        'glass':     '0 8px 32px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.6)',
        'glass-dark':'0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)',
      },
      keyframes: {
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%':   { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'heart-pop': {
          '0%':   { transform: 'scale(1)' },
          '40%':  { transform: 'scale(1.5)' },
          '70%':  { transform: 'scale(0.85)' },
          '100%': { transform: 'scale(1)' },
        },
        'float-heart': {
          '0%':   { opacity: '1', transform: 'translateY(0) scale(1)' },
          '100%': { opacity: '0', transform: 'translateY(-48px) scale(0.5)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-ring': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(91,110,245,0.7)' },
          '50%':       { boxShadow: '0 0 0 20px rgba(91,110,245,0)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        'slide-right': {
          from: { transform: 'translateX(100%)' },
          to:   { transform: 'translateX(0)' },
        },
        'slide-left': {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(100%)' },
        },
        'logo-draw': {
          from: { strokeDashoffset: '300' },
          to:   { strokeDashoffset: '0' },
        },
        'count-up': {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up':     'fade-up 0.4s cubic-bezier(0.16,1,0.3,1) both',
        'fade-in':     'fade-in 0.3s ease both',
        'scale-in':    'scale-in 0.35s cubic-bezier(0.16,1,0.3,1) both',
        'heart-pop':   'heart-pop 0.45s cubic-bezier(0.16,1,0.3,1)',
        'float-heart': 'float-heart 0.7s ease forwards',
        'shimmer':     'shimmer 2s linear infinite',
        'pulse-ring':  'pulse-ring 2s ease-in-out infinite',
        'spin-slow':   'spin-slow 3s linear infinite',
        'slide-right': 'slide-right 0.32s cubic-bezier(0.16,1,0.3,1)',
        'slide-left':  'slide-left 0.25s ease-in forwards',
        'logo-draw':   'logo-draw 1.2s ease forwards',
        'count-up':    'count-up 0.2s ease both',
      },
    },
  },
  plugins: [],
};
