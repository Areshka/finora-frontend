import { defineConfig, devices } from '@playwright/test'

/**
 * Web E2E tests using Playwright.
 *
 * Run: pnpm e2e
 * UI:  pnpm e2e:ui
 */
const baseURL = process.env.E2E_BASE_URL ?? 'http://localhost:3001'

export default defineConfig({
  testDir: './tests',
  globalSetup: './helpers/google-setup.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  // More browsers at once than this overload the local servers, and tests fail at random
  workers: process.env.CI ? 1 : 4,
  reporter: process.env.CI ? 'github' : 'html',
  // A local dev server compiles each page on its first visit, so the first run needs more time
  timeout: process.env.CI ? 30_000 : 60_000,
  expect: { timeout: process.env.CI ? 5_000 : 10_000 },

  use: {
    /** Base URL of the web app (Next.js dev server) */
    baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  /** Chromium only, on a computer and on a phone as narrow as we support. */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'], viewport: { width: 360, height: 740 } },
    },
  ],
})
