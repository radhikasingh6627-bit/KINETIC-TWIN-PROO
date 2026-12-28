
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        kinetic: {
          bg: '#06100D',
          secondary: '#0F211B',
          card: '#0F211B',
          cardHover: '#163329',
          accent: '#10B981',
          accentLight: '#6EE7B7',
          text: '#F0FDF4',
          muted: '#A7C4B5',
          surface: '#F0FDF4',
          surfaceAlt: '#DCFCE7',
          ink: '#06100D',
          inkMuted: '#456456',
          border: 'rgba(110, 231, 183, 0.18)',
          borderLight: 'rgba(6, 16, 13, 0.10)',
        },
      },

      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },

      boxShadow: {
        soft: '0 10px 30px -12px rgba(0, 0, 0, 0.35)',
        glass: '0 8px 32px rgba(0, 0, 0, 0.40)',
        cardLight: '0 12px 32px -14px rgba(6, 16, 13, 0.12)',
        glow: '0 0 0 1px rgba(110, 231, 183, 0.30), 0 14px 36px -12px rgba(16, 185, 129, 0.28)',
      },

      backgroundImage: {
        'hero-radial':
          'radial-gradient(circle at 75% 32%, rgba(16, 185, 129, 0.18), transparent 45%), radial-gradient(circle at 18% 82%, rgba(15, 33, 27, 0.95), transparent 55%)',

        'subtle-grid':
          'linear-gradient(to right, rgba(110, 231, 183, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(110, 231, 183, 0.05) 1px, transparent 1px)',

        'light-grid':
          'linear-gradient(to right, rgba(6, 16, 13, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(6, 16, 13, 0.04) 1px, transparent 1px)',
      },

      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'float-delayed': 'floatSlow 8.5s ease-in-out 1.5s infinite',
        'fade-up': 'fadeUp 0.55s ease-out both',
      },

      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },

        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
