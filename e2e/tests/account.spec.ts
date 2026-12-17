/**
 * "My profile": name, phone, password and deleting the account (REQ-01 to REQ-06, INV-2, INV-3).
 * Needs the same as `sign-in.spec.ts`; the Google case also needs the fake Google
 * (`GOOGLE_ISSUER=http://localhost:8026` for the web app and the API).
 */
import { expect, test, type Page } from '@playwright/test'

import { confirm, hasSession, newEmail, PASSWORD, register, signIn, signOut } from '../helpers/auth'
import { fakeGoogleIssuer } from '../helpers/google-setup'

const PROFILE = '/account/my-account'
const HOME = /localhost:\d+\/$/
// A signed-in person is taken from the home page to the dashboard
const DASHBOARD = /localhost:\d+\/dashboard$/
const NEW_PASSWORD = 'An0therSecret'

// While a page is streamed in, a hidden copy of it waits outside `main`
const content = (page: Page) => page.getByRole('main')

const firstName = (page: Page) => content(page).locator('input[name="firstName"]')
const lastName = (page: Page) => content(page).locator('input[name="lastName"]')
const phone = (page: Page) => content(page).locator('input[type="tel"]')
const current = (page: Page) => content(page).locator('input[name="currentPassword"]')
const next = (page: Page) => content(page).locator('input[name="newPassword"]')
const again = (page: Page) => content(page).locator('input[name="confirmPassword"]')

const noHorizontalScroll = async (page: Page) =>
  expect
    .poll(() =>
      page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    )
    .toBeLessThanOrEqual(0)

/** A confirmed account that is signed in. */
const account = async (page: Page, name: string) => {
  const email = newEmail(name)
  await register(page, email)
  await confirm(page, email)
  await page.goto(PROFILE)
  await expect(firstName(page)).toBeVisible()

  return email
}

const save = (page: Page, form: string) =>
  content(page)
    .locator('form', { has: page.locator(form) })
    .getByRole('button', { name: 'Зберегти' })
    .click()

test('takes a guest to sign-in (REQ-01)', async ({ page }) => {
  await page.goto(PROFILE)

  await expect(page).toHaveURL(/\/sign-in$/)
})

test('shows the data, saves the name and the phone, clears the phone (REQ-01, 02, 03)', async ({
  page,
}) => {
  const email = await account(page, 'profile')

  // The email: disabled, never sent
  const emailField = content(page).locator('input[name="email"]')
  await expect(emailField).toHaveValue(email)
  await expect(emailField).toBeDisabled()
  await expect(content(page).getByText('Ел. пошту змінити не можна.')).toBeVisible()

  await firstName(page).fill('Олена')
  await lastName(page).fill('Шевченко')
  await phone(page).fill('+380501234567')
  const request = page.waitForRequest((req) => req.method() === 'PATCH')
  await save(page, 'input[name="firstName"]')
  // One request with the three fields, and no email
  expect(JSON.parse((await request).postData() ?? '{}')).toEqual({
    firstName: 'Олена',
    lastName: 'Шевченко',
    phoneNumber: '+380501234567',
  })
  await expect(page.getByText('Особисті дані оновлено')).toBeVisible()

  await page.reload()
  await expect(firstName(page)).toHaveValue('Олена')
  await expect(lastName(page)).toHaveValue('Шевченко')
  await expect(phone(page)).toHaveValue(/380 50 123 4567/)

  // An empty value clears
  await phone(page).fill('')
  const clear = page.waitForRequest((req) => req.method() === 'PATCH')
  await save(page, 'input[type="tel"]')
  expect(JSON.parse((await clear).postData() ?? '{}')).toEqual({
    firstName: 'Олена',
    lastName: 'Шевченко',
    phoneNumber: null,
  })
  await expect(page.getByText('Особисті дані оновлено')).toBeVisible()
  await page.reload()
  await expect(phone(page)).toHaveValue('')
})

test('refuses a bad phone and a name over 100 characters next to the field (REQ-02)', async ({
  page,
}) => {
  await account(page, 'invalid')

  await phone(page).fill('0501234567')
  await save(page, 'input[type="tel"]')
  await expect(
    page.getByText(/Введіть коректний номер телефону|Некоректний номер телефону/),
  ).toBeVisible()

  await firstName(page).fill('а'.repeat(101))
  await save(page, 'input[name="firstName"]')
  await expect(page.getByText('Не більше 100 символів')).toBeVisible()

  await page.reload()
  await expect(firstName(page)).toHaveValue('')
})

test('changes the password, and keeps it when the current one is wrong (REQ-04)', async ({
  page,
  context,
}) => {
  const email = await account(page, 'password')

  await current(page).fill('Wr0ngPassword')
  await next(page).fill(NEW_PASSWORD)
  await again(page).fill(NEW_PASSWORD)
  await save(page, 'input[name="newPassword"]')
  await expect(page.getByText('Неправильний поточний пароль')).toBeVisible()

  await current(page).fill(PASSWORD)
  await again(page).fill('Different1Pass')
  await save(page, 'input[name="newPassword"]')
  await expect(page.getByText('Паролі не збігаються')).toBeVisible()

  await again(page).fill(NEW_PASSWORD)
  await save(page, 'input[name="newPassword"]')
  await expect(page.getByText('Пароль оновлено')).toBeVisible()
  await expect(current(page)).toHaveValue('')

  // The sign-out button is in the menu of a wide screen only
  await context.clearCookies()
  await signIn(page, email, PASSWORD)
  await expect(page.getByText('Неправильна ел. пошта або пароль')).toBeVisible()
  await signIn(page, email, NEW_PASSWORD)
  await expect(page).toHaveURL(DASHBOARD)
  await hasSession(page)
})

