import globals from 'globals'

/**
 * Scripts ESLint configuration for build and utility scripts.
 *
 * @type {import("eslint").Linter.Config}
 * */
export const scriptsConfig = [
  {
    files: ['**/scripts/**/*.js', '**/scripts/**/*.ts'],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      globals: {
        ...globals.node,
      },
    },
    rules: {
      // Script specific rules
      'no-console': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/prefer-nullish-coalescing': 'off',
    },
  },
]
