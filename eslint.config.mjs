import withNuxt from './.nuxt/eslint.config.mjs'
import { defineConfig } from 'eslint/config'

export default withNuxt().prepend(
  defineConfig({
    ignores: ['.nuxt/**', '.output/**', 'dist/**', 'node_modules/**']
  })
)
