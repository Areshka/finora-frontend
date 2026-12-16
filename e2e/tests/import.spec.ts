/**
 * Importing a bank statement and reading the month, with made-up statements.
 * Needs the same as `sign-up.spec.ts`.
 */
import { expect, test, type Page } from '@playwright/test'

import { confirm, newEmail, register } from '../helpers/auth'
import { type Row, statementFile } from '../helpers/statement'

const SHOP: Row = {
  date: '05.11.2026 12:30:00',
  category: 'Супермаркети та продукти',
  description: 'Vyhadanyi Market',
  amount: '-1234.56',
}
const SALARY: Row = {
  date: '10.11.2026 09:00:00',
  category: 'Зарахування',
  description: 'Vyhadana Zarplata',
  card: '5375 **** **** 3333',
  amount: '40000.00',
}
const CASH: Row = {
  date: '12.11.2026 18:00:00',
  category: 'Зняття готівки',
  description: 'Vyhadanyi Bankomat',
  amount: '-500.00',
}
const BILL: Row = {
  date: '14.11.2026 08:00:00',
  category: 'Платежі за реквізитами',
  card: '5168 **** **** 2222',
  // A long unbroken comment must wrap on a phone
  description: `Vyhadanyi Postachalnyk. Коментар: ${'0123456789'.repeat(12)}`,
  amount: '-800.00',
}
const TRANSFER: Row = {
  date: '15.11.2026 10:00:00',
  category: 'Переказ на свою картку',
  description: 'На свою картку *2222',
  amount: '-3000.00',
}
const DOLLARS: Row = { ...SHOP, description: 'Vyhadanyi Dollar Shop', currency: 'USD' }

/** 59 shops of 100 each and, last in the file, a cash withdrawal that has no suggested category. */
const MANY: Row[] = [
  ...Array.from({ length: 59 }, (_, index): Row => {
    const number = String(index + 1).padStart(2, '0')

    return {
      date: `${String((index % 28) + 1).padStart(2, '0')}.11.2026 ${String(8 + (index % 10)).padStart(2, '0')}:00:00`,
      category: 'Супермаркети та продукти',
      description: `Vyhadanyi Shop ${number}`,
      amount: '-100.00',
    }
  }),
  { ...CASH, description: 'Vyhadanyi Bankomat Last' },
]

const signedIn = async (page: Page, name: string) => {
  const email = newEmail(name)
  await register(page, email)
  await confirm(page, email)
}

const upload = (page: Page, rows: Row[]) =>
  page.locator('input[type="file"]').setInputFiles(statementFile(rows))

const operation = (page: Page, text: string) =>
  page.getByRole('main').getByRole('listitem').filter({ hasText: text })

const choose = async (page: Page, text: string, category: string) => {
  await operation(page, text).getByRole('combobox').click()
  await page.getByRole('option', { name: category }).click()
}

const pages = (page: Page, name: string) => page.getByRole('navigation', { name })

/** Next keeps the pages left behind hidden in the document: only the one on screen counts. */
const shown = (page: Page, testId: string) => page.locator(`[data-testid="${testId}"]:visible`)

const pageOf = (page: Page, text: string) => expect(shown(page, 'page-of')).toHaveText(text)

const fitsTheScreen = async (page: Page) => {
  const width = await page.evaluate(() => document.documentElement.scrollWidth)
  expect(width).toBeLessThanOrEqual(page.viewportSize()!.width)
}

/** Amounts as either language writes them, whatever spaces and currency sign it uses. */
const amount = (digits: string) => new RegExp(digits.replace(/ /g, '[\\s,]?'))

test('sends a guest to sign in (REQ-01)', async ({ page }) => {
  for (const [path, signIn] of [
    ['/import', /\/sign-in$/],
    ['/operations', /\/sign-in$/],
    ['/en/import', /\/en\/sign-in$/],
    ['/en/operations', /\/en\/sign-in$/],
  ] as const) {
    await page.goto(path)
    await expect(page).toHaveURL(signIn)
  }
})

test('asks an unconfirmed person to confirm the email (INV-1)', async ({ page }) => {
  await register(page, newEmail('import-unconfirmed'))

  for (const path of ['/import', '/operations']) {
    await page.goto(path)
    await expect(page).toHaveURL(/\/sign-up\/verify-email$/)
  }
})

