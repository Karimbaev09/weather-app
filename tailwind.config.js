/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        deep: '#0B1120',
        panel: '#121B2E',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  daisyui: {
    themes: [
      {
        instrument: {
          primary: '#F0A93F',
          secondary: '#57C7CE',
          accent: '#8B7FD1',
          neutral: '#182437',
          'base-100': '#0B1120',
          'base-200': '#121B2E',
          'base-300': '#1B2740',
          info: '#57C7CE',
          success: '#7FD19A',
          warning: '#F0A93F',
          error: '#E0665B',
        },
      },
    ],
  },
  plugins: [require('daisyui')],
}
