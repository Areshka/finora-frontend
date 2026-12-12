import globals from 'globals'

/**
 * Configs ESLint configuration for configuration files.
 *
 * @type {import("eslint").Linter.Config}
 * */
export const configsConfig = [
  {
    files: ['**/config/**/*.js', '**/config/**/*.ts', '**/config/**/*.mjs', '**/config/**/*.mts'],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      globals: {
        ...globals.node,
      },
    },
    rules: {
      // Config specific rules
      'no-console': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
]
