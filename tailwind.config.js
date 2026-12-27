/** @type {import('tailwindcss').Config} */
const { fontFamily } = require('tailwindcss/defaultTheme')
const colors = require('tailwindcss/colors')

module.exports = {
  darkMode: ['class'],
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,tsx}',
    './components/**/*.{js,ts,tsx}',
    './layouts/**/*.{js,ts,tsx}',
    './data/**/*.mdx',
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
      lineHeight: {
        11: '2.75rem',
        12: '3rem',
        13: '3.25rem',
        14: '3.5rem',
      },
      fontFamily: {
        sans: [
          'var(--font-roboto)',
          'var(--font-noto-sans-tc)',
          'PingFang TC',
          ...fontFamily.sans,
        ],
        mono: ['var(--font-roboto-mono)', ...fontFamily.mono],
      },
      colors: {
        primary: colors.pink,
        gray: colors.gray,
      },
      zIndex: {
        60: '60',
        70: '70',
        80: '80',
      },
      typography: {
        DEFAULT: {
          css: {
            fontSize: '1.1875rem',
            lineHeight: '1.9',
            maxWidth: '40em',
            a: {
              textUnderlineOffset: '0.25em',
              textDecorationThickness: '1px',
              '&:hover': { textDecorationThickness: '3px' },
            },
            'h1,h2,h3': {
              fontWeight: '800',
              letterSpacing: '-0.03em',
              lineHeight: '1.35',
            },
            blockquote: { fontStyle: 'normal', fontWeight: '400' },
            code: { fontWeight: '400' },
            'code::before': { content: 'none' },
            'code::after': { content: 'none' },
          },
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate'), require('@tailwindcss/typography')],
}
