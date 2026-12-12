/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#0F1715',
          900: '#131C19',
          850: '#182420',
          800: '#1D2C27',
          700: '#25362F',
          600: '#2F443B',
        },
        emeraldx: {
          DEFAULT: '#34D399',
          soft: '#6EE7B7',
          deep: '#10B981',
        },
        coral: {
          DEFAULT: '#F87171',
          soft: '#FCA5A5',
          deep: '#EF4444',
        },
        offwhite: '#F3F4F6',
      },
      fontFamily: {
        sans: [
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.35s ease-out both',
        'scale-in': 'scale-in 0.25s ease-out both',
      },
    },
  },
  plugins: [],
};
