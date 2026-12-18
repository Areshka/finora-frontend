/**
 * Manual operations, categories, the question about a match and cancelling an import, with
 * made-up data. Needs the same as `sign-up.spec.ts`.
 */
import { expect, test, type Locator, type Page } from '@playwright/test'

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

const signedIn = async (page: Page, name: string) => {
  const email = newEmail(name)
  await register(page, email)
  await confirm(page, email)
}

const upload = (page: Page, rows: Row[]) =>
  page.locator('input[type="file"]').setInputFiles(statementFile(rows))

const row = (page: Page, text: string) =>
  page.getByRole('main').getByRole('listitem').filter({ hasText: text })

/** Adds a category on its own page and comes back to the grid. */
const addCategory = async (page: Page, name: string, english = false) => {
  await page.getByRole('link', { name: english ? 'Add category' : 'Додати категорію' }).click()
  await page.getByRole('textbox', { name: english ? 'Name' : 'Назва' }).fill(name)
  await page.getByRole('button', { name: english ? 'Add' : 'Додати', exact: true }).click()
}

const fitsTheScreen = async (page: Page) => {
  const width = await page.evaluate(() => document.documentElement.scrollWidth)
  expect(width).toBeLessThanOrEqual(page.viewportSize()!.width)
}

/** Amounts as either language writes them, whatever spaces and currency sign it uses. */
const amount = (digits: string) => new RegExp(digits.replace(/ /g, '[\\s,]?'))

/** The form is a dialog on a computer and a sheet on a phone; both are dialogs for the reader. */
const form = (page: Page) => page.getByRole('dialog')

const pick = async (page: Page, within: ReturnType<typeof form>, category: string) => {
  await within.getByRole('combobox').click()
  await page.getByRole('option', { name: category }).click()
}

interface Fill {
  date?: string
  amount?: string
  category?: string
  description?: string
  type?: string
}

/** Sets the day through the calendar: year and month by their values, then the day of that month. */
const pickDate = async (page: Page, dialog: Locator, value: string) => {
  const [year, month] = value.split('-').map(Number)

  await dialog.getByLabel(/Дата|Date/).click()
  const calendar = page.locator('[data-radix-popper-content-wrapper]')

  await calendar.locator('select.rdp-years_dropdown').selectOption(String(year))
  await calendar.locator('select.rdp-months_dropdown').selectOption(String(month - 1))
  await calendar.locator(`td[data-day="${value}"]:not([data-outside]) button`).click()
  await expect(calendar).toBeHidden()
}

const fillForm = async (page: Page, values: Fill) => {
  const dialog = form(page)

  if (values.type) await dialog.getByRole('button', { name: values.type, exact: true }).click()
  if (values.date) await pickDate(page, dialog, values.date)
  if (values.amount !== undefined) await dialog.getByLabel(/Сума|Amount/).fill(values.amount)
  if (values.category) await pick(page, dialog, values.category)
  if (values.description) await dialog.getByLabel(/Опис|Description/).fill(values.description)
}

const menu = async (page: Page, text: string, item: string) => {
  await row(page, text)
    .getByRole('button', { name: /Дії|Actions/ })
    .click()
  await page.getByRole('menuitem', { name: item }).click()
}

/** Adds one operation through the form, in the language of the page. */
const addOperation = async (page: Page, values: Fill, english = false) => {
  await page.getByRole('button', { name: english ? 'Add an operation' : 'Додати операцію' }).click()
  await fillForm(page, values)
  await form(page)
    .getByRole('button', { name: english ? 'Save' : 'Зберегти' })
    .click()
  await expect(form(page)).toHaveCount(0)
}

const balance = (page: Page) => page.locator('[data-testid="total-balance"]:visible')

