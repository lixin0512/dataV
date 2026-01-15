import path from 'path'
import { fileURLToPath } from 'url'
import postcssFixApply from './postcss-fix-apply.js'
import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default {
  plugins: [
    postcssFixApply(),
    tailwindcss({
      config: path.join(__dirname, 'tailwind.config.js')
    }),
    autoprefixer
  ]
}

