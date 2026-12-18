import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/ et https://vitest.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  // GitHub Pages sert le site sous /trame/. `vite preview` reçoit command 'serve'
  // avec isPreview : il doit servir le build sous le même chemin. En dev, racine.
  base: command === 'build' || isPreview === true ? '/trame/' : '/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
}))
