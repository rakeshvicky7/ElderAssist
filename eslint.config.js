import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', '_to_delete']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      /* `react-hooks/set-state-in-effect` cannot see through an async
         function: it flags `void load()` inside an effect, where `load`
         is an async fetch that only calls setState after an await. That
         is the intended pattern for loading remote data on mount and for
         subscribing to a Supabase realtime channel, not a synchronous
         cascading render. Kept as a warning so a genuinely synchronous
         setState in an effect is still surfaced in review. */
      'react-hooks/set-state-in-effect': 'warn',

      /* Underscore-prefixed bindings are deliberate discards, used when
         destructuring a discriminated union to separate own props from
         the rest that are spread onto a DOM element. */
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],
    },
  },
])
