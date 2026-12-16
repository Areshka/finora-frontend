/**
 * The home page a guest sees. ISR itself is checked by hand on a production build.
 */
import { expect, test } from '@playwright/test'

import { confirm, newEmail, register, signIn } from '../helpers/auth'

test('serves the whole page without scripts (HOME-1)', async ({ request }) => {
  const response = await request.get('/')
  const html = await response.text()

  expect(response.ok()).toBe(true)
  expect(html).toContain('Бачте, куди йдуть гроші')
  expect(html).toContain('Створити акаунт')
  expect(html).toContain('Як це працює')
})

test('leads a guest to registration and to sign-in (HOME-1)', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Створити акаунт' }).click()
  await expect(page).toHaveURL(/\/sign-up$/)

  await page.goto('/')
  await page.getByRole('link', { name: 'У мене вже є акаунт' }).click()
  await expect(page).toHaveURL(/\/sign-in$/)
})

test('is in English and fits the screen (INV-2, INV-3)', async ({ page }) => {
  await page.goto('/en')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('See where your money goes')

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  expect(overflow).toBeLessThanOrEqual(0)
})

test('is open to a signed-in person, with a way to the dashboard (HOME-5, HOME-6)', async ({
  page,
  context,
}) => {
  const email = newEmail('home')
  await register(page, email)
  await confirm(page, email)

  await context.clearCookies()
  await signIn(page, email)
  await expect(page).toHaveURL(/\/dashboard$/)

  await page.goto('/sign-in')
  await expect(page).toHaveURL(/\/dashboard$/)

  await page.goto('/')
  await expect(page).toHaveURL(/:\d+\/$/)
  await expect(page.getByRole('link', { name: 'Створити акаунт' })).toHaveCount(0)
  await page.getByRole('link', { name: 'Перейти на дашборд' }).click()
  await expect(page).toHaveURL(/\/dashboard$/)
})
