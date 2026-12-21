import globals from "globals";
import js from '@eslint/js';
import { defineConfig } from "eslint/config";

export default defineConfig([
  { ignores: ['playwright-report', 'test-results', 'playwright.config.js', 'tests/helper.js'] },
  { files: ["**/*.{js,mjs}"], languageOptions: { sourceType: "commonjs", globals: globals.node },
rules: {
            ...js.configs.recommended.rules,
            'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
            indent: ['error', 4],
            'linebreak-style': ['error', 'unix'],
            quotes: ['error', 'single'],
            semi: ['error', 'never'],
            eqeqeq: 'error',
            'no-trailing-spaces': 'error',
            'object-curly-spacing': ['error', 'always'],
            'arrow-spacing': ['error', { before: true, after: true }],
            'no-console': 'off'
        },
        
  },
]);
