import { defineConfig } from 'eslint/config'

import { config as baseConfig } from './eslint/base.js'
import { nextJsConfig } from './eslint/next.js'
import { scriptsConfig } from './eslint/scripts.js'
import { vitestConfig } from './eslint/vitest.js'

export default defineConfig([
  ...baseConfig,
  ...scriptsConfig,
  ...nextJsConfig,
  ...vitestConfig,
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    languageOptions: {
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
        },
        project: './tsconfig.json',
      },
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      '@typescript-eslint/ban-tslint-comment': 'off',
      '@typescript-eslint/dot-notation': 'off',
      '@typescript-eslint/no-var-requires': 'off',
    },
  },
  {
    files: ['.storybook/**/*.ts', '.storybook/**/*.tsx'],
    rules: {
      '@typescript-eslint/naming-convention': 'off',
      '@typescript-eslint/prefer-nullish-coalescing': 'off',
    },
  },
  {
    files: [
      'src/shared/**/*.{ts,tsx}',
      'src/features/**/*.{ts,tsx}',
      'src/entities/**/*.{ts,tsx}',
    ],
    rules: {
      'no-restricted-globals': [
        'error',
        {
          name: 'process',
          message: 'Use @/shared/env instead of process.env',
        },
      ],
    },
  },
  {
    // Formatting and style rules were never enforced on this code; turn them on separately
    files: ['src/shared/**/*.{ts,tsx}', 'src/features/**/*.{ts,tsx}', 'src/entities/**/*.{ts,tsx}'],
    rules: {
      'prettier/prettier': 'off',
      'max-len': 'off',
      'no-console': 'off',
      'no-control-regex': 'off',
      'no-duplicate-imports': 'off',
      'prefer-destructuring': 'off',
      'no-undef': 'off',
      'no-redeclare': 'off',
      'no-useless-escape': 'off',
    },
  },
  {
    files: ['src/shared/components/**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-unsafe-argument': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/no-unsafe-return': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/no-use-before-define': 'off',
      '@typescript-eslint/naming-convention': 'off',
      '@typescript-eslint/prefer-nullish-coalescing': 'off',
      '@typescript-eslint/restrict-template-expressions': 'off',
      '@typescript-eslint/consistent-indexed-object-style': 'off',
      '@typescript-eslint/no-empty-function': 'off',
      '@typescript-eslint/non-nullable-type-assertion-style': 'off',

      'consistent-return': 'off',
      'default-case': 'off',
      'import/no-default-export': 'off',
      'jsx-a11y/anchor-has-content': 'off',
      'jsx-a11y/heading-has-content': 'off',
      'jsx-a11y/label-has-associated-control': 'off',
      'no-restricted-imports': 'off',
      'no-shadow': 'off',
      'react/button-has-type': 'off',
      'react/jsx-no-constructed-context-values': 'off',
      'react/no-array-index-key': 'off',
      'react/no-unstable-nested-components': 'off',
      'react/no-unescaped-entities': 'off',
      'react/no-unknown-property': 'off',
      'react/boolean-prop-naming': 'off',
      'react-hooks/rules-of-hooks': 'off',
      'typescript-eslint/no-unsafe-member-access': 'off',
    },
  },
  {
    ignores: [
      '.next/**',
      'node_modules/**',
      'dist/**',
      'build/**',
      'coverage/**',
      'storybook-static/**',
      'public/**',
      'e2e/**',
      'eslint/**',
      'scripts/**',
      'next-env.d.ts',
      'next.config.mjs',
      'postcss.config.mjs',
      'eslint.config.js',
      'src/shared/services/api/api-types.ts',
    ],
  },
])
