import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  outputDir: 'test-results-b1',
  workers: 2,
  reporter: 'list',
  expect: { timeout: 5000 },
  use: {
    channel: 'chrome',
    baseURL: 'http://127.0.0.1:4173',
    launchOptions: process.platform === 'win32' ? { args: ['--disable-crashpad-for-testing'] } : {},
    trace: 'retain-on-failure',
    actionTimeout: 8000,
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    {
      name: 'smartphone',
      testIgnore: '**/catalog-variants.spec.ts',
      use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
    },
  ],
})
