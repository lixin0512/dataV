const path = require('path')
const postcssFixApply = require('./postcss-fix-apply')
const tailwindcss = require('tailwindcss')
const autoprefixer = require('autoprefixer')

module.exports = {
  plugins: [
    postcssFixApply(),
    tailwindcss({
      config: path.join(__dirname, 'tailwind.config.js')
    }),
    autoprefixer
  ]
}
