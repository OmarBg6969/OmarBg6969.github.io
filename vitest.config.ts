import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config.ts'

/**
 * Tests run against the repository root rather than app/, so they can reach
 * content/, scripts/ and tests/ directly while still using the app's aliases.
 */
export default mergeConfig(
  viteConfig,
  defineConfig({
    root: import.meta.dirname,
    test: {
      environment: 'jsdom',
      include: ['tests/**/*.test.{ts,tsx}'],
      globals: true,
      setupFiles: ['./tests/setup.ts'],
    },
  }),
)
