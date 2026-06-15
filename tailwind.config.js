/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        void: '#07070D',
        panel: '#0D0E16',
        edge: 'rgba(255, 255, 255, 0.08)',
        soft: '#9B9DB1',
        brand: {
          violet: '#8B5CF6',
          fuchsia: '#D946EF',
          cyan: '#22D3EE',
        },
      },
      letterSpacing: {
        snug: '-0.03em',
      },
    },
  },
  plugins: [],
};