/** The month and the year are two lists; a choice replaces the page. */
const pickMonth = async (
  page: Page,
  english: boolean,
  choice: { year?: string; month?: string },
) => {
  const choose = async (label: string, option: string) => {
    await page.getByRole('combobox', { name: label, exact: true }).click()
    await page.getByRole('option', { name: new RegExp(`^${option}$`, 'i') }).click()
    await expect(page.getByRole('combobox', { name: label, exact: true })).toHaveText(
      new RegExp(`^${option}$`, 'i'),
    )
  }

  if (choice.year) await choose(english ? 'Year' : 'Рік', choice.year)
  if (choice.month) await choose(english ? 'Month' : 'Місяць', choice.month)
}

for (const viewport of [null, { width: 360, height: 740 }]) {
  test.describe(viewport ? 'on a narrow phone' : 'on the screen of the project', () => {
    if (viewport) test.use({ viewport })

    test('adds, changes and deletes operations (REQ-03, 04, 05)', async ({ page }) => {
      await signedIn(page, 'manual-uk')
      await page.goto('/operations?month=2026-12')
      await page.getByRole('button', { name: 'Додати операцію' }).click()
      await expect(form(page).getByRole('heading', { name: 'Додати операцію' })).toBeVisible()
      await fitsTheScreen(page)

      // Nothing is saved without an amount, or without a category for an expense
      await fillForm(page, { amount: '0' })
      await form(page).getByRole('button', { name: 'Зберегти' }).click()
      await expect(form(page).getByText('Введіть суму більшу за нуль')).toBeVisible()
      await expect(form(page).getByText("Обов'язкове поле")).toBeVisible()
      await fitsTheScreen(page)

      // An expense with a category lands in its month
      await fillForm(page, {
        date: '2026-12-10',
        amount: '123,45',
        category: 'Продукти',
        description: 'Vyhadanyi Kiosk',
      })
      await form(page).getByRole('button', { name: 'Зберегти' }).click()
      await expect(form(page)).toHaveCount(0)
      await expect(row(page, 'Vyhadanyi Kiosk')).toContainText('Продукти')
      await expect(row(page, 'Vyhadanyi Kiosk')).toContainText(amount('123,45'))

      // An income has no category, and a date of another month opens that month
      await page.getByRole('button', { name: 'Додати операцію' }).click()
      await fillForm(page, {
        type: 'Дохід',
        date: '2026-11-20',
        amount: '5000',
        description: 'Vyhadana Premiya',
      })
      await expect(form(page).getByRole('combobox', { name: /Категорія|Category/ })).toHaveCount(0)
      await form(page).getByRole('button', { name: 'Зберегти' }).click()
      await expect(page).toHaveURL(/month=2026-11$/)
      await expect(row(page, 'Vyhadana Premiya')).toHaveCount(1)
      await expect(page.locator('[data-testid="total-income"]:visible')).toContainText(
        amount('5 000'),
      )

      // A change replaces the values; an expense needs its category back
      await menu(page, 'Vyhadana Premiya', 'Змінити')
      await expect(form(page).getByLabel(/Сума/)).toHaveValue('5000.00')
      await fillForm(page, { type: 'Витрата', amount: '700' })
      await form(page).getByRole('button', { name: 'Зберегти' }).click()
      await expect(form(page).getByText("Обов'язкове поле")).toBeVisible()
      await pick(page, form(page), 'Комунальні')
      await form(page).getByRole('button', { name: 'Зберегти' }).click()
      await expect(form(page)).toHaveCount(0)
      await expect(row(page, 'Vyhadana Premiya')).toContainText('Комунальні')
      await expect(page.locator('[data-testid="total-income"]:visible')).toContainText(/0/)
      await expect(page.locator('[data-testid="total-expenses"]:visible')).toContainText(
        amount('700'),
      )

      // Deleting asks first; "Cancel" leaves the operation
      await menu(page, 'Vyhadana Premiya', 'Видалити')
      await page.getByRole('alertdialog').getByRole('button', { name: 'Скасувати' }).click()
      await expect(row(page, 'Vyhadana Premiya')).toHaveCount(1)
      await menu(page, 'Vyhadana Premiya', 'Видалити')
      await fitsTheScreen(page)
      await page.getByRole('alertdialog').getByRole('button', { name: 'Видалити' }).click()
      await expect(row(page, 'Vyhadana Premiya')).toHaveCount(0)
      await expect(page.getByText('У цьому місяці операцій немає')).toBeVisible()
    })

    test('changes an imported operation and keeps a transfer a transfer (REQ-04)', async ({
      page,
    }) => {
      await signedIn(page, 'manual-edit')
      await page.goto('/import')
      await upload(page, [
        SHOP,
        {
          ...SHOP,
          date: '06.11.2026 10:00:00',
          description: 'На свою картку *2222',
          category: 'Переказ на свою картку',
          amount: '-3000.00',
        },
      ])
      await page.getByRole('button', { name: 'Зберегти операції' }).click()
      await expect(page).toHaveURL(/month=2026-11$/)

      await menu(page, '*2222', 'Змінити')
      await expect(form(page).getByText('тип змінити не можна')).toBeVisible()
      await expect(form(page).getByRole('button', { name: 'Дохід' })).toHaveCount(0)
      await fillForm(page, { amount: '3100' })
      await form(page).getByRole('button', { name: 'Зберегти' }).click()
      await expect(row(page, '*2222')).toContainText('Переказ між своїми картками')
      await expect(row(page, '*2222')).toContainText(amount('3 100'))

      await menu(page, 'Vyhadanyi Market', 'Змінити')
      await fillForm(page, { date: '2026-11-07', amount: '200' })
      await form(page).getByRole('button', { name: 'Зберегти' }).click()
      await expect(row(page, 'Vyhadanyi Market')).toContainText(amount('200'))

      // The same file again adds nothing: the key of the changed operation is kept
      await page.goto('/import')
      await upload(page, [SHOP])
      await expect(page.getByText('Уже імпортовано')).toHaveCount(1)
    })

    test('adds a category with a chosen icon, and by name without one (REQ-07)', async ({
      page,
    }) => {
      await signedIn(page, 'category-icon')
      await page.goto('/categories')
      await fitsTheScreen(page)

      const list = page.getByRole('main').getByRole('listitem')
      await page.getByRole('link', { name: 'Додати категорію' }).click()
      await page.getByRole('textbox', { name: 'Назва' }).fill('Vyhadana Ikonka')
      // Rarer icons are behind "Show more"
      await page.getByRole('button', { name: 'Показати більше' }).click()
      await page.getByRole('radio', { name: 'Тварини' }).click()
      await fitsTheScreen(page)
      await page.getByRole('button', { name: 'Додати', exact: true }).click()
      await expect(
        list.filter({ hasText: 'Vyhadana Ikonka' }).locator('svg.lucide-paw-print'),
      ).toHaveCount(1)

      // Without a choice the icon follows the name
      await addCategory(page, 'Vyhadani Podarunky')
      await expect(list.filter({ hasText: 'Vyhadani Podarunky' })).toHaveCount(1)
      await expect(
        list.filter({ hasText: 'Vyhadani Podarunky' }).locator('svg.lucide-tag'),
      ).toHaveCount(1)
      await fitsTheScreen(page)
    })

    test('manages categories (REQ-07, 08, 09)', async ({ page }) => {
      await signedIn(page, 'categories-uk')
      await page.goto('/categories')
      await expect(page.getByRole('heading', { name: 'Категорії' })).toBeVisible()
      await fitsTheScreen(page)

      const list = page.getByRole('main').getByRole('listitem')
      await addCategory(page, 'Vyhadana Kategoriya')
      await expect(list.filter({ hasText: 'Vyhadana Kategoriya' })).toHaveCount(1)

      // The same name in another case is a duplicate
      await addCategory(page, ' vyhadana kategoriya ')
      await expect(page.getByText('Така категорія вже є')).toBeVisible()
      await page.getByRole('link', { name: 'До категорій' }).click()
      await expect(list.filter({ hasText: /vyhadana kategoriya/i })).toHaveCount(1)

      // The name, the icon and the colour are changed on the page of the category
      await list.getByRole('link', { name: 'Vyhadana Kategoriya' }).click()
      await page.getByRole('textbox', { name: 'Назва' }).fill('Vyhadana Zminena')
      await page.getByRole('radio', { name: 'Колір 5', exact: true }).click()
      await fitsTheScreen(page)
      await page.getByRole('button', { name: 'Зберегти' }).click()
      await expect(page).toHaveURL(/\/categories$/)
      await expect(
        list.filter({ hasText: 'Vyhadana Zminena' }).locator('.text-series-5'),
      ).toHaveCount(1)

      // An empty category goes after one confirmation
      await list.getByRole('link', { name: 'Vyhadana Zminena' }).click()
      await page.getByRole('button', { name: 'Видалити категорію' }).click()
      await fitsTheScreen(page)
      await page.getByRole('alertdialog').getByRole('button', { name: 'Скасувати' }).click()
      await page.getByRole('button', { name: 'Видалити категорію' }).click()
      await page.getByRole('alertdialog').getByRole('button', { name: 'Видалити' }).click()
      await expect(page).toHaveURL(/\/categories$/)
      await expect(list.filter({ hasText: 'Vyhadana Zminena' })).toHaveCount(0)

      // A used one asks for another category and says how many operations move
      await addCategory(page, 'Vyhadana Zaminna')
      await expect(list.filter({ hasText: 'Vyhadana Zaminna' })).toHaveCount(1)
      await page.goto('/operations?month=2026-12')
      await page.getByRole('button', { name: 'Додати операцію' }).click()
      await fillForm(page, {
        date: '2026-12-11',
        amount: '10',
        category: 'Vyhadana Zaminna',
        description: 'Vyhadanyi Tovar',
      })
      await form(page).getByRole('button', { name: 'Зберегти' }).click()
      await expect(row(page, 'Vyhadanyi Tovar')).toContainText('Vyhadana Zaminna')

      await page.goto('/categories')
      await list.getByRole('link', { name: 'Vyhadana Zaminna' }).click()
      await page.getByRole('button', { name: 'Видалити категорію' }).click()
      const dialog = page.getByRole('alertdialog')
      await dialog.getByRole('button', { name: 'Видалити' }).click()
      await expect(dialog.getByText('1 операція перейде')).toBeVisible()
      await expect(dialog.getByRole('button', { name: 'Перенести й видалити' })).toBeDisabled()
      await fitsTheScreen(page)
      await dialog.getByRole('combobox').click()
      await page.getByRole('option', { name: 'Продукти' }).click()
      await dialog.getByRole('button', { name: 'Перенести й видалити' }).click()
      await expect(list.filter({ hasText: 'Vyhadana Zaminna' })).toHaveCount(0)

      await page.goto('/operations?month=2026-12')
      await expect(row(page, 'Vyhadanyi Tovar')).toContainText('Продукти')
    })

    test('cancels an import (REQ-19)', async ({ page }) => {
      await signedIn(page, 'cancel-uk')
      await page.goto('/import')
      await upload(page, [SHOP])
      await page.getByRole('button', { name: 'Зберегти операції' }).click()
      await expect(page).toHaveURL(/month=2026-11$/)

      // A manual operation of the same month stays
      await page.getByRole('button', { name: 'Додати операцію' }).click()
      await fillForm(page, {
        date: '2026-11-15',
        amount: '15',
        category: 'Продукти',
        description: 'Vyhadanyi Kiosk',
      })
      await form(page).getByRole('button', { name: 'Зберегти' }).click()
      await expect(row(page, 'Vyhadanyi Kiosk')).toHaveCount(1)

      await page.goto('/import')
      await upload(page, [SALARY])
      await page.getByRole('button', { name: 'Зберегти операції' }).click()
      await expect(page).toHaveURL(/month=2026-11$/)

      await page
        .getByRole('link', { name: 'Імпорти', exact: true })
        .or(page.getByRole('button', { name: 'Відкрити меню' }))
        .first()
        .click()
      if (await page.getByRole('dialog').isVisible()) {
        await page.getByRole('dialog').getByRole('link', { name: 'Імпорти', exact: true }).click()
      }
      await expect(page).toHaveURL(/\/imports$/)
      await expect(page.getByRole('heading', { name: 'Імпорти' })).toBeVisible()
      await fitsTheScreen(page)

      const imports = page.getByRole('main').getByRole('listitem')
      await expect(imports).toHaveCount(2)
      await expect(imports.first()).toContainText('1 операція')

      // The newest import is the salary; it goes after the confirmation only
      await imports.first().getByRole('button', { name: 'Скасувати' }).click()
      await fitsTheScreen(page)
      await page.getByRole('alertdialog').getByRole('button', { name: 'Залишити імпорт' }).click()
      await expect(imports).toHaveCount(2)
      await imports.first().getByRole('button', { name: 'Скасувати' }).click()
      await page.getByRole('alertdialog').getByRole('button', { name: 'Скасувати імпорт' }).click()
      await expect(imports).toHaveCount(1)

      await page.goto('/operations?month=2026-11')
      await expect(row(page, 'Vyhadana Zarplata')).toHaveCount(0)
      await expect(row(page, 'Vyhadanyi Market')).toHaveCount(1)
      await expect(row(page, 'Vyhadanyi Kiosk')).toHaveCount(1)

      // The same statement can be loaded again
      await page.goto('/import')
      await upload(page, [SALARY])
      await expect(page.getByText('Уже імпортовано')).toHaveCount(0)
    })

    test('asks whether an uploaded row is a manual operation (REQ-18)', async ({ page }) => {
      await signedIn(page, 'match-uk')
      await page.goto('/operations?month=2026-11')
      for (const [date, value, text] of [
        ['2026-11-06', '1234.56', 'Vyhadanyi Gotivka'],
        ['2026-11-13', '500', 'Vyhadanyi Zakup'],
      ] as const) {
        await page.getByRole('button', { name: 'Додати операцію' }).click()
        await fillForm(page, { date, amount: value, category: 'Продукти', description: text })
        await form(page).getByRole('button', { name: 'Зберегти' }).click()
        await expect(row(page, text)).toHaveCount(1)
      }

      await page.goto('/import')
      await upload(page, [SHOP, CASH])
      const matches = page.getByTestId('possible-match')
      await expect(matches).toHaveCount(2)
      await expect(matches.first()).toContainText('Vyhadanyi Gotivka')
      await expect(matches.first()).toContainText('Це та сама операція?')
      await expect(page.getByText('Запитань без відповіді: 2')).toBeVisible()
      await fitsTheScreen(page)

      // Saving stops until every question is answered
      await page.getByRole('button', { name: 'Зберегти операції' }).click()
      await expect(page).toHaveURL(/\/import$/)
      await expect(page.getByText('Дайте відповідь, щоб зберегти')).toHaveCount(2)
      await expect(matches.first().getByRole('button', { name: 'Так' })).toBeFocused()
      await matches.first().getByRole('button', { name: 'Так' }).click()
      await expect(page.getByText('Цей рядок не зберігається')).toBeVisible()
      await page.getByRole('button', { name: 'Зберегти операції' }).click()
      await expect(page).toHaveURL(/\/import$/)
      await expect(page.getByText('Дайте відповідь, щоб зберегти')).toHaveCount(1)

      // "Different" keeps both, and that row needs its category like any other
      await matches.last().getByRole('button', { name: 'Ні' }).click()
      await page.getByRole('button', { name: 'Зберегти операції' }).click()
      await expect(page.getByText('Цій витраті потрібна категорія')).toBeVisible()
      await row(page, 'Vyhadanyi Bankomat').getByRole('combobox').click()
      await page.getByRole('option', { name: 'Накопичення' }).click()
      await page.getByRole('button', { name: 'Зберегти операції' }).click()

      await expect(page).toHaveURL(/month=2026-11$/)
      await expect(row(page, 'Vyhadanyi Gotivka')).toHaveCount(1)
      await expect(row(page, 'Vyhadanyi Market')).toHaveCount(0)
      await expect(row(page, 'Vyhadanyi Zakup')).toHaveCount(1)
      await expect(row(page, 'Vyhadanyi Bankomat')).toHaveCount(1)

      // The same statement again: the answered rows are not asked about once more
      await page.goto('/import')
      await upload(page, [SHOP, CASH])
      await expect(page.getByTestId('possible-match')).toHaveCount(0)
      await expect(page.getByText('Уже імпортовано')).toHaveCount(2)
    })

    test('shows the difference of income and expenses with its sign (REQ-03, REQ-05)', async ({
      page,
    }) => {
      await signedIn(page, 'balance-uk')
      await page.goto('/operations?month=2026-12')
      await expect(balance(page)).toContainText('Різниця')
      await expect(balance(page)).toContainText(/0/)
      await expect(balance(page).locator('dd')).not.toHaveClass(
        /text-success-foreground|text-destructive/,
      )
      await fitsTheScreen(page)

      // More income than expenses: a plus and the success colour
      await addOperation(page, {
        type: 'Дохід',
        date: '2026-12-05',
        amount: '1000',
        description: 'Vyhadana Premiya',
      })
      await addOperation(page, {
        date: '2026-12-06',
        amount: '400',
        category: 'Продукти',
        description: 'Vyhadanyi Kiosk',
      })
      await expect(balance(page).locator('dd')).toContainText(/^\+\s?600/)
      await expect(balance(page).locator('dd')).toHaveClass(/text-success-foreground/)
      await fitsTheScreen(page)

      // More expenses than income: a true minus sign and the destructive colour
      await addOperation(page, {
        date: '2026-12-07',
        amount: '900',
        category: 'Продукти',
        description: 'Vyhadanyi Zakup',
      })
      await expect(balance(page).locator('dd')).toContainText(/^\u2212\s?300/)
      await expect(balance(page).locator('dd')).toHaveClass(/text-destructive/)
      await fitsTheScreen(page)

      // Equal: neither a sign nor a colour
      await addOperation(page, {
        type: 'Дохід',
        date: '2026-12-08',
        amount: '300',
        description: 'Vyhadanyi Dodatok',
      })
      await expect(balance(page).locator('dd')).toContainText(/^0([,.]00)?\s?\S*$/)
      await expect(balance(page).locator('dd')).not.toContainText(/[+\u2212-]/)
      await expect(balance(page).locator('dd')).not.toHaveClass(
        /text-success-foreground|text-destructive/,
      )

      // Deleting an operation updates it
      await menu(page, 'Vyhadanyi Zakup', 'Видалити')
      await page.getByRole('alertdialog').getByRole('button', { name: 'Видалити' }).click()
      await expect(row(page, 'Vyhadanyi Zakup')).toHaveCount(0)
      await expect(balance(page).locator('dd')).toContainText(/^\+\s?900/)
      await expect(balance(page).locator('dd')).toHaveClass(/text-success-foreground/)
      await fitsTheScreen(page)

      // Another month has its own difference
      await pickMonth(page, false, { month: 'листопад' })
      await expect(page).toHaveURL(/month=2026-11$/)
      await expect(balance(page).locator('dd')).not.toHaveClass(
        /text-success-foreground|text-destructive/,
      )
      await expect(balance(page).locator('dd')).not.toContainText(/[+\u2212-]/)
    })

    test('picks a month and a year from the month name (REQ-03)', async ({ page }) => {
      await signedIn(page, 'picker-uk')
      await page.goto('/operations?month=2026-12')
      await addOperation(page, {
        date: '2026-12-10',
        amount: '100',
        category: 'Продукти',
        description: 'Vyhadanyi Kiosk',
      })
      // A date of another month opens that month
      await addOperation(page, {
        type: 'Дохід',
        date: '2025-03-15',
        amount: '700',
        description: 'Vyhadana Premiya',
      })
      await expect(page).toHaveURL(/month=2025-03$/)

      await page.goto('/operations?month=2026-12')
      await expect(row(page, 'Vyhadanyi Kiosk')).toHaveCount(1)
      await expect(page.getByRole('combobox', { name: 'Місяць', exact: true })).toHaveText(
        /грудень/i,
      )
      await fitsTheScreen(page)

      // The year keeps the month, then the month is chosen
      await pickMonth(page, false, { year: '2025' })
      await expect(page).toHaveURL(/month=2025-12$/)
      await expect(row(page, 'Vyhadanyi Kiosk')).toHaveCount(0)
      await pickMonth(page, false, { month: 'березень' })
      await expect(page).toHaveURL(/month=2025-03$/)
      await expect(page.getByRole('heading', { level: 2 })).toContainText(/березень 2025/i)
      await expect(row(page, 'Vyhadana Premiya')).toHaveCount(1)
      await expect(page.locator('[data-testid="total-income"]:visible')).toContainText(
        amount('700'),
      )
      await expect(balance(page).locator('dd')).toContainText(/^\+\s?700/)
      await fitsTheScreen(page)

      await pickMonth(page, false, { month: 'квітень' })
      await expect(page).toHaveURL(/month=2025-04$/)
      await expect(page.getByText('У цьому місяці операцій немає')).toBeVisible()
      await pickMonth(page, false, { month: 'лютий' })
      await expect(page).toHaveURL(/month=2025-02$/)
      await expect(page.getByRole('heading', { level: 2 })).toContainText(/лютий 2025/i)
    })

    test('does the same in English (INV-2, INV-3)', async ({ page }) => {
      await signedIn(page, 'corrections-en')
      await page.goto('/en/operations?month=2026-12')
      await page.getByRole('button', { name: 'Add an operation' }).click()
      await fitsTheScreen(page)
      await fillForm(page, { amount: '0' })
      await form(page).getByRole('button', { name: 'Save' }).click()
      await expect(form(page).getByText('Enter an amount above zero')).toBeVisible()
      await fillForm(page, {
        date: '2026-12-10',
        amount: '15.5',
        category: 'Продукти',
        description: 'Vyhadanyi Kiosk',
      })
      await form(page).getByRole('button', { name: 'Save' }).click()
      await expect(row(page, 'Vyhadanyi Kiosk')).toContainText('Продукти')

      await menu(page, 'Vyhadanyi Kiosk', 'Delete')
      await expect(page.getByRole('alertdialog')).toContainText('Delete this operation?')
      await fitsTheScreen(page)
      await page.getByRole('alertdialog').getByRole('button', { name: 'Delete' }).click()
      await expect(row(page, 'Vyhadanyi Kiosk')).toHaveCount(0)

      await page.goto('/en/categories')
      await expect(page.getByRole('heading', { name: 'Categories' })).toBeVisible()
      await addCategory(page, 'Vyhadana Kategoriya', true)
      await expect(
        page.getByRole('main').getByRole('listitem').filter({ hasText: 'Vyhadana Kategoriya' }),
      ).toHaveCount(1)
      await addCategory(page, 'vyhadana kategoriya', true)
      await expect(page.getByText('This category already exists')).toBeVisible()
      await fitsTheScreen(page)

      await page.goto('/en/imports')
      await expect(page.getByRole('heading', { name: 'Imports' })).toBeVisible()
      await expect(page.getByRole('main').getByText('There are no imports yet')).toBeVisible()
      await fitsTheScreen(page)

      await page.goto('/en/import')
      await upload(page, [SHOP])
      await page.getByRole('button', { name: 'Save operations' }).click()
      await expect(page).toHaveURL(/month=2026-11$/)
      await page.goto('/en/imports')
      await page.getByRole('main').getByRole('button', { name: 'Cancel' }).click()
      await expect(page.getByRole('alertdialog')).toContainText('Cancel this import?')
      await fitsTheScreen(page)
      await page.getByRole('alertdialog').getByRole('button', { name: 'Cancel the import' }).click()
      await expect(page.getByRole('main').getByText('There are no imports yet')).toBeVisible()
    })

    test('shows the difference and picks a month in English', async ({ page }) => {
      await signedIn(page, 'balance-en')
      await page.goto('/en/operations?month=2026-12')
      await expect(balance(page)).toContainText('Difference')
      await addOperation(
        page,
        { type: 'Income', date: '2026-12-05', amount: '1000', description: 'Vyhadana Premiya' },
        true,
      )
      await addOperation(
        page,
        { date: '2026-12-06', amount: '400', category: 'Продукти', description: 'Vyhadanyi Kiosk' },
        true,
      )
      await expect(balance(page).locator('dd')).toContainText(/^\+[^\d]*600/)
      await expect(balance(page).locator('dd')).toHaveClass(/text-success-foreground/)
      await addOperation(
        page,
        { date: '2026-12-07', amount: '900', category: 'Продукти', description: 'Vyhadanyi Zakup' },
        true,
      )
      await expect(balance(page).locator('dd')).toContainText(/^\u2212[^\d]*300/)
      await expect(balance(page).locator('dd')).toHaveClass(/text-destructive/)
      await fitsTheScreen(page)

      await addOperation(
        page,
        { type: 'Income', date: '2025-03-15', amount: '700', description: 'Vyhadana Zarplata' },
        true,
      )
      await expect(page).toHaveURL(/\/en\/operations\?month=2025-03$/)

      await page.goto('/en/operations?month=2026-12')
      await pickMonth(page, true, { year: '2025', month: 'March' })
      await expect(page).toHaveURL(/\/en\/operations\?month=2025-03$/)
      await expect(page.getByRole('heading', { name: /March 2025/ })).toBeVisible()
      await expect(row(page, 'Vyhadana Zarplata')).toHaveCount(1)
      await expect(page.locator('[data-testid="total-income"]:visible')).toContainText(
        amount('700'),
      )
      await pickMonth(page, true, { month: 'April' })
      await expect(page).toHaveURL(/month=2025-04$/)
      await pickMonth(page, true, { month: 'March' })
      await expect(page).toHaveURL(/month=2025-03$/)
      await fitsTheScreen(page)
    })
  })
}

