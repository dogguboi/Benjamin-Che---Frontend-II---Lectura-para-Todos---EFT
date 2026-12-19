import js from '@eslint/js';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

export default [
  { ignores: ['dist/**', 'coverage/**', 'coverage-e2e/**', '.nyc_output/**', 'public/mockServiceWorker.js'] },
  js.configs.recommended,
  {
    files: ['src/**/*.{js,jsx}'],
    plugins: { react, 'react-hooks': reactHooks },
    languageOptions: {
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { ...globals.browser, ...globals.jest },
    },
    settings: { react: { version: 'detect' } },
    rules: {
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      ...reactHooks.configs.recommended.rules,
      'react/prop-types': 'off', // el proyecto no usa PropTypes
      eqeqeq: 'error', // usar === en vez de ==
      'prefer-const': 'error', // usar const si la variable no cambia
    },
  },
  {
    files: ['cypress/**/*.js'],
    languageOptions: { sourceType: 'module', globals: { ...globals.mocha, cy: 'readonly', Cypress: 'readonly' } },
  },
  {
    files: ['*.config.js', 'babel.config.js'],
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
  },
];
