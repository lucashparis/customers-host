import reactHooks from 'eslint-plugin-react-hooks'
import tseslint from 'typescript-eslint'

export default [
  {
    ignores: ['.next/**', 'node_modules/**', 'next-env.d.ts'],
  },
  // Presets do eslint-plugin-react-hooks v7: inclui rules-of-hooks,
  // exhaustive-deps e TODAS as diagnosticas do React Compiler
  // (purity, immutability, preserve-manual-memoization, static-components,
  // set-state-in-render, refs, globals, ...). E o que garante que o
  // compiler consegue otimizar cada componente.
  reactHooks.configs.flat['recommended-latest'],
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
  },
]
