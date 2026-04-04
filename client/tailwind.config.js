/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: {
          950: '#0a0c10',
          900: '#11141c',
          850: '#161a24',
          800: '#1c212e',
          700: '#252b3a',
          600: '#343c4f',
          500: '#4a5568',
          400: '#7a8699',
          300: '#a8b0bf',
          200: '#d6dae3',
          100: '#eef0f4',
        },
        accent: {
          DEFAULT: '#34d399',
          muted: '#6ee7b7',
          deep: '#059669',
          glow: 'rgba(52, 211, 153, 0.35)',
        },
        coral: {
          DEFAULT: '#fb7185',
          soft: '#fda4af',
        },
        paper: '#f4f1ea',
        primary: {
          300: '#6ee7b7',
          400: '#34d399',
          500: '#34d399',
          600: '#10b981',
          700: '#059669',
        },
      },
      spacing: {
        'safe-b': 'env(safe-area-inset-bottom, 0px)',
        'safe-t': 'env(safe-area-inset-top, 0px)',
        'nav': '4.25rem',
      },
      minHeight: {
        touch: '2.75rem',
      },
      minWidth: {
        touch: '2.75rem',
      },
      boxShadow: {
        card: '0 1px 0 rgba(255,255,255,0.06) inset, 0 18px 48px -24px rgba(0,0,0,0.65)',
        lift: '0 12px 40px -12px rgba(52, 211, 153, 0.2)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.35s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
