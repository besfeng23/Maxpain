import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#030712', // A very deep, near-black navy for high contrast
        surface: '#111827',    // Dark blue-gray for cards, allowing colors to pop
        primary: '#9B2B2B',     // Deep Crimson from logo plume
        secondary: '#0A4DAA',   // Rich Blue from logo stripe
        accent: {
          gold: '#D4AF37',      // Muted Gold from logo helmet
        },
        text: {
          main: '#F9FAFB',      // Off-white for better readability on dark bg
          muted: '#9CA3AF',      // A clear, muted gray
        },
        border: 'rgba(212, 175, 55, 0.25)', // Gold border with slightly more presence
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair-display)', 'serif'],
      },
      backgroundImage: {
        'glow-gradient': 'radial-gradient(ellipse at 50% -20%, rgba(10, 77, 170, 0.5) 0%, rgba(155, 43, 43, 0.3) 50%, rgba(3, 7, 18, 0) 80%)',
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
