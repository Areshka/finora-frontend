import jsxA11y from 'eslint-plugin-jsx-a11y'
import pluginReact from 'eslint-plugin-react'
import pluginReactHooks from 'eslint-plugin-react-hooks'
import globals from 'globals'
import { typescriptConfig } from './typescript.js'

/**
 * React ESLint configuration with TypeScript support.
 *
 * @type {import("eslint").Linter.Config}
 * */
export const reactConfig = [
  ...typescriptConfig,
  {
    files: ['**/*.tsx'],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.serviceworker,
      },
    },
    plugins: {
      react: pluginReact,
      'react-hooks': pluginReactHooks,
      'jsx-a11y': jsxA11y,
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
    rules: {
      ...jsxA11y.configs['recommended'].rules,
      'prefer-arrow-callback': ['error', { allowNamedFunctions: false }],
      'no-restricted-syntax': [
        'error',
        'ForInStatement',
        'ForOfStatement',
        'ForStatement',
        'WhileStatement',
        'DoWhileStatement',
      ],
      // React specific rules
      'react/prop-types': 'off',
      'react/jsx-props-no-spreading': 'off',
      'react/require-default-props': 'off',
      'react/display-name': 'off',
      'react/jsx-no-duplicate-props': ['error', { ignoreCase: false }],
      'react/jsx-no-useless-fragment': 'off',
      'react/boolean-prop-naming': ['error', { rule: '^(is|as|with|has)[A-Z]([A-Za-z0-9]?)+' }],
      'react/destructuring-assignment': ['error', 'always'],
      'react/hook-use-state': 'error',
      'react/jsx-no-leaked-render': ['error', { validStrategies: ['ternary', 'coerce'] }],
      'react/no-object-type-as-default-prop': 'error',
      'react/jsx-filename-extension': ['error', { extensions: ['.tsx'] }],
      'react/react-in-jsx-scope': 'off',
      'react/function-component-definition': ['error', { namedComponents: 'arrow-function' }],
      // React Hooks rules
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
    },
  },
]
