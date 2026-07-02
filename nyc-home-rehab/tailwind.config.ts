import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/**/*.{ts,tsx}',
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    container: { center: true, padding: '2rem', screens: { '2xl': '1400px' } },
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0A1F44',
          50: '#E8EDF5',
          100: '#C5D0E6',
          200: '#8BA1CC',
          300: '#5172B3',
          400: '#2B4B90',
          500: '#0A1F44',
          600: '#081936',
          700: '#061328',
          800: '#040D1B',
          900: '#02070D',
        },
        secondary: {
          DEFAULT: '#1B3A6B',
          500: '#1B3A6B',
          600: '#162F56',
          700: '#102441',
        },
        accent: {
          DEFAULT: '#2563EB',
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#2563EB',
          600: '#1D4ED8',
          700: '#1E40AF',
        },
        light: '#EFF6FF',
        background: '#F8FAFC',
        foreground: '#0F172A',
        'text-gray': '#64748B',
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        card: { DEFAULT: '#FFFFFF', foreground: '#0F172A' },
        muted: { DEFAULT: '#F8FAFC', foreground: '#64748B' },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        lg: '0.75rem',
        md: '0.5rem',
        sm: '0.375rem',
      },
      keyframes: {
        'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
        'accordion-up': { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
        'fade-in': { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        'check-draw': { from: { 'stroke-dashoffset': '100' }, to: { 'stroke-dashoffset': '0' } },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.5s ease-out',
        'check-draw': 'check-draw 0.6s ease-out forwards',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
export default config
