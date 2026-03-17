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
          main: '#1C2A39',      // Authoritative navy blue for main text
          muted: '#6B7280',      // A standard muted gray for secondary text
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
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        scroll: 'scroll 40s linear infinite',
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
