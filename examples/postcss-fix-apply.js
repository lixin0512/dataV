/**
 * PostCSS plugin to fix @apply directives that were corrupted by LESS
 * LESS converts space-separated classes to comma-separated, which breaks Tailwind
 */
module.exports = function postcssFixApply() {
  return {
    postcssPlugin: 'postcss-fix-apply',
    Once(root) {
      root.walkAtRules('apply', (rule) => {
        // Fix comma-separated classes back to space-separated
        if (rule.params.includes(',')) {
          rule.params = rule.params.replace(/,/g, ' ')
        }
      })
    }
  }
}

module.exports.postcss = true

