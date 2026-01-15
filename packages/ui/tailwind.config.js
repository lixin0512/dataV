/** @type {import('tailwindcss').Config} */
module.exports = {
  performance: true,
  darkMode: 'class',
  mode: 'jit',
  content: [
    './src/**/*.{vue,ts,tsx}'
  ],
  theme: {
    extend: {}
  },
  variants: {
    extend: {
      textOpacity: ['dark'],
      backgroundColor: ['dark']
    }
  },
  corePlugins: {
    preflight: true
  },
  plugins: []
}

