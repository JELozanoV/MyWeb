/** @type {import('tailwindcss').Config} */

// Los colores salen de variables CSS (styles/globals.css) para que cada token
// cambie solo entre tema claro y oscuro, sin repetir variantes `dark:`.
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`

module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-sans)', 'system-ui', 'sans-serif'],
        ui: ['var(--font-ui)', 'var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        bg: token('bg'),
        surface: {
          DEFAULT: token('surface'),
          2: token('surface-2'),
        },
        line: token('line'),
        fg: token('fg'),
        muted: token('muted'),
        // Colores fijos de la paleta, para bloques que no cambian (franja, logo)
        brand: {
          neon: '#5AF98E',
          forest: '#357209',
          maroon: '#4C190F',
          sage: '#B6BCA0',
          mist: '#97B7BF',
          ink: '#0A0A0A',
        },
        accent: {
          DEFAULT: token('accent'),
          2: token('accent-2'),
          fg: token('accent-fg'),
        },
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'word-rise': {
          from: { transform: 'translateY(110%)' },
          to: { transform: 'translateY(0)' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(var(--fade-distance, 20px))' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
        },
        'pulse-dot': {
          '0%': { transform: 'scale(1)', opacity: '0.7' },
          '100%': { transform: 'scale(2.6)', opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee var(--marquee-duration, 40s) linear infinite',
        'pulse-dot': 'pulse-dot 1.8s ease-out infinite',
        'word-rise': 'word-rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-up': 'fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.5s ease-out both',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
