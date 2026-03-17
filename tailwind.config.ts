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
        primary: '#CE1126',     // VIBRANT Philippine Flag Red
        secondary: '#0038A8',   // VIBRANT Philippine Flag Blue
        accent: {
          gold: '#FCD116',      // VIBRANT Philippine Flag Gold
        },
        text: {
          main: '#F9FAFB',      // Off-white for better readability on dark bg
          muted: '#9CA3AF',      // A clear, muted gray
        },
        border: 'rgba(252, 209, 22, 0.25)', // Gold border with slightly more presence
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair-display)', 'serif'],
      },
      backgroundImage: {
        'glow-gradient': 'radial-gradient(ellipse at 50% -20%, rgba(0, 56, 168, 0.5) 0%, rgba(206, 17, 38, 0.3) 50%, rgba(3, 7, 18, 0) 80%)',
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
