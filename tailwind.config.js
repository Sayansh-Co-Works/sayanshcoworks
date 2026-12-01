/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './assets/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#FF5B2E',
          50: '#FFF3EE',
          100: '#FFE3D8',
          500: '#FF5B2E',
          600: '#EB4719',
          700: '#C7380F',
        },
        ink: {
          DEFAULT: '#160B33',
          700: '#2A1A5E',
          800: '#1F1147',
          900: '#0E0624',
        },
        body: '#5E5B73',
        mist: '#F5F4FA',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 24px 60px -24px rgba(22, 11, 51, 0.28)',
        soft: '0 10px 30px -12px rgba(22, 11, 51, 0.15)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        marquee: { to: { transform: 'translateX(-50%)' } },
        pulseRing: {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(1.8)', opacity: '0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 18s linear infinite',
        marquee: 'marquee 32s linear infinite',
        'pulse-ring': 'pulseRing 1.8s ease-out infinite',
      },
    },
  },
  plugins: [],
};
