/**
 * Sign-in with Google in the browser, against the fake Google of `helpers/fake-google.ts`.
 * Needs the same as `sign-in.spec.ts`, and the web app and the API started with
 * `GOOGLE_ISSUER=http://localhost:8026` and any client ID and secret.
 */
import { expect, test, type Page } from '@playwright/test'

import {
  confirm,
  enterCode,
  hasSession,
  latestMail,
  newEmail,
  PASSWORD,
  register,
  signIn,
  signOut,
} from '../helpers/auth'
import { fakeGoogleIssuer } from '../helpers/google-setup'

const MAILPIT_URL = process.env.MAILPIT_URL ?? 'http://localhost:8025'
const BUTTON = /^(Продовжити з Google|Continue with Google)$/
// A signed-in person is taken from the home page to the dashboard
const HOME = /localhost:\d+\/dashboard$/

test.skip(!fakeGoogleIssuer(), 'GOOGLE_ISSUER in .env does not point at a fake Google')

type Answer = 'allow' | 'unverified' | 'cancel'

const consent = async (google: Page, email: string, answer: Answer) => {
  await expect(google).toHaveTitle('Fake Google')

  if (answer !== 'cancel') await google.getByLabel('Email').fill(email)
  if (answer === 'unverified') await google.getByLabel('Unverified').check()
  await google.getByRole('button', { name: answer === 'cancel' ? 'Cancel' : 'Continue' }).click()
}

const openGoogle = async (page: Page): Promise<Page> => {
  const opened = page.waitForEvent('popup')
  await page.getByRole('button', { name: BUTTON }).click()

  return opened
}

/** Answers in the window that opens, and waits until it has handed back and closed. */
const answerGoogle = async (page: Page, email: string, answer: Answer) => {
  const google = await openGoogle(page)
  const closed = google.waitForEvent('close')
  await consent(google, email, answer)
  await closed
}

const withGoogle = async (page: Page, email: string, path = '/sign-in') => {
  await page.goto(path)
  await answerGoogle(page, email, 'allow')
}

const acceptTerms = async (page: Page) => {
  await page.getByRole('checkbox').click()
  await page.getByRole('button', { name: /^(Створити акаунт|Create Account)$/ }).click()
  await expect(page).toHaveURL(/\/sign-up\/success$/)
}

const mailCount = async (email: string): Promise<number> => {
  const query = encodeURIComponent(`to:"${email}"`)
  const list = (await (await fetch(`${MAILPIT_URL}/api/v1/search?query=${query}`)).json()) as {
    messages: unknown[]
  }

  return list.messages.length
}

const isSignedOut = async (page: Page) => {
  await page.goto('/account/my-account')
  await expect(page).toHaveURL(/\/sign-in$/)
}

test('offers Google on the sign-in and sign-up pages (REQ-21)', async ({ page }) => {
  for (const [path, name] of [
    ['/sign-in', 'Продовжити з Google'],
    ['/sign-up', 'Продовжити з Google'],
    ['/en/sign-in', 'Continue with Google'],
    ['/en/sign-up', 'Continue with Google'],
  ] as const) {
    await page.goto(path)
    await expect(page.getByRole('button', { name })).toBeVisible()
  }
})

test('creates an account after the terms, without a code, and signs in again (REQ-25, 26)', async ({
  page,
}) => {
  const email = newEmail('google-new')

  await withGoogle(page, email)

  await expect(page).toHaveURL(/\/sign-up\/google$/)
  await expect(page.getByText(email)).toBeVisible()
  // Nothing is created before the box is checked
  await page.getByRole('button', { name: 'Створити акаунт' }).click()
  await expect(page.getByText('Потрібно прийняти умови користування')).toBeVisible()

  await acceptTerms(page)
  await page.getByRole('link', { name: 'Мої контактні дані' }).click()
  await expect(page).toHaveURL(/\/account\/my-account$/)
  await hasSession(page)
  expect(await mailCount(email)).toBe(0)
  expect(await page.evaluate(() => document.cookie)).not.toContain('google-sign-up')

  await signOut(page)
  await withGoogle(page, email)
  await expect(page).toHaveURL(HOME)
  await hasSession(page)
})

test('takes no sign-up from an address (REQ-25)', async ({ page }) => {
  await page.goto('/sign-up/google#ticket=made-up&email=someone%40example.com')

  await expect(page).toHaveURL(/\/sign-up$/)
})

test('leaves no account when the terms are not accepted (REQ-25)', async ({ page }) => {
  const email = newEmail('google-leaver')
  await withGoogle(page, email, '/sign-up')
  await expect(page).toHaveURL(/\/sign-up\/google$/)

  await page.goto('/')
  await isSignedOut(page)

  // The address is still free: an account for it can be registered
  await register(page, email)
})