for (const viewport of [null, { width: 360, height: 740 }]) {
  test.describe(viewport ? 'on a narrow phone' : 'on the screen of the project', () => {
    if (viewport) test.use({ viewport })

    test('imports a statement and lists the month (REQ-10, 12, 13, 15, 16, 23)', async ({
      page,
    }) => {
      await signedIn(page, 'import-uk')
      await page.goto('/import')
      await expect(page.getByRole('heading', { name: 'Імпорт виписки' })).toBeVisible()
      await expect(page).toHaveTitle(/Імпорт виписки/)

      const rows = [TRANSFER, BILL, CASH, SALARY, SHOP, DOLLARS]
      await upload(page, rows)

      // Every hryvnia operation is listed, with the suggestions that there are
      await expect(operation(page, 'Vyhadan').or(operation(page, '*2222'))).toHaveCount(5)
      await expect(page.getByText('Пропущено рядків, бо картка не в гривнях: 1')).toBeVisible()
      await expect(operation(page, 'Market').getByRole('combobox')).toHaveText('Продукти')
      await expect(operation(page, 'Bankomat').getByRole('combobox')).toHaveText(
        'Виберіть категорію',
      )
      await expect(operation(page, '*2222')).toContainText('Переказ між своїми картками')
      await expect(operation(page, '*2222').getByRole('combobox')).toHaveCount(0)
      await fitsTheScreen(page)

      // Nothing is saved yet
      const other = await page.context().newPage()
      await other.goto('/operations?month=2026-11')
      await expect(other.getByRole('main').getByText('У цьому місяці операцій немає')).toBeVisible()
      await other.close()

      // Saving is blocked while an expense has no category
      await page.getByRole('button', { name: 'Зберегти операції' }).click()
      await expect(operation(page, 'Bankomat')).toContainText('Цій витраті потрібна категорія')
      await expect(operation(page, 'Market')).not.toContainText('потрібна категорія')
      await expect(page).toHaveURL(/\/import$/)

      await choose(page, 'Bankomat', 'Накопичення')
      await choose(page, 'Postachalnyk', 'Комунальні')
      await expect(page.getByText('Цій витраті потрібна категорія')).toHaveCount(0)
      await page.getByRole('button', { name: 'Зберегти операції' }).click()

      await expect(page).toHaveURL(/\/operations\?month=2026-11$/)
      const listed = page.getByRole('main').getByRole('listitem')
      await expect(listed).toHaveCount(5)
      await expect(listed.first()).toContainText('*2222')
      await expect(listed.last()).toContainText('Vyhadanyi Market')
      await expect(operation(page, 'Bankomat')).toContainText('Накопичення')
      await expect(shown(page, 'total-income')).toContainText(amount('40 000'))
      await expect(shown(page, 'total-expenses')).toContainText(amount('2 534'))
      await fitsTheScreen(page)

      await page.getByRole('combobox', { name: 'Місяць', exact: true }).click()
      await page.getByRole('option', { name: 'Жовтень', exact: true }).click()
      await expect(page).toHaveURL(/month=2026-10$/)
      await expect(page.getByText('У цьому місяці операцій немає')).toBeVisible()

      // The same file again adds nothing
      await page.goto('/import')
      await upload(page, rows)
      await expect(page.getByText('Уже імпортовано')).toHaveCount(5)
      await expect(page.getByRole('button', { name: 'Зберегти операції' })).toBeDisabled()

      // The next month: the payee is remembered although the comment changed
      await upload(page, [
        {
          ...BILL,
          date: '14.12.2026 08:00:00',
          description: 'Vyhadanyi Postachalnyk. Коментар: inshyi',
        },
      ])
      await expect(operation(page, 'Postachalnyk').getByRole('combobox')).toHaveText('Комунальні')

      // Saved, the month is read anew and shows the new operation
      await page.getByRole('button', { name: 'Зберегти операції' }).click()
      await expect(page).toHaveURL(/\/operations\?month=2026-12$/)
      await expect(page.getByRole('main').getByRole('listitem')).toHaveCount(1)
      await expect(page.getByRole('main').getByRole('listitem')).toContainText('Комунальні')

      await page.getByRole('combobox', { name: 'Місяць', exact: true }).click()
      await page.getByRole('option', { name: 'Листопад', exact: true }).click()
      await expect(page).toHaveURL(/month=2026-11$/)
      await expect(page.getByRole('main').getByRole('listitem')).toHaveCount(5)
    })

    test('does the same in English (INV-2, INV-3)', async ({ page }) => {
      await signedIn(page, 'import-en')
      await page.goto('/en/import')
      await expect(page.getByRole('heading', { name: 'Import a statement' })).toBeVisible()
      await expect(page).toHaveTitle(/Import a statement/)
      await fitsTheScreen(page)

      await upload(page, [CASH, SHOP])
      // Category names stay as stored
      await expect(operation(page, 'Market').getByRole('combobox')).toHaveText('Продукти')
      await page.getByRole('button', { name: 'Save operations' }).click()
      await expect(operation(page, 'Bankomat')).toContainText('This expense needs a category')
      await choose(page, 'Bankomat', 'Накопичення')
      await fitsTheScreen(page)
      await page.getByRole('button', { name: 'Save operations' }).click()

      await expect(page).toHaveURL(/\/en\/operations\?month=2026-11$/)
      await expect(page).toHaveTitle(/Operations/)
      await expect(page.getByRole('heading', { name: 'November 2026' })).toBeVisible()
      await expect(page.getByRole('main').getByRole('listitem')).toHaveCount(2)
      await expect(shown(page, 'total-expenses')).toContainText(amount('1 734'))
      await fitsTheScreen(page)
    })

    test('pages the review and the month of 60 operations (REQ-10, 12, 16, 23)', async ({
      page,
    }) => {
      test.setTimeout(120_000)
      await signedIn(page, 'import-pages')
      await page.goto('/import')
      await upload(page, MANY)

      const listed = page.getByRole('main').getByRole('listitem')
      const nav = pages(page, 'Сторінки')
      await expect(
        page.getByText('Операцій у файлі: 60. Нових: 60. Без категорії: 1'),
      ).toBeVisible()
      await expect(page.getByText('Vyhadanyi Shop 01')).toBeVisible()
      await expect(operation(page, 'Vyhadanyi')).toHaveCount(25)
      await pageOf(page, 'Сторінка 1 з 3')
      await fitsTheScreen(page)

      // A choice on page 1 survives a trip to page 2 and back
      await choose(page, 'Shop 01', 'Накопичення')
      await nav.getByRole('button', { name: 'Далі' }).click()
      await pageOf(page, 'Сторінка 2 з 3')
      await expect(operation(page, 'Shop 01')).toHaveCount(0)
      await expect(operation(page, 'Shop 26')).toHaveCount(1)
      await fitsTheScreen(page)
      await nav.getByRole('button', { name: 'Назад' }).click()
      await expect(operation(page, 'Shop 01').getByRole('combobox')).toHaveText('Накопичення')

      // The missing category is on page 3: saving stops and opens it
      await page.getByRole('button', { name: 'Зберегти операції' }).click()
      await pageOf(page, 'Сторінка 3 з 3')
      await expect(operation(page, 'Bankomat Last')).toContainText('Цій витраті потрібна категорія')
      await expect(operation(page, 'Bankomat Last').getByRole('combobox')).toBeFocused()
      await expect(page).toHaveURL(/\/import$/)
      await fitsTheScreen(page)

      // Saving sends the whole list, not the visible page
      await choose(page, 'Bankomat Last', 'Накопичення')
      await page.getByRole('button', { name: 'Зберегти операції' }).click()
      await expect(page).toHaveURL(/\/operations\?month=2026-11$/)

      // The month is read by the server: the browser asks the API for nothing
      const apiCalls: string[] = []
      page.on('request', (request) => {
        if (/\/api\/v1\/(operations|categories)/.test(request.url())) apiCalls.push(request.url())
      })

      await expect(listed.filter({ hasText: 'Vyhadanyi' })).toHaveCount(25)
      await pageOf(page, 'Сторінка 1 з 3')
      await expect(shown(page, 'total-expenses')).toContainText(amount('6 400'))
      await expect(shown(page, 'total-income')).toContainText(/0/)
      await fitsTheScreen(page)

      // The list stays on screen, dimmed, while the server sends the next page
      const next = /\/operations\?month=2026-11&page=2.*_rsc=/
      await page.route(next, async (route) => {
        await new Promise((resolve) => setTimeout(resolve, 1500))
        await route.continue()
      })
      await pages(page, 'Сторінки').getByRole('link', { name: 'Далі' }).click()
      const stale = page.locator('ul[aria-busy="true"]')
      await expect(stale).toHaveCount(1)
      await expect(stale.getByRole('listitem').filter({ hasText: 'Vyhadanyi' })).toHaveCount(25)
      await pageOf(page, 'Сторінка 1 з 3')
      await expect(page).toHaveURL(/page=2$/)
      await pageOf(page, 'Сторінка 2 з 3')
      await expect(page.locator('ul[aria-busy="true"]')).toHaveCount(0)
      await page.unroute(next)
      await expect(listed.filter({ hasText: 'Vyhadanyi' })).toHaveCount(25)
      await expect(shown(page, 'total-expenses')).toContainText(amount('6 400'))

      // Reload keeps the page; back goes to the previous one
      await page.reload()
      await expect(page).toHaveURL(/month=2026-11&page=2$/)
      await pageOf(page, 'Сторінка 2 з 3')
      await page.goBack()
      await expect(page).toHaveURL(/month=2026-11$/)
      await pageOf(page, 'Сторінка 1 з 3')

      await pages(page, 'Сторінки').getByRole('link', { name: '3' }).click()
      await expect(listed.filter({ hasText: 'Vyhadanyi' })).toHaveCount(10)
      await pageOf(page, 'Сторінка 3 з 3')
      await expect(shown(page, 'total-expenses')).toContainText(amount('6 400'))
      await fitsTheScreen(page)

      // A page past the last one goes to the last
      await page.goto('/operations?month=2026-11&page=9')
      await expect(page).toHaveURL(/month=2026-11&page=3$/)
      await pageOf(page, 'Сторінка 3 з 3')

      // A direct visit arrives with its data: the answer of the server holds the rows
      const direct = await page.request.get('/operations?month=2026-11&page=2')
      const html = await direct.text()
      expect(html).toContain('Vyhadanyi Shop')
      expect(html).toContain('Сторінка 2 з 3')
      await page.goto('/operations?month=2026-11&page=2')
      await expect(listed.filter({ hasText: 'Vyhadanyi' })).toHaveCount(25)
      await pageOf(page, 'Сторінка 2 з 3')
      expect(apiCalls).toEqual([])
    })

    test('pages in English (INV-2, INV-3)', async ({ page }) => {
      test.setTimeout(120_000)
      await signedIn(page, 'import-pages-en')
      await page.goto('/en/import')
      await upload(page, MANY)

      const nav = pages(page, 'Pages')
      await pageOf(page, 'Page 1 of 3')
      await expect(page.getByText('Without a category: 1')).toBeVisible()
      await nav.getByRole('button', { name: 'Next' }).click()
      await pageOf(page, 'Page 2 of 3')
      await fitsTheScreen(page)

      await page.getByRole('button', { name: 'Save operations' }).click()
      await pageOf(page, 'Page 3 of 3')
      await fitsTheScreen(page)
      await choose(page, 'Bankomat Last', 'Накопичення')
      await page.getByRole('button', { name: 'Save operations' }).click()

      await expect(page).toHaveURL(/\/en\/operations\?month=2026-11$/)
      await pageOf(page, 'Page 1 of 3')
      await pages(page, 'Pages').getByRole('link', { name: 'Next' }).click()
      await expect(page).toHaveURL(/page=2$/)
      await pageOf(page, 'Page 2 of 3')
      await fitsTheScreen(page)
    })
  })
}

