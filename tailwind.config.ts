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
        // Vibrant Minty Rainbow Glow palette (Little Things section)
        mint: '#5EEAD4',
        jade: '#34D399',
        'teal-deep': '#0D9488',
        midnight: '#0F172A',
        golden: '#D97706',
        'golden-dark': '#B45309',
        cobalt: '#1E3A8A',
        sunburst: '#FBBF24',
        coral: '#FB7185',
        'violet-electric': '#A855F7',
        'cyan-bright': '#06B6D4',
        // Sunset-to-Cyan Final Surprise palette
        'sky-cyan': '#00D2FF',
        'sunset-orange': '#FF7A00',
        'electric-pink': '#FF2E93',
        'sunburst-yellow': '#FFD600',
        'deep-violet': '#4C1D95',
        'slate-navy': '#334155',
        'amber-gold': '#F59E0B',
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
