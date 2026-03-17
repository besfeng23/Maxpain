import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FFFFFF', // Clean white background
        surface: '#F9FAFB',    // Slightly off-white for cards (e.g., gray-50)
        primary: '#9B2B2B',     // Deep Crimson from logo plume
        secondary: '#0A4DAA',   // Rich Blue from logo stripe
        accent: {
          gold: '#D4AF37',      // Muted Gold from logo helmet
        },
        text: {
          main: '#1F2937',      // Dark, readable gray for main text (e.g., gray-800)
          muted: '#6B7280',      // A standard muted gray for secondary text (e.g., gray-500)
        },
        border: 'rgba(31, 41, 55, 0.1)', // Light, subtle border for the new theme
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair-display)', 'serif'],
      },
      backgroundImage: {
        'glow-gradient': 'radial-gradient(ellipse at 50% -20%, rgba(10, 77, 170, 0.08) 0%, rgba(155, 43, 43, 0.04) 50%, rgba(255, 255, 255, 0) 80%)',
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
