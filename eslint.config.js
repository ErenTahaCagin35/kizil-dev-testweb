import js from '@eslint/js'
import globals from 'globals'

export default [
  {ignores: ['dist/**','node_modules/**']},
  js.configs.recommended,
  {
    files: ['src/**/*.{js,jsx}','scripts/**/*.mjs','tests/**/*.js','e2e/**/*.js','playwright.config.js','vite.config.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {ecmaFeatures: {jsx: true}},
      globals: {...globals.browser,...globals.node}
    },
    rules: {
      'no-unused-vars': 'off',
      'no-undef': 'error',
      'no-unreachable': 'error',
      'no-empty': ['error',{allowEmptyCatch: true}]
    }
  },
  {
    files: ['src/lib/**/*.js','scripts/**/*.mjs','tests/**/*.js','e2e/**/*.js','playwright.config.js','vite.config.js'],
    rules: {'no-unused-vars': ['error',{argsIgnorePattern: '^_',varsIgnorePattern: '^_'}]}
  }
]
