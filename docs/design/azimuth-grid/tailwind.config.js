/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        azimuth: {
          night: '#06080C', // base and fades
          amber: '#FFB020', // grid lines, horizon, scan band
          text: '#F5F1E8', // headline
        },
      },
    },
  },
  plugins: [],
}
