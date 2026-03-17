import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#001D40', // Deep Navy Blue
        surface: '#002A5C', // Richer Blue for surfaces
        primary: '#CE1126', // Official Flag Red
        secondary: '#0038A8', // Official Flag Blue
        accent: {
          gold: '#FCD116', // Official Flag Gold
        },
        text: {
          main: '#FFFFFF', // Pure White for contrast
          muted: '#C5D2E3', // Light cool grey
        },
        border: 'rgba(252, 209, 22, 0.3)', // Gold border
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair-display)', 'serif'],
      },
      backgroundImage: {
        'glow-gradient': 'radial-gradient(ellipse at 50% -20%, rgba(0, 56, 168, 0.6) 0%, rgba(206, 17, 38, 0.4) 50%, rgba(0, 29, 64, 0) 80%)',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
      animation: {
        scroll: 'scroll 40s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
