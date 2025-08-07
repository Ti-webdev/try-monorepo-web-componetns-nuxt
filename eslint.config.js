import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  {
    files: ['**/*.ts', '**/*.vue', '**/*.js'],
    rules: {
      // Общие правила для монорепозитория
      'no-console': 'warn',
      '@typescript-eslint/no-unused-vars': 'error',
      'vue/multi-word-component-names': 'off'
    }
  }
)

