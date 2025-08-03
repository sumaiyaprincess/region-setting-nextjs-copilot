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
        gray: {
          100: '#F5F5F5',
          200: '#E6E9EC',
          300: '#CDD3D8',
          400: '#B4BDC5',
          500: '#687A8B',
          600: '#364E65',
          700: '#243342',
        },
        success: '#2FC584',
      },
    },
  },
  plugins: [],
}
