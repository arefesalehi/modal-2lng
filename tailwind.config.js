/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        oceanblue: {
          100: '#38AECC',
          200: '#0090C1',
          300: '#046E8F',
          400: '#183446',
          500: '#022F40',
        },
        oceanBreeze: {
          100: '#72EFDD',
          200: '#64DFDF',
          300: '#4EA8DE',
          400: '#5390D9',
          500: '#5E60CE',
        },
      }
    },
  },
  plugins: [],
}