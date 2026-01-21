import type { Plugin } from 'postcss';

const postcssZerorem = (opts = {}): Plugin => {
  return {
    postcssPlugin: 'postcss-zerorem',
    Declaration(decl) {
      if (decl.value && /\+\s0\)/gi.test(decl.value)) {
        decl.value = decl.value.replace(/\+\s0\)/gi, "+ 0rem)");
      }
    },
  };
};

(postcssZerorem as any).postcss = true;

export default postcssZerorem;
