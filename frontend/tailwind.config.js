export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        medical: {
          navy: '#0A2540',
          teal: '#00B4D8',
          white: '#F8FAFC',
          lightTeal: '#E0FBFC'
        }
      },
      fontFamily: {
        sans: ['Montserrat', 'Lato', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
