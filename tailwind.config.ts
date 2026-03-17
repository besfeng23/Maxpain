import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0F1720',
        surface: '#111827',
        primary: '#CE1126', // Philippines Red
        secondary: '#0038A8', // Philippines Blue
        accent: {
          gold: '#FCD116', // Philippines Yellow
        },
        text: {
          main: '#EDEDED',
          muted: '#888888',
        },
        border: 'rgba(252, 209, 22, 0.2)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair-display)', 'serif'],
      },
      backgroundImage: {
        'glow-gradient': 'radial-gradient(circle at 50% 0%, rgba(0, 56, 168, 0.4) 0%, rgba(15, 23, 32, 0) 70%)',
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
