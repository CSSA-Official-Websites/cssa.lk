import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTypescript,
  {
    rules: {
      // The sketch's exact HTML uses plain <img>, <a>, and font links for 1:1 parity.
      '@next/next/no-img-element': 'off',
      '@next/next/no-html-link-for-pages': 'off',
      '@next/next/no-page-custom-font': 'off',
      '@next/next/no-head-element': 'off',
      '@next/next/no-css-tags': 'off',
    },
  },
  globalIgnores(['.next/**', 'node_modules/**', 'public/**', 'next-env.d.ts']),
]);

export default eslintConfig;
