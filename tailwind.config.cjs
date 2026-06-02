module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Anton', 'Impact', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        dinerRed: '#ff232b',
        neonBlue: '#00a7ff',
        midnight: '#050407',
        cream: '#fff7ea',
      },
      boxShadow: {
        neonRed: '0 0 32px rgba(255, 35, 43, .42)',
        neonBlue: '0 0 34px rgba(0, 167, 255, .42)',
      },
      backgroundImage: {
        'diner-grid': 'linear-gradient(rgba(255,255,255,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.055) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
