import { test, expect } from '@playwright/test'

/**
 * Smoke E2E — web counterpart to apps/e2e-native/flows/smoke.yaml.
 * Verifies the app boots and the home screen is reachable.
 */
test.describe('Smoke', () => {
  test('should display home screen', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Бачте, куди йдуть гроші')
  })
})
