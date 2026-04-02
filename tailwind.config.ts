import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        flow: {
          base: '#080B10',
          surface: '#0F1319',
          elevated: '#161C26',
          accent: '#4F8EF7',
          violet: '#A78BFA',
          text: '#E8EDF5',
          muted: '#6B7A99',
          viva: '#22C55E',
          karatchash: '#F59E0B',
          nubo: '#3B82F6',
          korflow: '#8B5CF6',
          personal: '#64748B',
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        glow: '0 8px 32px rgba(79, 142, 247, 0.08)',
        'glow-lg': '0 12px 48px rgba(79, 142, 247, 0.12)',
        'glow-viva': '0 8px 32px rgba(34, 197, 94, 0.15)',
        'glow-karatchash': '0 8px 32px rgba(245, 158, 11, 0.15)',
        'glow-nubo': '0 8px 32px rgba(59, 130, 246, 0.15)',
        'glow-korflow': '0 8px 32px rgba(139, 92, 246, 0.15)',
        'glow-personal': '0 8px 32px rgba(100, 116, 139, 0.15)',
      },
      backdropBlur: {
        glass: '20px',
      },
      animation: {
        'gradient-shift': 'gradient-shift 8s ease infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
