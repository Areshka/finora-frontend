import { typescriptConfig } from './typescript.js'

/**
 * MDX ESLint configuration for documentation files.
 *
 * @type {import("eslint").Linter.Config}
 * */
export const mdxConfig = [
  ...typescriptConfig,
  {
    files: ['**/*.mdx'],
    languageOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
    rules: {
      // MDX specific rules
      'no-console': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
      'react/prop-types': 'off',
      'react/react-in-jsx-scope': 'off',
    },
  },
]
