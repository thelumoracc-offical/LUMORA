/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        lumora: {
          primary: '#F7F3EC',
          secondary: '#EEE6D8',
          surface: '#EDE7DC',
          wood: '#8B5E3C',
          'dark-wood': '#5D3A23',
          'light-wood': '#B98A63',
          gold: '#D4B483',
          'gold-light': '#E8C992',
          text: '#2E2A26',
          white: '#FFFFFF',
          dark: '#14100D',
          'dark-surface': '#1C1612',
          'dark-card': '#221A15',
          cream: '#F5F0E8',
          muted: '#A89888',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
      boxShadow: {
        soft: '0 8px 32px rgba(93, 58, 35, 0.08)',
        glow: '0 0 40px rgba(212, 180, 131, 0.25)',
        'glow-warm': '0 0 60px rgba(212, 160, 80, 0.35)',
        lift: '0 20px 60px rgba(93, 58, 35, 0.15)',
        glass: '0 8px 32px rgba(46, 42, 38, 0.06)',
        hero: '0 4px 30px rgba(0, 0, 0, 0.5)',
      },
      backgroundImage: {
        'warm-gradient': 'linear-gradient(135deg, #F7F3EC 0%, #EEE6D8 50%, #F7F3EC 100%)',
        'wood-gradient': 'linear-gradient(135deg, #8B5E3C 0%, #5D3A23 100%)',
        'gold-gradient': 'linear-gradient(135deg, #D4B483 0%, #B98A63 100%)',
        'hero-dark': 'linear-gradient(180deg, rgba(20,16,13,0.3) 0%, rgba(20,16,13,0.85) 100%)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
