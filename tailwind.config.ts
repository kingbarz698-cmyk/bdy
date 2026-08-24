/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: '#102A43',
        blue: '#2F5D8C',
        'blue-soft': '#DCEAF5',
        cream: '#F7F3EC',
        paper: '#FCFAF6',
        ink: '#17212B',
        muted: '#69737D',
        gold: '#B99A62',
        rule: 'rgba(16, 42, 67, 0.14)',
      },
      boxShadow: {
        soft: '0 12px 30px rgba(16, 42, 67, 0.08)',
      },
      spacing: {
        'gutter': '1.25rem',
        'gutter-md': '2rem',
        'gutter-lg': 'clamp(3rem, 5vw, 5rem)',
        'section-y': 'clamp(6rem, 12vw, 12.5rem)',
      },
      maxWidth: {
        'page': '90rem',
        'text': '65ch',
      }
    },
  },
  plugins: [],
}
