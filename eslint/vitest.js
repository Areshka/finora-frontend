import globals from 'globals'

/**
 * Vitest ESLint configuration for test files.
 *
 * @type {import("eslint").Linter.Config}
 * */
export const vitestConfig = [
  {
    files: ['**/*.test.ts', '**/*.test.tsx', '**/*.spec.ts', '**/*.spec.tsx'],
    languageOptions: {
      globals: {
        ...globals.vitest,
      },
    },
    rules: {
      // Test specific rules
      'no-console': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/no-empty-function': 'off',
    },
  },
]
