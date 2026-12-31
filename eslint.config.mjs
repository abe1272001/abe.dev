import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTypescript from 'eslint-config-next/typescript'
import prettierRecommended from 'eslint-plugin-prettier/recommended'
import security from 'eslint-plugin-security'
import sonarjs from 'eslint-plugin-sonarjs'
import tailwindcss from 'eslint-plugin-tailwindcss'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores([
    '.next/**',
    '.content-collections/**',
    'node_modules/**',
    'dist/**',
    'build/**',
    'next-env.d.ts',
  ]),
  ...nextVitals,
  ...nextTypescript,
  sonarjs.configs.recommended,
  security.configs.recommended,
  tailwindcss.configs.recommended,
  prettierRecommended,
  {
    plugins: { tailwindcss },
    settings: {
      tailwindcss: { cssConfigPath: './app/globals.css' },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-require-imports': 'off',
      'react/react-in-jsx-scope': 'off',
      'react/jsx-props-no-spreading': 'off',
      semi: ['error', 'never'], // 強制不使用分號
      quotes: ['error', 'single', { avoidEscape: true }], // 強制使用單引號
      'jsx-a11y/anchor-is-valid': [
        'error',
        {
          components: ['Link'],
          specialLink: ['hrefLeft', 'hrefRight'],
          aspects: ['invalidHref', 'preferButton'],
        },
      ],
      'sonarjs/fixme-tag': 'off',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'tailwindcss/no-custom-classname': [
        'warn',
        { whitelist: ['no-scrollbar', 'page-enter'] },
      ],
      'tailwindcss/classnames-order': 'off', // Respect prettier-plugin-tailwindcss order
    },
  },
])
