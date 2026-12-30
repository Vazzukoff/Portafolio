import type { Config } from 'tailwindcss'

/** Curva de salida suave usada en todas las transiciones. */
const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        crema: '#FFF8F1',
        arena: '#FBEBDD',
        espresso: '#2A1E17',
        cafe: '#6B5446',
        borde: '#EEDCCB',
        terracota: { DEFAULT: '#C2410C', oscuro: '#9A3412', suave: '#FDE6D6' },
        ambar: { DEFAULT: '#F59E0B', claro: '#FBBF77', texto: '#92400E' },
        salvia: { DEFAULT: '#3F7D58', suave: '#E3F0E7' },
      },
      fontFamily: {
        title: ['"Fraunces Variable"', 'Georgia', 'serif'],
        body: ['"Inter Variable"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        calida: '0 30px 70px -30px rgba(124, 45, 18, 0.35)',
        suave: '0 10px 30px -18px rgba(124, 45, 18, 0.35)',
        boton: '0 14px 30px -14px rgba(194, 65, 12, 0.8)',
      },
      transitionTimingFunction: {
        suave: EASE_OUT,
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'none' },
        },
        'word-up': {
          from: { transform: 'translateY(110%)' },
          to: { transform: 'none' },
        },
        'phone-in': {
          from: { opacity: '0', transform: 'translateY(56px) rotate(7deg)' },
          to: { opacity: '1', transform: 'translateY(0) rotate(2deg)' },
        },
        'pop-in': {
          from: { opacity: '0', transform: 'translateY(10px) scale(0.92)' },
          to: { opacity: '1', transform: 'none' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'fade-up': `fade-up 0.8s ${EASE_OUT} both`,
        'word-up': `word-up 0.9s ${EASE_OUT} both`,
        'phone-in': `phone-in 1.2s ${EASE_OUT} both`,
        'pop-in': `pop-in 0.6s ${EASE_OUT} both`,
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
