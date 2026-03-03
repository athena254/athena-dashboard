/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0A0A0F',
        surface: '#111118',
        'surface-elevated': '#1A1A26',
        border: '#2A2A3A',
        violet: {
          DEFAULT: '#7B5CF0',
          glow: 'rgba(123, 92, 240, 0.3)',
          focus: 'rgba(123, 92, 240, 0.6)',
        },
        cyan: {
          DEFAULT: '#06B6D4',
        },
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
        'text-primary': '#F1F1F5',
        'text-secondary': '#8888AA',
        'text-muted': '#44445A',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'display': ['48px', { lineHeight: '1.1', fontWeight: '700' }],
        'h1': ['32px', { lineHeight: '1.2', fontWeight: '600' }],
        'h2': ['24px', { lineHeight: '1.3', fontWeight: '600' }],
        'h3': ['18px', { lineHeight: '1.4', fontWeight: '500' }],
        'body': ['15px', { lineHeight: '1.6', fontWeight: '400' }],
        'mono': ['13px', { lineHeight: '1.5', fontWeight: '400' }],
      },
      boxShadow: {
        'card': '0 4px 24px rgba(0,0,0,0.4), 0 1px 0 rgba(255,255,255,0.05) inset',
        'glow-violet': '0 0 20px rgba(123, 92, 240, 0.3)',
        'glow-focus': '0 0 0 2px rgba(123, 92, 240, 0.6)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-out',
        'slide-up': 'slideUp 200ms ease-out',
        'scale-in': 'scaleIn 220ms ease-out',
        'slide-right': 'slideRight 300ms spring(300, 25)',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideRight: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(123, 92, 240, 0.3)' },
          '50%': { boxShadow: '0 0 30px rgba(123, 92, 240, 0.5)' },
        },
      },
    },
  },
  plugins: [],
}
