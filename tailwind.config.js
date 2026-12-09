/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1d2b24',
        leaf: { 50: '#eef6f1', 100: '#d8ebdf', 500: '#3f8a63', 600: '#2f6f4e', 700: '#265a3f' },
        saffron: { 100: '#fdf0c9', 400: '#f2b632', 500: '#e5a21a' },
        paper: '#f5f8f4',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Source Sans 3"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
