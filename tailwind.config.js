/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui'],
        mono: ['DM Mono', 'ui-monospace', 'SFMono-Regular'],
      },
      colors: {
        ink: '#172337',
        muted: '#65748b',
        line: '#e5eaf0',
        paper: '#f6f8fb',
        teal: {
          50: '#eaf8f5',
          100: '#d5f1e9',
          500: '#159b83',
          600: '#0b806d',
          700: '#086957',
        },
      },
      boxShadow: {
        soft: '0 12px 36px rgba(26, 44, 68, 0.07)',
      },
    },
  },
  plugins: [],
}
