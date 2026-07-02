import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        // ── Brand Navy (logo house fill + "NYC HOME REHAB" text) ──────────────
        primary: {
          DEFAULT: '#1B3A5F',
          foreground: '#FFFFFF',
          50:  '#EDF2F8',
          100: '#CCDAEC',
          200: '#99B5D9',
          300: '#668FC6',
          400: '#3969B0',
          500: '#2C5282',
          600: '#1B3A5F',
          700: '#0F2944',
          800: '#091B2E',
          900: '#040D17',
        },
        // ── Brand Gold (logo outline, figure, "PHYSICAL THERAPY" text) ────────
        accent: {
          DEFAULT: '#E5B53F',
          foreground: '#0F2944',
          50:  '#FEF9EB',
          100: '#FDF0C8',
          200: '#FAE092',
          300: '#F2C94C',
          400: '#ECC040',
          500: '#E5B53F',
          600: '#C99A2E',
          700: '#A67A20',
          800: '#7A5B15',
          900: '#4F3B0D',
        },
        // ── Warm Cream (logo background tone) ─────────────────────────────────
        cream: {
          DEFAULT: '#F5EFE3',
          light:   '#FAF5EC',
          dark:    '#EDE5D3',
        },
        background: '#FFFFFF',
        foreground: '#1B3A5F',
        border:  'hsl(var(--border))',
        input:   'hsl(var(--input))',
        ring:    'hsl(var(--ring))',
        card: {
          DEFAULT:    'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        muted: {
          DEFAULT:    'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        destructive: {
          DEFAULT:    'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to:   { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to:   { height: '0' },
        },
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          from: { opacity: '0', transform: 'translateX(30px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        'counter-up': {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'bounce-subtle': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%':   { transform: 'translateX(-100%) skewX(-12deg)' },
          '100%': { transform: 'translateX(200%) skewX(-12deg)' },
        },
      },
      animation: {
        'accordion-down':  'accordion-down 0.2s ease-out',
        'accordion-up':    'accordion-up 0.2s ease-out',
        'fade-in':         'fade-in 0.6s ease-out',
        'slide-in-right':  'slide-in-right 0.6s ease-out',
        'bounce-subtle':   'bounce-subtle 2s ease-in-out infinite',
        shimmer:           'shimmer 3s infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
export default config
