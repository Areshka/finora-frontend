/**
 * The dashboard of a month, refunds, the month of an income and the filters of the operations,
 * with made-up data. Needs the same as `sign-up.spec.ts`.
 */
import { expect, test, type Page } from '@playwright/test'

import { confirm, newEmail, register, signIn } from '../helpers/auth'
import { type Row, statementFile } from '../helpers/statement'

const SHOP: Row = {
  date: '05.11.2026 12:30:00',
  category: 'Супермаркети та продукти',
  description: 'Vyhadanyi Market',
  amount: '-1234.56',
}
const PHARMACY: Row = {
  date: '06.11.2026 09:15:00',
  category: 'Аптеки',
  description: 'Vyhadana Apteka',
  amount: '-100.00',
}
const BACK: Row = {
  date: '10.11.2026 10:00:00',
  category: 'Зарахування',
  description: 'Vyhadane Povernennia',
  amount: '200.00',
}
const SALARY: Row = {
  date: '27.11.2026 09:00:00',
  category: 'Зарахування',
  description: 'Vyhadana Zarplata',
  amount: '40000.00',
}

const signedIn = async (page: Page, name: string) => {
  const email = newEmail(name)
  await register(page, email)
  await confirm(page, email)
}

const importRows = async (page: Page, rows: Row[]) => {
  await page.goto('/import')
  await page.locator('input[type="file"]').setInputFiles(statementFile(rows))
  await page.getByRole('button', { name: /^Зберегти/ }).click()
  await expect(page).toHaveURL(/\/operations\?month=2026-11$/)
}

const row = (page: Page, text: string) =>
  page.getByRole('main').getByRole('listitem').filter({ hasText: text })

const change = async (page: Page, text: string) => {
  await row(page, text).getByRole('button', { name: 'Дії' }).click()
  await page.getByRole('menuitem', { name: 'Змінити' }).click()

  return page.getByRole('dialog')
}

const card = (page: Page, id: string) => page.locator(`[data-testid="${id}"]:visible`)

const fitsTheScreen = async (page: Page) => {
  const width = await page.evaluate(() => document.documentElement.scrollWidth)
  expect(width).toBeLessThanOrEqual(page.viewportSize()!.width)
}

/** Amounts as either language writes them, whatever spaces and currency sign it uses. */
const amount = (digits: string) => new RegExp(digits.replace(/ /g, '[\\s,]?'))

test('sends a guest to sign in', async ({ page }) => {
  await page.goto('/dashboard')
  await expect(page).toHaveURL(/\/sign-in/)
})

test('takes an unconfirmed person from the home page to the confirmation (REQ-02)', async ({
  page,
  context,
}) => {
  const email = newEmail('unconfirmed')
  await register(page, email)
  await context.clearCookies()
  await signIn(page, email)
  await expect(page).toHaveURL(/\/sign-up\/verify-email/)

  await page.goto('/')
  await expect(page).toHaveURL(/\/sign-up\/verify-email/)
})

test('counts refunds and a moved income on the dashboard (REQ-02, 21, 22, 25–30)', async ({
  page,
}) => {
  await signedIn(page, 'dashboard')
  await page.goto('/dashboard')

  await importRows(page, [SHOP, PHARMACY, BACK, SALARY])
  await page.goto('/dashboard?month=2026-11')
  await expect(card(page, 'total-income')).toContainText(amount('40 200,00'))
  await expect(card(page, 'total-expenses')).toContainText(amount('1 334,56'))
  await expect(card(page, 'total-balance')).toContainText(amount('38 865,44'))
  await expect(card(page, 'used')).toContainText(/(^|\D)3\s?%/)
  await expect(card(page, 'category')).toHaveCount(2)
  await expect(card(page, 'category').first()).toContainText('Продукти')

  await page.goto('/operations?month=2026-11')
  const refund = await change(page, 'Povernennia')
  await refund.getByRole('checkbox').click()
  await refund.getByLabel('Категорія').click()
  await page.getByRole('option', { name: 'Продукти' }).click()
  await refund.getByRole('button', { name: 'Зберегти' }).click()
  await expect(row(page, 'Povernennia')).toContainText('Повернення')
  await expect(card(page, 'total-expenses')).toContainText(amount('1 134,56'))

  const salary = await change(page, 'Zarplata')
  await salary.getByRole('combobox', { name: 'Місяць' }).click()
  await page.getByRole('option', { name: /^грудень$/i }).click()
  await salary.getByRole('button', { name: 'Зберегти' }).click()
  await expect(page).toHaveURL(/month=2026-12$/)
  await expect(row(page, 'Zarplata')).toContainText(/Зараховано на грудень 2026/)

  await page.goto('/dashboard?month=2026-11')
  await expect(card(page, 'total-income')).toContainText(amount('0,00'))
  await expect(card(page, 'total-expenses')).toContainText(amount('1 134,56'))
  await expect(card(page, 'used')).toHaveCount(0)

  await page.goto('/dashboard?month=2026-12')
  await expect(card(page, 'total-income')).toContainText(amount('40 000,00'))
  await expect(card(page, 'previous')).toContainText(amount('1 134,56'))
  await expect(card(page, 'difference')).toContainText(amount('−1 134,56'))
})

