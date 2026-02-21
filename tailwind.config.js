/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}", "./src/**/*.html", "./src/**/*.ts"],
  theme: {
    extend: {
      fontFamily: {
        roboto: ['Roboto', '-apple-system', 'Helvetica', 'sans-serif'],
      },
      colors: {
        navy: {
          DEFAULT: '#1D4666',
          dark: '#234E76',
          light: '#EDF0F7',
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
