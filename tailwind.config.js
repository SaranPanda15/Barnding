/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#040b9e', // blue
        },
        secondary: {
          DEFAULT: '#ff1f4c', // red
        },
        white: '#FFFFFF',
      },
      fontFamily: {
        'primary': ['Parkinsans', 'sans-serif'],
        'secondary': ['Restofa', 'serif'],
      },
    },
  },
  plugins: [],
};