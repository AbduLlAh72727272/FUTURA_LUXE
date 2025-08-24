import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0a0b0d',
        platinum: '#E5E4E2',
        rose: '#b76e79',
        neon: '#4cd4ff',
      },
      backgroundImage: {
        'holo': 'radial-gradient(100% 100% at 0% 0%, rgba(76,212,255,0.15) 0%, rgba(183,110,121,0.12) 50%, rgba(229,228,226,0.10) 100%)',
        'metal': 'linear-gradient(120deg, rgba(229,228,226,0.2), rgba(10,11,13,0.2))',
      },
      boxShadow: { glow: '0 0 30px rgba(76,212,255,0.35)' },
      borderRadius: { '2xl': '1.25rem' }
    },
  },
  plugins: [],
}
export default config
