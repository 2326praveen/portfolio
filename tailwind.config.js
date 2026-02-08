/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ── Pixion-inspired dark / dark-green premium palette ── */
        void: {
          DEFAULT: '#030806',
          50:  '#040b08',
          100: '#06110d',
          200: '#091a14',
          300: '#0d231b',
          400: '#112d22',
          500: '#163829',
        },
        mint: {
          DEFAULT: '#00ff88',    // primary vibrant mint-green
          50:  '#00e67a',
          100: '#00cc6d',
          200: '#00b35f',
          300: '#009952',
          400: '#008045',
          500: '#006637',
          glow: '#00ff88',
          muted: '#7dffc4',
        },
        sage: {
          DEFAULT: '#2dd4a8',    // secondary sage-teal
          light: '#5eead4',
          dark: '#0d9488',
        },
        steel: {
          DEFAULT: '#94a3b8',    // neutral text
          light: '#cbd5e1',
          dark: '#64748b',
          muted: '#475569',
        },
        surface: {
          DEFAULT: 'rgba(6, 24, 16, 0.60)',
          light: 'rgba(13, 35, 27, 0.45)',
          solid: '#081f15',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'glow-pulse': 'glow-pulse 4s ease-in-out infinite',
        'float': 'float 7s ease-in-out infinite',
        'float-slow': 'float-slow 10s ease-in-out infinite',
        'sweep': 'sweep 8s linear infinite',
        'breathe': 'breathe 6s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'spin-slow': 'spin 12s linear infinite',
        'border-flow': 'border-flow 4s linear infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.75' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-16px) rotate(1deg)' },
        },
        'sweep': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
        'breathe': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.4' },
          '50%': { transform: 'scale(1.06)', opacity: '0.7' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'border-flow': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      boxShadow: {
        'glow-mint': '0 0 20px rgba(0,255,136,0.25), 0 0 60px rgba(0,255,136,0.08)',
        'glow-mint-lg': '0 0 30px rgba(0,255,136,0.35), 0 0 80px rgba(0,255,136,0.12)',
        'glow-sage': '0 0 20px rgba(45,212,168,0.25), 0 0 60px rgba(45,212,168,0.08)',
        'glow-teal': '0 0 20px rgba(20,184,166,0.25), 0 0 60px rgba(20,184,166,0.08)',
        'glass': '0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.02)',
        'glass-lg': '0 24px 64px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.03)',
        'glass-hover': '0 12px 40px rgba(0,0,0,0.7), 0 0 20px rgba(0,255,136,0.08)',
        'depth': '0 20px 50px -12px rgba(0,0,0,0.8)',
      },
    },
  },
  plugins: [],
}
