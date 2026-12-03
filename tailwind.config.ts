import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#F5F3EE',
          secondary: '#FFFFFF',
          elevated: '#EAE6DF',
          obsidian: '#111111',
        },
        accent: {
          DEFAULT: '#FF5500',
          hover: '#FF6B1A',
        },
        text: {
          primary: '#111111',
          secondary: '#5C5C5C',
        },
      },
      fontFamily: {
        display: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      boxShadow: {
        glow: '0 14px 36px -8px rgba(255, 85, 0, 0.42)',
        'glow-lg': '0 20px 60px -12px rgba(255, 85, 0, 0.5)',
        soft: '0 12px 32px -12px rgba(17, 17, 17, 0.1)',
      },
    },
  },
  plugins: [],
};

export default config;
