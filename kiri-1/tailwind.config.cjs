module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx,html}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1a1a1a',
          bg: '#fafafa',
        },
      },
      borderRadius: {
        card: '12px',
        lgcard: '16px',
      },
    },
  },
  plugins: [],
}
