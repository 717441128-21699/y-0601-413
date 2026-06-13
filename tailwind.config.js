/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        brand: {
          gold: '#f0b90b',
          'gold-light': '#f8d12f',
          'gold-dark': '#c99a09',
          blue: '#2196f3',
          'blue-light': '#64b5f6',
          'blue-dark': '#1976d2',
          dark: '#0a0e27',
          'dark-light': '#111638',
          'dark-card': '#0f1535',
          'dark-border': '#1a2049',
          gray: '#8a8f9e',
          'gray-light': '#b0b4c0',
          'gray-dark': '#5a5f6e',
          up: '#00c853',
          'up-light': '#69f0ae',
          down: '#ff1744',
          'down-light': '#ff5252',
        },
      },
      fontFamily: {
        serif: ['DM Serif Display', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Noto Sans SC', 'sans-serif'],
      },
      animation: {
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'slide-in-top': 'slideInTop 0.3s ease-out',
        'fade-up': 'fadeUp 0.3s ease-out',
        'count-up': 'countUp 0.6s ease-out',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(240, 185, 11, 0.4)' },
          '50%': { boxShadow: '0 0 0 8px rgba(240, 185, 11, 0)' },
        },
        slideInTop: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeUp: {
          '0%': { transform: 'translateY(8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        countUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(240, 185, 11, 0.2), 0 0 10px rgba(240, 185, 11, 0.1)' },
          '100%': { boxShadow: '0 0 10px rgba(240, 185, 11, 0.4), 0 0 20px rgba(240, 185, 11, 0.2)' },
        },
      },
    },
  },
  plugins: [],
};
