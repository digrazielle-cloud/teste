/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        offwhite: '#FAF9F6',
        charcoal: '#333333',
        olive: '#4F5B4A',
        marsala: '#7A2E3A'
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif']
      },
      boxShadow: {
        soft: '0 20px 45px rgba(0, 0, 0, 0.12)'
      }
    }
  },
  plugins: []
};
