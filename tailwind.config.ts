import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#000000', // Pure Apple-style black
        surface: '#0A0A0A',    // Elevated card backgrounds
        borderline: 'rgba(255, 255, 255, 0.08)', // Subtle glass borders
        brand: {
          primary: '#1A365D', // Your specific deep blue
          accent: '#E53E3E',  // Your specific crimson/red
          gold: '#D4AF37',    // Premium badge gold
        },
        text: {
          main: '#EDEDED',
          muted: '#888888',
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'], // Sleek, modern tech font
      },
      backgroundImage: {
        'glow-gradient': 'radial-gradient(circle at 50% 0%, rgba(26, 54, 93, 0.4) 0%, rgba(0,0,0,0) 70%)',
      }
    },
  },
  plugins: [],
};

export default config;
