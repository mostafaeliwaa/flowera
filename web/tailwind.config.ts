import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563EB',
          dark: '#1D4ED8',
        },
        secondary: {
          DEFAULT: '#3B82F6',
        },
        text: {
          primary: '#111827',
          secondary: '#6B7280',
        },
        border: '#E5E7EB',
        card: '#F9FAFB',
        landing: {
          bg: '#0C0C0E',
          surface: '#141417',
          'surface-2': '#1A1A1F',
          border: 'rgba(255,255,255,0.06)',
          'border-2': 'rgba(255,255,255,0.1)',
          text: '#EEEEF0',
          'text-2': '#9898A8',
          'text-3': '#55555F',
          gold: '#4A90E2',
          'gold-dim': 'rgba(74,144,226,0.12)',
          mint: '#6EC9A9',
          'mint-dim': 'rgba(110,201,169,0.12)',
        },
      },
      fontFamily: {
        heading: ['var(--font-poppins)', 'var(--font-arabic)', 'sans-serif'],
        body: ['var(--font-inter)', 'var(--font-arabic)', 'sans-serif'],
        display: ['var(--font-cormorant)', 'var(--font-arabic)', 'serif'],
        en: ['var(--font-dm-sans)', 'var(--font-arabic)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(90deg, #2563EB, #3B82F6)',
        'gradient-landing': 'linear-gradient(135deg, #4A90E2 0%, #6EC9A9 100%)',
      },
      keyframes: {
        'pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.4', transform: 'scale(0.6)' },
        },
      },
      animation: {
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
export default config

