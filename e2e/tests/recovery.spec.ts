/**
 * Recovery of a forgotten password in the browser.
 * Needs the same as `sign-in.spec.ts`.
 */
import { expect, test, type Page } from '@playwright/test'

import {
  confirm,
  enterCode,
  expireAccessToken,
  hasSession,
  latestMail,
  newEmail,
  register,
  signIn,
  signOut,
} from '../helpers/auth'

const NEW_PASSWORD = 'An0therSecretPass'

const askForCode = async (page: Page, email: string) => {
  await page.locator('input[name="email"]').fill(email)
  await page.getByRole('button', { name: /^(Надіслати|Submit)$/ }).click()
  await expect(page).toHaveURL(/\/forgot-password\/verify-code\?email=/)
}

const setPassword = async (page: Page, password: string) => {
  await expect(page).toHaveURL(/\/reset-password$/)
  const passwords = page.locator('input[type="password"]')
  await passwords.nth(0).fill(password)
  await passwords.nth(1).fill(password)
  await page.getByRole('button', { name: /^(Надіслати|Submit)$/ }).click()
}

test('sets a new password with an emailed code, and signs out the other browser (REQ-18, 19, 20)', async ({
  page,
  browser,
}) => {
  const email = newEmail('forgot')
  await register(page, email)
  await confirm(page, email)
  await signOut(page)

  const otherContext = await browser.newContext()
  const other = await otherContext.newPage()
  await signIn(other, email)
  await expect(other).toHaveURL(/localhost:\d+\/dashboard$/)
  await hasSession(other)

  await page.goto('/sign-in')
  await page.getByRole('link', { name: 'Забули пароль?' }).click()
  await expect(page).toHaveTitle(/Відновлення пароля/)
  await askForCode(page, email)
  const { code } = await latestMail(email, 'Відновлення пароля Finora')

  await enterCode(page, code === '111111' ? '222222' : '111111')
  await expect(page.getByText('Код неправильний або вже не діє')).toBeVisible()
  await enterCode(page, code)

  await setPassword(page, NEW_PASSWORD)
  await expect(page).toHaveURL(/\/reset-password\/success$/)
  // The token never was in the address, and is gone from the tab
  expect(await page.evaluate(() => sessionStorage.getItem('password-reset'))).toBeNull()

  // The other browser is asked to sign in at its next renewal
  await expireAccessToken(otherContext)
  await other.goto('/account/my-account')
  await expect(other).toHaveURL(/\/sign-in$/, { timeout: 10_000 })
  await otherContext.close()

  await page.getByRole('button', { name: 'Увійти' }).click()
  await expect(page).toHaveURL(/\/sign-in$/)
  await signIn(page, email)
  await expect(page.getByText('Неправильна ел. пошта або пароль')).toBeVisible()
  await signIn(page, email, NEW_PASSWORD)
  await expect(page).toHaveURL(/localhost:\d+\/dashboard$/)
  await hasSession(page)
})

test('speaks English, and answers an unknown email like any other (REQ-17, INV-2)', async ({
  page,
}) => {
  await page.goto('/en/forgot-password')
  await expect(page).toHaveTitle(/Forgot Password/)
  await askForCode(page, newEmail('forgot-nobody'))

  await expect(page).toHaveTitle(/Check Your Email/)
  await expect(page.getByText('If an account uses this email')).toBeVisible()
  await enterCode(page, '123456')
  await expect(page.getByText('The code is wrong or no longer valid')).toBeVisible()
})

test('sends the English email and finishes in English (INV-2)', async ({ page, context }) => {
  const email = newEmail('forgot-en')
  await register(page, email)
  await confirm(page, email)
  await context.clearCookies()

  await page.goto('/en/forgot-password')
  await askForCode(page, email)
  await enterCode(page, (await latestMail(email, 'Reset your Finora password')).code)

  await expect(page).toHaveTitle(/Reset Password/)
  await setPassword(page, NEW_PASSWORD)
  await expect(page.getByText('Your password has been changed successfully!')).toBeVisible()
  await expect(page).toHaveTitle(/Password Changed/)
})

test('returns to the request when there is no confirmed code, or it has expired (REQ-19)', async ({
  page,
}) => {
  await page.goto('/reset-password')
  await expect(page).toHaveURL(/\/forgot-password$/)

  await page.evaluate(() =>
    sessionStorage.setItem(
      'password-reset',
      JSON.stringify({ email: 'nobody@example.com', token: 'gone' }),
    ),
  )
  await page.goto('/reset-password')
  await setPassword(page, NEW_PASSWORD)

  await expect(page).toHaveURL(/\/forgot-password$/)
  await expect(
    page.getByText('Час на зміну пароля минув. Запросіть новий код').first(),
  ).toBeVisible()
})
