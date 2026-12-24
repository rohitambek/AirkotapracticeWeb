import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: { globals: globals.browser },
  },
  {
    // shadcn components export their style variants next to the component
    files: ['src/components/ui/**/*.tsx'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
  {
    // Vendored from React Bits, which updates refs during render
    files: ['src/components/{GradientWaves,FadeContent,SplashCursor,Iridescence}.tsx'],
    rules: { 'react-hooks/refs': 'off' },
  },
  {
    // Vendored: its WebGL helper is named use(), which is not a React Hook
    files: ['src/components/SplashCursor.tsx'],
    rules: { 'react-hooks/rules-of-hooks': 'off' },
  },
])
