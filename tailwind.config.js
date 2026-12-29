/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        amiri: ['Amiri', 'serif'],
        admin: ['"Source Sans 3"', '"Segoe UI"', 'system-ui', 'sans-serif']
      },
      colors: {
        // Aksen admin, senada dengan teal di website
        brand: { DEFAULT: '#0f766e', dark: '#115e59', tint: '#e6f4f1' }
      }
    }
  },
  plugins: [],
}