test.describe('an account made with Google', () => {
  test.skip(!fakeGoogleIssuer(), 'GOOGLE_ISSUER in .env does not point at a fake Google')

  test('sets a password without the current one (REQ-05)', async ({ page, context }) => {
    const email = newEmail('google-password')

    await page.goto('/sign-in')
    const opened = page.waitForEvent('popup')
    await page.getByRole('button', { name: /^Продовжити з Google$/ }).click()
    const google = await opened
    const closed = google.waitForEvent('close')
    await expect(google).toHaveTitle('Fake Google')
    await google.getByLabel('Email').fill(email)
    await google.getByRole('button', { name: 'Continue' }).click()
    await closed
    await expect(page).toHaveURL(/\/sign-up\/google$/)
    await page.getByRole('checkbox').click()
    await page.getByRole('button', { name: /^Створити акаунт$/ }).click()
    await expect(page).toHaveURL(/\/sign-up\/success$/)

    await page.goto(PROFILE)
    await expect(
      content(page).getByText('Акаунт створено через Google', { exact: true }),
    ).toBeVisible()
    await expect(content(page).getByRole('heading', { name: 'Задати пароль' })).toBeVisible()
    await expect(current(page)).toHaveCount(0)

    await next(page).fill(NEW_PASSWORD)
    await again(page).fill(NEW_PASSWORD)
    await save(page, 'input[name="newPassword"]')
    await expect(page.getByText('Пароль задано')).toBeVisible()

    // The block is now the usual one
    await expect(content(page).getByRole('heading', { name: 'Зміна пароля' })).toBeVisible()
    await expect(current(page)).toBeVisible()

    await context.clearCookies()
    await signIn(page, email, NEW_PASSWORD)
    await expect(page).toHaveURL(DASHBOARD)
    await hasSession(page)
  })
})

test('deletes the account only with the word and the password, and the email signs up anew (REQ-06)', async ({
  page,
}) => {
  const email = await account(page, 'delete')
  await firstName(page).fill('Олена')
  await save(page, 'input[name="firstName"]')
  await expect(page.getByText('Особисті дані оновлено')).toBeVisible()

  await page.getByRole('button', { name: 'Видалити акаунт' }).click()
  const dialog = page.getByRole('alertdialog')
  const remove = dialog.getByRole('button', { name: 'Видалити акаунт' })
  await expect(remove).toBeDisabled()

  await dialog.locator('input[name="confirmation"]').fill('видали')
  await expect(remove).toBeDisabled()
  await dialog.locator('input[name="confirmation"]').fill('  Видалити ')
  await expect(remove).toBeEnabled()

  // A wrong password: refused, the account stays
  await dialog.locator('input[name="currentPassword"]').fill('Wr0ngPassword')
  await remove.click()
  await expect(dialog.getByText('Неправильний поточний пароль')).toBeVisible()
  await expect(dialog).toBeVisible()

  await dialog.locator('input[name="currentPassword"]').fill(PASSWORD)
  await remove.click()
  await expect(page).toHaveURL(HOME)

  await page.goto(PROFILE)
  await expect(page).toHaveURL(/\/sign-in$/)
  await signIn(page, email)
  await expect(page.getByText('Неправильна ел. пошта або пароль')).toBeVisible()

  // The same email signs up as a new, empty account
  await register(page, email)
  await confirm(page, email)
  await page.goto(PROFILE)
  await expect(firstName(page)).toHaveValue('')
})

test('is translated and has no horizontal scroll on a phone (INV-2, INV-3)', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  const email = newEmail('phone')
  await register(page, email)
  await confirm(page, email)

  await page.goto(`/en${PROFILE}`)
  await expect(content(page).getByRole('heading', { name: 'My Account' })).toBeVisible()
  await expect(content(page).getByText('The email cannot be changed.')).toBeVisible()
  await expect(content(page).getByRole('heading', { name: 'Change Password' })).toBeVisible()
  await noHorizontalScroll(page)

  await page.getByRole('button', { name: 'Delete Account' }).click()
  const dialog = page.getByRole('alertdialog')
  await expect(dialog.getByText('Type DELETE to confirm')).toBeVisible()
  await noHorizontalScroll(page)
  // Once the opening animation is over
  await expect
    .poll(async () => {
      const box = await dialog.boundingBox()
      return box!.x >= 0 && box!.x + box!.width <= 375
    })
    .toBe(true)

  await dialog.locator('input[name="confirmation"]').fill('delete')
  await expect(dialog.getByRole('button', { name: 'Delete Account' })).toBeEnabled()
})

test('switches the theme and the language, and counts what the account holds', async ({ page }) => {
  await account(page, 'preferences')

  await expect(content(page).getByText('Імпортовані операції')).toBeVisible()

  await content(page).locator('#account-theme').click()
  await page.getByRole('option', { name: 'Темна' }).click()
  await expect(page.locator('html')).toHaveClass(/dark/)
  await page.reload()
  await expect(page.locator('html')).toHaveClass(/dark/)

  await page.getByRole('main').getByRole('combobox').filter({ hasText: 'Українська' }).click()
  await page.getByRole('option', { name: 'Англійська' }).click()
  await expect(page).toHaveURL(/\/en\/account\/my-account$/)
  await expect(content(page).getByRole('heading', { name: 'My Account' })).toBeVisible()
})