test('says why a file is not taken (REQ-11)', async ({ page }) => {
  await signedIn(page, 'import-wrong')
  await page.goto('/import')
  const input = page.locator('input[type="file"]')
  const xlsx = statementFile([SHOP])

  await input.setInputFiles({ ...xlsx, buffer: Buffer.from('not a spreadsheet') })
  await expect(page.getByText('Цей файл не є випискою ПриватБанку')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Зберегти операції' })).toHaveCount(0)

  await upload(page, [SHOP, { ...CASH, date: 'колись' }])
  await expect(page.getByText('Один із рядків виписки не вдалося прочитати')).toBeVisible()

  await input.setInputFiles({ name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('a') })
  await expect(page.getByText('Приймаються лише файли .xlsx')).toBeVisible()

  await input.setInputFiles({ ...xlsx, buffer: Buffer.alloc(5 * 1024 * 1024 + 1) })
  await expect(page.getByText(/Файл більший за 5/)).toBeVisible()

  // A good file clears the message, and removing it clears the list
  await upload(page, [SHOP])
  await expect(operation(page, 'Market')).toHaveCount(1)
  await expect(page.getByRole('main').getByRole('alert')).toHaveCount(0)
  await page.getByRole('button', { name: 'Прибрати файл' }).click()
  await expect(operation(page, 'Market')).toHaveCount(0)
})

test('opens the new pages from the menu (REQ-23)', async ({ page }) => {
  await signedIn(page, 'import-menu')
  await page.goto('/')

  const menu = page.getByRole('button', { name: 'Відкрити меню' })
  if (await menu.isVisible()) await menu.click()
  await page.getByRole('link', { name: 'Імпорт', exact: true }).click()
  await expect(page).toHaveURL(/\/import$/)
})
