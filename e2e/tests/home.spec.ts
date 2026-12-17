/**
 * The home page a guest sees. ISR itself is checked by hand on a production build.
 */
import { expect, test } from '@playwright/test'

import { confirm, headerActions, newEmail, register, signIn } from '../helpers/auth'

test('serves the whole page without scripts (HOME-1)', async ({ request }) => {
  const response = await request.get('/')
  const html = await response.text()

  expect(response.ok()).toBe(true)
  expect(html).toContain('Бачте, куди йдуть гроші')
  expect(html).toContain('Створити акаунт')
  expect(html).toContain('Як це працює')
})

test('names itself for search engines in both languages (SEO-1, SEO-3)', async ({
  request,
}) => {
  const html = await (await request.get('/en')).text()

  expect(html).toContain('<title>Finora — track spending from your PrivatBank statement</title>')
  expect(html).toMatch(/rel="canonical" href="[^"]+\/en"/)
  expect(html).toMatch(/hrefLang="uk"/i)
  expect(html).toMatch(/hrefLang="x-default"/i)
  expect(html).toContain('/static/og/en.png')

  for (const path of ['/robots.txt', '/sitemap.xml', '/common/sitemap.xml']) {
    expect((await request.get(path)).ok(), path).toBe(true)
  }
})

test('leads a guest to registration and to sign-in (HOME-1)', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Створити акаунт' }).click()
  await expect(page).toHaveURL(/\/sign-up$/)

  await page.goto('/')
  await page.getByRole('link', { name: 'У мене вже є акаунт' }).click()
  await expect(page).toHaveURL(/\/sign-in$/)
})

test('shows a guest no page that needs an account (HOME-8)', async ({ page }) => {
  await page.goto('/')
  const header = await headerActions(page)

  await expect(header.getByRole('link', { name: 'Увійти' })).toBeVisible()
  for (const name of ['Дашборд', 'Операції', 'Імпорт', 'Категорії', 'Імпорти']) {
    await expect(header.getByRole('link', { name, exact: true })).toHaveCount(0)
  }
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
  await expect(
    (await headerActions(page)).getByRole('link', { name: 'Імпорти', exact: true }),
  ).toBeVisible()
  // Reload closes the menu of a narrow screen
  await page.reload()
  await page.getByRole('link', { name: 'Перейти на дашборд' }).click()
  await expect(page).toHaveURL(/\/dashboard$/)
})