test('finds operations and keeps the conditions (REQ-24)', async ({ page }) => {
  await signedIn(page, 'filters')
  await importRows(page, [SHOP, PHARMACY, SALARY])

  const search = page.getByRole('searchbox', { name: 'Пошук в описах' })
  await search.fill('aPteka')
  await expect(page).toHaveURL(/search=aPteka/)
  await expect(card(page, 'found')).toContainText('1')
  await expect(row(page, 'Apteka')).toHaveCount(1)
  await expect(row(page, 'Market')).toHaveCount(0)
  // The totals stay those of the whole month
  await expect(card(page, 'total-expenses')).toContainText(amount('1 334,56'))

  await page.reload()
  await expect(search).toHaveValue('aPteka')
  await page.getByRole('button', { name: 'Скинути' }).click()
  await expect(search).toHaveValue('')
  await expect(row(page, 'Market')).toHaveCount(1)

  await page.getByRole('combobox', { name: 'Категорія' }).click()
  await page.getByRole('option', { name: 'Продукти' }).click()
  await expect(page).toHaveURL(/category=/)
  await expect(card(page, 'found')).toContainText('1')
  await page.goto('/operations?month=2026-11')

  await page.getByRole('textbox', { name: 'Сума від' }).fill('100,00')
  await expect(page).toHaveURL(/from=100/)
  await page.getByRole('textbox', { name: 'Сума до' }).fill('100')
  await expect(page).toHaveURL(/to=100/)
  await expect(card(page, 'found')).toContainText('1')

  await page.getByRole('textbox', { name: 'Сума до' }).fill('99')
  await expect(page.getByText('Менше, ніж сума «від»')).toBeVisible()
  await expect(page).toHaveURL(/to=100/)

  await search.fill('nothing')
  await page.getByRole('textbox', { name: 'Сума до' }).fill('100')
  await expect(page.getByText('Жодна операція не відповідає умовам')).toBeVisible()

  await page.getByRole('combobox', { name: 'Місяць', exact: true }).click()
  await page.getByRole('option', { name: 'Грудень', exact: true }).click()
  await expect(page).toHaveURL(/month=2026-12$/)

  await page.goto('/dashboard?month=2026-11')
  await page.getByRole('combobox', { name: 'Місяць', exact: true }).click()
  await page.getByRole('option', { name: 'Грудень', exact: true }).click()
  await expect(page).toHaveURL(/\/dashboard\?month=2026-12$/)
})

test('applies the right conditions beside a wrong one, and drops typing left behind', async ({
  page,
}) => {
  await signedIn(page, 'typing')
  await importRows(page, [SHOP, PHARMACY])
  const search = page.getByRole('searchbox', { name: 'Пошук в описах' })

  await page.getByRole('textbox', { name: 'Сума від' }).fill('abc')
  await search.fill('Apteka')
  await expect(page).toHaveURL(/search=Apteka/)
  await expect(page).not.toHaveURL(/from=/)
  await expect(page.getByRole('textbox', { name: 'Сума від' })).toHaveValue('abc')

  // Switching the month within the pause of typing must not bring the old month back
  await page.goto('/operations?month=2026-11')
  await search.fill('Market')
  await page.getByRole('combobox', { name: 'Місяць', exact: true }).click()
  await page.getByRole('option', { name: 'Грудень', exact: true }).click()
  await expect(page).toHaveURL(/month=2026-12$/)
  await page.waitForTimeout(1500)
  await expect(page).toHaveURL(/month=2026-12$/)
  await expect(search).toHaveValue('')

  // Nor may "Reset" be undone by it; the comma typed in an amount stays a comma
  await page.goto('/operations?month=2026-11&search=Apteka')
  await search.fill('Market')
  await page.getByRole('button', { name: 'Скинути' }).click()
  await expect(page).toHaveURL(/month=2026-11$/)
  await page.waitForTimeout(1500)
  await expect(page).toHaveURL(/month=2026-11$/)
  await page.getByRole('textbox', { name: 'Сума від' }).fill('100,5')
  await expect(page).toHaveURL(/from=100.5/)
  await expect(page.getByRole('textbox', { name: 'Сума від' })).toHaveValue('100,5')

  await page.goto('/operations?month=2026-11&category=11111111-1111-1111-1111-111111111111')
  await expect(row(page, 'Market')).toHaveCount(1)
})

