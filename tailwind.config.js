/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
        mono: ['JetBrains Mono', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem' }],
      },
      boxShadow: {
        soft: '0 2px 10px -2px rgba(15, 23, 42, 0.08), 0 1px 3px -1px rgba(15, 23, 42, 0.04)',
        'soft-lg':
          '0 12px 40px -12px rgba(15, 23, 42, 0.18), 0 4px 12px -4px rgba(15, 23, 42, 0.08)',
        'soft-xl':
          '0 24px 60px -20px rgba(15, 23, 42, 0.25), 0 8px 20px -6px rgba(15, 23, 42, 0.1)',
        ring: '0 0 0 4px rgba(139, 92, 246, 0.15)',
        'ring-lg': '0 0 0 6px rgba(139, 92, 246, 0.18)',
        'inner-soft': 'inset 0 1px 2px rgba(15, 23, 42, 0.06)',
      },
      backgroundImage: {
        'grad-brand':
          'linear-gradient(135deg, #8b5cf6 0%, #d946ef 50%, #ec4899 100%)',
        'grad-subtle':
          'linear-gradient(135deg, rgba(139,92,246,0.08) 0%, rgba(236,72,153,0.06) 100%)',
        checkerboard:
          'linear-gradient(45deg, rgba(148,163,184,0.15) 25%, transparent 25%), linear-gradient(-45deg, rgba(148,163,184,0.15) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(148,163,184,0.15) 75%), linear-gradient(-45deg, transparent 75%, rgba(148,163,184,0.15) 75%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'scale-in': 'scaleIn 0.22s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'slide-up': 'slideUp 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.92)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(12px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