test('refuses a sign-up that has expired, and starts over (REQ-25)', async ({
  page,
  context,
  baseURL,
}) => {
  const value = encodeURIComponent(
    JSON.stringify({ ticket: 'made-up', email: 'someone@example.com' }),
  )
  await context.addCookies([{ name: 'google-sign-up', value, url: baseURL! }])
  await page.goto('/sign-up/google')

  await page.getByRole('checkbox').click()
  await page.getByRole('button', { name: 'Створити акаунт' }).click()

  await expect(page.getByText('Час на реєстрацію минув', { exact: false }).first()).toBeVisible()
  await expect(page).toHaveURL(/\/sign-up$/)
})

test('opens an existing account with the same email (REQ-22)', async ({ page }) => {
  const email = newEmail('google-existing')
  await register(page, email)
  await confirm(page, email)
  await signOut(page)

  await withGoogle(page, email)

  await expect(page).toHaveURL(HOME)
  await hasSession(page)
  await signOut(page)
  await signIn(page, email)
  await expect(page).toHaveURL(HOME)
})

test('lets a Google account set a password through recovery (REQ-27)', async ({ page }) => {
  const email = newEmail('google-recovery')
  await withGoogle(page, email)
  await acceptTerms(page)
  await signOut(page)

  await page.goto('/forgot-password')
  await page.locator('input[name="email"]').fill(email)
  await page.getByRole('button', { name: 'Надіслати' }).click()
  await enterCode(page, (await latestMail(email, 'Відновлення пароля Finora')).code)
  await expect(page).toHaveURL(/\/reset-password$/)
  const passwords = page.locator('input[type="password"]')
  await passwords.nth(0).fill(PASSWORD)
  await passwords.nth(1).fill(PASSWORD)
  await page.getByRole('button', { name: 'Надіслати' }).click()
  await expect(page).toHaveURL(/\/reset-password\/success$/)

  await signIn(page, email)
  await expect(page).toHaveURL(HOME)
  await hasSession(page)
})

test('signs nobody in after a cancel or an unverified email (REQ-28)', async ({ page }) => {
  const message = 'Вхід через Google не завершено. Ви не увійшли.'

  for (const answer of ['cancel', 'unverified'] as const) {
    await page.goto('/sign-in')
    await answerGoogle(page, newEmail(`google-${answer}`), answer)

    await expect(page).toHaveURL(/\/sign-in\?/)
    await expect(page.getByText(message)).toBeVisible()
    await isSignedOut(page)
  }
})

test('works again after the Google window is closed', async ({ page }) => {
  await page.goto('/sign-in')
  const google = await openGoogle(page)
  await expect(google).toHaveTitle('Fake Google')
  await expect(page.getByRole('button', { name: BUTTON })).toBeDisabled()

  await google.close()

  await expect(page.getByRole('button', { name: BUTTON })).toBeEnabled()
  await expect(page).toHaveURL(/\/sign-in$/)
})

test('goes to Google in the same tab when the window is blocked', async ({ page }) => {
  await page.addInitScript(() => (window.open = () => null))
  const email = newEmail('google-blocked')
  // Two first requests for the session may each set their own CSRF cookie, and a click
  // between their answers is turned away
  await page.goto('/sign-in', { waitUntil: 'networkidle' })

  await page.getByRole('button', { name: BUTTON }).click()
  await consent(page, email, 'allow')

  await expect(page).toHaveURL(/\/sign-up\/google$/)
})

test('keeps the English language through Google (INV-2)', async ({ page }) => {
  await page.goto('/en/sign-in')
  await answerGoogle(page, '', 'cancel')
  await expect(page).toHaveURL(/\/en\/sign-in\?/)
  await expect(
    page.getByText('Google sign-in was not completed. Nobody is signed in.'),
  ).toBeVisible()

  const email = newEmail('google-english')
  await withGoogle(page, email, '/en/sign-up')
  await expect(page).toHaveURL(/\/en\/sign-up\/google$/)
  await expect(
    page.getByText(`You are creating an account for ${email}`, { exact: false }),
  ).toBeVisible()
  await page.getByRole('button', { name: 'Create Account' }).click()
  await expect(page.getByText('You must accept terms and conditions')).toBeVisible()

  await page.getByRole('checkbox').click()
  await page.getByRole('button', { name: 'Create Account' }).click()
  await expect(page).toHaveURL(/\/en\/sign-up\/success$/)
})