test('keeps the conditions on the second page and after going back (REQ-24)', async ({ page }) => {
  await signedIn(page, 'filters-pages')
  const taxis = Array.from({ length: 30 }, (_, index) => ({
    ...PHARMACY,
    description: `Vyhadane Taksi ${index + 1}`,
    amount: `-${index + 1}.00`,
  }))
  await importRows(page, [...taxis, SHOP])

  await page.goto('/operations?month=2026-11&search=Taksi')
  await expect(card(page, 'found')).toContainText('30')
  await page.getByRole('main').getByRole('link', { name: '2', exact: true }).click()
  await expect(page).toHaveURL(/search=Taksi.*page=2|page=2.*search=Taksi/)
  await expect(
    page.getByRole('main').getByRole('listitem').filter({ hasText: 'Taksi' }),
  ).toHaveCount(5)

  await page.goto('/operations?month=2026-11&search=Taksi&page=9')
  await expect(page).toHaveURL(/search=Taksi/)
  await expect(page).toHaveURL(/page=2/)

  await page.goto('/dashboard?month=2026-11')
  await page.goBack()
  await expect(page).toHaveURL(/page=2/)
  await expect(page.getByRole('searchbox', { name: 'Пошук в описах' })).toHaveValue('Taksi')
  await expect(card(page, 'found')).toContainText('30')
})

test('shows refunds larger than the expenses, and unmarks a refund (REQ-21)', async ({ page }) => {
  await signedIn(page, 'refunds')
  await importRows(page, [PHARMACY, BACK])

  const refund = await change(page, 'Povernennia')
  await refund.getByRole('checkbox').click()
  await refund.getByRole('button', { name: 'Зберегти' }).click()
  await expect(row(page, 'Povernennia')).toContainText('Повернення')
  await expect(card(page, 'total-expenses')).toContainText(amount('−100,00'))
  await expect(card(page, 'total-balance')).toContainText(amount('\\+100,00'))

  await page.goto('/dashboard?month=2026-11')
  await expect(card(page, 'total-expenses')).toContainText(amount('−100,00'))
  const without = card(page, 'category').filter({ hasText: 'Повернення без категорії' })
  await expect(without).toContainText(amount('−200,00'))
  await expect(without.locator('rect')).toHaveCount(0)

  await page.goto('/operations?month=2026-11')
  const again = await change(page, 'Povernennia')
  await again.getByRole('checkbox').click()
  await again.getByRole('button', { name: 'Зберегти' }).click()
  await expect(card(page, 'total-expenses')).toContainText(amount('100,00'))
  await expect(card(page, 'total-income')).toContainText(amount('200,00'))
  await expect(row(page, 'Povernennia')).not.toContainText('Повернення')
})

test('marks an operation whose description is longer than one can type (REQ-21)', async ({
  page,
}) => {
  await signedIn(page, 'long')
  const description = `Vyhadane Dovhe ${'x'.repeat(600)}`
  await importRows(page, [{ ...BACK, description }])

  const dialog = await change(page, 'Vyhadane Dovhe')
  await dialog.getByRole('checkbox').click()
  await dialog.getByRole('button', { name: 'Зберегти' }).click()
  await expect(dialog).toHaveCount(0)
  await expect(row(page, 'Vyhadane Dovhe')).toContainText('Повернення')
})

test.describe('on a narrow phone', () => {
  test.use({ viewport: { width: 360, height: 740 } })

  test('speaks English and fits the screen (INV-2, INV-3)', async ({ page }) => {
    await signedIn(page, 'dashboard-phone')
    await page.goto('/en/dashboard')
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible()
    // Within `main`: while the page streams in, a hidden copy of it waits outside
    await expect(
      page.getByRole('main').getByText('There are no operations in this month'),
    ).toBeVisible()
    await expect(card(page, 'daily')).toBeVisible()
    await fitsTheScreen(page)

    await page.goto('/en/dashboard?month=2020-01')
    await expect(card(page, 'total-income')).toBeVisible()
    await expect(card(page, 'daily')).toHaveCount(0)

    await page.goto('/en/operations?month=2026-11')
    await expect(page.getByRole('searchbox', { name: 'Search in descriptions' })).toBeVisible()
    await page.getByRole('button', { name: 'Add an operation' }).click()
    await page.getByRole('dialog').getByTestId('type-income').click()
    await expect(page.getByRole('dialog').getByRole('checkbox')).toBeVisible()
    await fitsTheScreen(page)
  })
})
