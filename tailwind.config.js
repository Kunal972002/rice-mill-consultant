/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'paddy-green': '#143628',
        'paddy-green-dark': '#0D241B',
        'mill-charcoal': '#121C18',
        'golden-husk': '#D97706',
        'golden-husk-dark': '#B45309',
        'warm-husk': '#E5A93B',
        'rice-white': '#F7F1E3',
        'stone-neutral': '#EFE6D0',
        'industrial-border': '#D6C7A3',
        'machine-steel': '#4B554E',
        'charcoal': '#1B221E',
        'whatsapp-green': '#128C7E',
        'whatsapp-green-dark': '#0d6b5f',
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans Devanagari', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'Noto Sans Devanagari', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'base': ['16px', '1.6'],
        'lg': ['18px', '1.5'],
        'xl': ['20px', '1.4'],
        '2xl': ['24px', '1.3'],
        '3xl': ['28px', '1.2'],
        '4xl': ['34px', '1.15'],
        '5xl': ['42px', '1.1'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'spin-slow': 'spin 3s linear infinite',
        'bounce-slow': 'bounce 2s infinite',
        'conveyor': 'conveyor 2s linear infinite',
        'elevator': 'elevator 1.5s linear infinite',
        'vibrate': 'vibrate 0.3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        conveyor: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '-40px 0' },
        },
        elevator: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-100%)' },
        },
        vibrate: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-2px)' },
          '75%': { transform: 'translateX(2px)' },
        },
      },
    },
  },
  plugins: [],
}

