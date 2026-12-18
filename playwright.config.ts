import { defineConfig, devices } from '@playwright/test'

const isCI = Boolean(process.env['CI'])

// https://playwright.dev/docs/test-configuration
export default defineConfig({
  testDir: './e2e',
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  reporter: isCI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    // On teste le build de production, servi sous le même chemin que sur GitHub Pages.
    baseURL: 'http://localhost:4173/trame/',
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort',
    url: 'http://localhost:4173/trame/',
    reuseExistingServer: !isCI,
    timeout: 120_000,
  },
})
