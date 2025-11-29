const js = require('@eslint/js');
const tsPlugin = require('@typescript-eslint/eslint-plugin');
const tsParser = require('@typescript-eslint/parser');
const expoConfig = require('eslint-config-expo/flat');
const jsxA11yPlugin = require('eslint-plugin-jsx-a11y');
const prettierPlugin = require('eslint-plugin-prettier');
const reactNativePlugin = require('eslint-plugin-react-native');
const unusedImportsPlugin = require('eslint-plugin-unused-imports');
const globals = require('globals');

module.exports = [
  // Base ESLint recommended rules
  js.configs.recommended,

  // Expo config (contains React Native optimizations)
  ...expoConfig,

  // Main configuration - extends Expo config with Airbnb-style rules
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
        },
        project: './tsconfig.json',
      },
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.es2021,
      },
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
      'react-native': reactNativePlugin,
      'jsx-a11y': jsxA11yPlugin,
      'unused-imports': unusedImportsPlugin,
      prettier: prettierPlugin,
    },
    settings: {
      react: {
        version: 'detect',
      },
      'import/resolver': {
        typescript: {
          project: './tsconfig.json',
        },
        node: {
          extensions: ['.js', '.jsx', '.ts', '.tsx'],
        },
      },
    },
    rules: {
      // Unused imports plugin - auto-remove unused imports
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'off', // Disable base rule to use unused-imports plugin
      'unused-imports/no-unused-imports': 'error', // Auto-remove unused imports
      'unused-imports/no-unused-vars': [
        'error',
        {
          vars: 'all',
          varsIgnorePattern: '^_',
          args: 'after-used',
          argsIgnorePattern: '^_',
          caughtErrors: 'all',
          caughtErrorsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-use-before-define': [
        'error',
        { functions: false, classes: true, variables: true },
      ],
      '@typescript-eslint/naming-convention': [
        'error',
        {
          selector: 'interface',
          format: ['PascalCase'],
          custom: {
            regex: '^I[A-Z]',
            match: false,
          },
        },
      ],

      // React Rules (Airbnb-based)
      'react/react-in-jsx-scope': 'off', // Not needed in React 17+
      'react/prop-types': 'off', // TypeScript handles this
      'react/jsx-filename-extension': [
        'error',
        { extensions: ['.jsx', '.tsx'] },
      ],
      'react/jsx-props-no-spreading': 'off', // Common in React Native
      'react/require-default-props': 'off', // TypeScript handles this
      'react/function-component-definition': [
        'error',
        {
          namedComponents: 'arrow-function',
          unnamedComponents: 'arrow-function',
        },
      ],
      'react/jsx-no-bind': ['error', { allowArrowFunctions: true }],
      'react/jsx-curly-brace-presence': [
        'error',
        { props: 'never', children: 'never' },
      ],
      'react/self-closing-comp': 'error',
      'react/jsx-boolean-value': ['error', 'never'],

      // React Hooks Rules
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      // React Native Specific Rules
      'react-native/no-unused-styles': 'error',
      'react-native/split-platform-components': 'error',
      'react-native/no-inline-styles': 'off',
      'react-native/no-color-literals': 'warn',
      'react-native/no-raw-text': 'off', // Can be too strict

      // Import Rules (Airbnb-based)
      'import/prefer-default-export': 'off',
      'import/extensions': [
        'error',
        'ignorePackages',
        {
          js: 'never',
          jsx: 'never',
          ts: 'never',
          tsx: 'never',
        },
      ],
      'import/no-extraneous-dependencies': [
        'error',
        {
          devDependencies: [
            '**/*.test.{ts,tsx}',
            '**/*.spec.{ts,tsx}',
            '**/__tests__/**',
            '**/jest.config.js',
            '**/babel.config.js',
            '**/metro.config.js',
            'eslint.config.js',
          ],
        },
      ],
      'import/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            ['parent', 'sibling'],
            'index',
          ],
          pathGroups: [
            {
              pattern: 'react',
              group: 'external',
              position: 'before',
            },
            {
              pattern: 'react-native',
              group: 'external',
              position: 'before',
            },
            {
              pattern: '@/**',
              group: 'internal',
            },
          ],
          pathGroupsExcludedImportTypes: ['react', 'react-native'],
          'newlines-between': 'always',
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
        },
      ],

      // JSX Accessibility Rules
      'jsx-a11y/accessible-emoji': 'off', // Deprecated
      'jsx-a11y/label-has-associated-control': 'off', // React Native doesn't use labels

      // General JavaScript/TypeScript Rules (Airbnb-based)
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-use-before-define': 'off', // Using @typescript-eslint/no-use-before-define instead
      'no-shadow': 'off', // TypeScript handles this better
      '@typescript-eslint/no-shadow': 'error',
      'no-param-reassign': ['error', { props: false }],
      'prefer-const': 'error',
      'prefer-template': 'error',
      'no-nested-ternary': 'warn',
      'consistent-return': 'off', // TypeScript handles this
      'arrow-body-style': ['error', 'as-needed'],
      'prefer-arrow-callback': 'error',

      // Code style preferences (managed by Prettier - disabled to avoid conflicts)
      'max-len': 'off', // Prettier handles this
      'object-curly-spacing': 'off', // Prettier handles this
      'comma-dangle': 'off', // Prettier handles this
      semi: 'off', // Prettier handles this
      quotes: 'off', // Prettier handles this

      // Prettier integration
      'prettier/prettier': 'error',
    },
  },

  // Test files specific configuration
  {
    files: ['**/__tests__/**/*', '**/*.test.*', '**/*.spec.*'],
    languageOptions: {
      globals: {
        it: 'readonly',
        expect: 'readonly',
        describe: 'readonly',
        test: 'readonly',
        beforeEach: 'readonly',
        afterEach: 'readonly',
        beforeAll: 'readonly',
        afterAll: 'readonly',
        jest: 'readonly',
      },
      parserOptions: {
        project: null,
      },
    },
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      'react-native/no-inline-styles': 'off',
    },
  },

  // Configuration files - no TypeScript project parsing
  {
    files: [
      '*.config.js',
      '.prettierrc.js',
      'prettierrc.js',
      'babel.config.js',
      'metro.config.js',
    ],
    languageOptions: {
      parserOptions: {
        project: null,
      },
    },
    rules: {
      'import/no-extraneous-dependencies': 'off',
    },
  },

  // Ignore patterns
  {
    ignores: [
      'dist/*',
      'node_modules/*',
      'build/*',
      '.expo/*',
      'coverage/*',
      'android/*',
      'ios/*',
      '.gluestack/*',
    ],
  },
];