test('shows the previous page after deleting the last operation of a page (REQ-05)', async ({
  page,
}) => {
  test.setTimeout(90_000)
  await signedIn(page, 'delete-last')
  await page.goto('/import')
  await upload(
    page,
    Array.from({ length: 26 }, (_, index): Row => ({
      ...SHOP,
      date: `${String(index + 1).padStart(2, '0')}.11.2026 08:00:00`,
      description: `Vyhadanyi Shop ${String(index + 1).padStart(2, '0')}`,
      amount: '-10.00',
    })),
  )
  await page.getByRole('button', { name: 'Зберегти операції' }).click()
  await expect(page).toHaveURL(/month=2026-11$/)

  await page.goto('/operations?month=2026-11&page=2')
  await expect(page.locator('[data-testid="page-of"]:visible')).toHaveText('Сторінка 2 з 2')
  await expect(
    page.getByRole('main').getByRole('listitem').filter({ hasText: 'Vyhadanyi' }),
  ).toHaveCount(1)

  await page.getByRole('main').getByRole('button', { name: 'Дії' }).click()
  await page.getByRole('menuitem', { name: 'Видалити' }).click()
  await page.getByRole('alertdialog').getByRole('button', { name: 'Видалити' }).click()

  await expect(page).toHaveURL(/month=2026-11$/)
  await expect(
    page.getByRole('main').getByRole('listitem').filter({ hasText: 'Vyhadanyi' }),
  ).toHaveCount(25)
  await expect(page.getByTestId('page-of')).toHaveCount(0)
})
