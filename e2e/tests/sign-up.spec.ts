/**
 * Sign-up and email confirmation in the browser.
 * Needs the API (`../finora-backend`: docker:deps, db:migrate, start) and `pnpm dev` or `start`.
 */
import { expect, test, type Page } from '@playwright/test'

const MAILPIT_URL = process.env.MAILPIT_URL ?? 'http://localhost:8025'
const PASSWORD = 'Sup3rSecretPass'

const newEmail = (name: string) => `e2e-${name}-${Date.now().toString(36)}@example.com`

interface Mail {
  subject: string
  code: string
}

const latestMail = async (email: string): Promise<Mail> => {
  const query = encodeURIComponent(`to:"${email}"`)
  let id = ''

  await expect
    .poll(async () => {
      const list = (await (await fetch(`${MAILPIT_URL}/api/v1/search?query=${query}`)).json()) as {
        messages: { ID: string }[]
      }
      id = list.messages[0]?.ID ?? ''
      return id
    })
    .not.toBe('')

  const message = (await (await fetch(`${MAILPIT_URL}/api/v1/message/${id}`)).json()) as {
    Subject: string
    Text: string
  }

  return { subject: message.Subject, code: /\b\d{6}\b/.exec(message.Text)?.[0] ?? '' }
}

const signUp = async (page: Page, email: string, path = '/sign-up') => {
  await page.goto(path)
  await page.locator('input[name="email"]').fill(email)
  const passwords = page.locator('input[type="password"]')
  await passwords.nth(0).fill(PASSWORD)
  await passwords.nth(1).fill(PASSWORD)
  await page.getByRole('checkbox').click()
  await page.getByRole('button', { name: /Створити акаунт|Create Account/ }).click()
}

const enterCode = async (page: Page, code: string) => {
  const input = page.locator('input[data-input-otp]')
  // The OTP field keeps a slot selected, so clear it before typing another code
  await input.fill('')
  await input.fill(code)
  await page.getByRole('button', { name: /Підтвердити|Verify/ }).click()
}

test('signs up without a phone, confirms the email and opens the app (REQ-01, 02, 04, 05)', async ({
  page,
}) => {
  const email = newEmail('journey')
  await signUp(page, email)

  await expect(page).toHaveURL(/\/sign-up\/verify-email$/)
  const { code } = await latestMail(email)
  expect(code).toMatch(/^\d{6}$/)

  for (const path of ['/account/my-account', '/sign-in', '/sign-up']) {
    await page.goto(path)
    await expect(page).toHaveURL(/\/sign-up\/verify-email$/)
  }

  await enterCode(page, code === '111111' ? '222222' : '111111')
  await expect(page.getByText('Код неправильний або вже не діє')).toBeVisible()

  await enterCode(page, code)
  await expect(page).toHaveURL(/\/sign-up\/success$/)

  await page.goto('/account/my-account')
  await expect(page).toHaveURL(/\/account\/my-account$/)
  await expect(page.getByRole('heading', { name: 'Мій профіль' })).toBeVisible()
})

test('says that the email is already registered (REQ-03)', async ({ page, browser }) => {
  const email = newEmail('taken')
  await signUp(page, email)
  await expect(page).toHaveURL(/verify-email/)

  const other = await (await browser.newContext()).newPage()
  await signUp(other, email)
  await expect(other.getByText('Ця ел. пошта вже зареєстрована')).toBeVisible()
  await expect(other).toHaveURL(/\/sign-up$/)
})

for (const { path, link, heading, section } of [
  {
    path: '/sign-up',
    link: 'умови користування',
    heading: 'Умови користування',
    section: 'Які дані ми зберігаємо',
  },
  {
    path: '/en/sign-up',
    link: 'Terms and Conditions',
    heading: 'Terms and Conditions',
    section: 'What we keep',
  },
]) {
  test(`opens the terms from the consent link on ${path} (REQ-06)`, async ({ page }) => {
    await page.goto(path)
    await page.locator('input[name="email"]').fill('kept@example.com')

    const popup = page.waitForEvent('popup')
    await page.getByRole('link', { name: link }).click()
    const terms = await popup

    await expect(terms.getByRole('heading', { name: heading, level: 1 })).toBeVisible()
    await expect(terms.getByRole('heading', { name: section })).toBeVisible()
    await expect(terms).toHaveTitle(new RegExp(heading))
    await expect(page.locator('input[name="email"]')).toHaveValue('kept@example.com')
  })
}

test('keeps every step and the email in the screen language (INV-2)', async ({ page }) => {
  // Ukrainian by default
  await page.goto('/sign-up')
  await expect(page).toHaveTitle(/Реєстрація/)
  await page.getByRole('button', { name: 'Створити акаунт' }).click()
  await expect(page.getByText('Потрібно прийняти умови користування')).toBeVisible()

  const email = newEmail('english')
  await page.goto('/en/sign-up')
  await expect(page).toHaveTitle(/Sign Up/)
  await page.locator('input[name="phoneNumber"]').click()
  await page.getByRole('button', { name: 'Create Account' }).click()
  await expect(page.getByText('You must accept terms and conditions')).toBeVisible()

  await signUp(page, email, '/en/sign-up')
  await expect(page.getByRole('heading', { name: 'Check Your Email' })).toBeVisible()
  const { subject, code } = await latestMail(email)
  expect(subject).toBe('Your Finora confirmation code')

  await page.getByRole('button', { name: 'Click to Resend' }).click()
  await expect(
    page.getByText('A new code is sent at most once a minute. Please check your email.').first(),
  ).toBeVisible()

  await enterCode(page, code === '111111' ? '222222' : '111111')
  await expect(page.getByText('The code is wrong or no longer valid')).toBeVisible()

  await enterCode(page, code)
  await expect(page.getByRole('heading', { name: 'Congratulations' })).toBeVisible()
})
