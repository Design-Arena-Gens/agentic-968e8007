/**** @type {import('tailwindcss').Config} ****/
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef6ff',
          100: '#d9eaff',
          200: '#bcd8ff',
          300: '#91bfff',
          400: '#5e9aff',
          500: '#3477ff',
          600: '#1f5cf0',
          700: '#1a49c4',
          800: '#193e9a',
          900: '#17367c',
        },
        gray: {
          25: '#fcfcfd',
          50: '#f9fafb',
          100: '#f2f4f7',
          200: '#e4e7ec',
          300: '#d0d5dd',
          400: '#98a2b3',
          500: '#667085',
          600: '#475467',
          700: '#344054',
          800: '#1d2939',
          900: '#101828'
        }
      },
      borderRadius: {
        md: '10px'
      },
      boxShadow: {
        card: '0 4px 16px rgba(16, 24, 40, 0.08)'
      },
      transitionDuration: {
        200: '200ms',
        300: '300ms'
      }
    },
  },
  plugins: [],
}
