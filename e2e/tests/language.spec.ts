/**
 * Switching the language of the screen.
 * Needs a production build (`pnpm build && pnpm start`): the development server does not
 * prefetch links, and prefetching is what kept the old language coming back.
 */
import { expect, test, type Page } from '@playwright/test'

import { headerActions } from '../helpers/auth'

const chooseLanguage = async (page: Page, option: string) => {
  await page.getByRole('combobox').click()
  await page.getByRole('option', { name: option }).click()
}

test('keeps the chosen language on the pages that follow (INV-2)', async ({ page }) => {
  await page.goto('/')
  await chooseLanguage(page, 'Англійська')
  await expect(page).toHaveURL(/\/en$/)

  // Links are prefetched once, not over and over
  let requests = 0
  page.on('request', () => requests++)
  await page.waitForTimeout(3000)
  expect(requests).toBeLessThan(20)

  await (await headerActions(page)).getByRole('link', { name: 'Sign in' }).click()
  await expect(page).toHaveURL(/\/en\/sign-in$/)
  await expect(page).toHaveTitle(/Sign In/)

  await page.getByRole('link', { name: 'Finora' }).first().click()
  await expect(page).toHaveURL(/\/en$/)
  await chooseLanguage(page, 'Ukrainian')
  await expect(page).toHaveURL(/:\d+\/$/)
  await page.waitForTimeout(1000)

  await (await headerActions(page)).getByRole('link', { name: 'Увійти' }).click()
  await expect(page).toHaveURL(/:\d+\/sign-in$/)
  await expect(page).toHaveTitle(/Вхід/)
})
