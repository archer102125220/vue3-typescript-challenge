/**
 * Custom PostCSS plugin to fix zero unit calculations
 * Replaces " + 0)" with " + 0rem)" in calc() functions
 */
module.exports = (opts = {}) => {
  return {
    postcssPlugin: 'postcss-zerorem',
    Declaration(decl) {
      if (decl.value && /\+\s0\)/gi.test(decl.value)) {
        decl.value = decl.value.replace(/\+\s0\)/gi, "+ 0rem)");
      }
    },
  };
};

module.exports.postcss = true;
