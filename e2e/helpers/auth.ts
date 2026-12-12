/** Accounts for the browser tests, made through the screens. Emails are read from Mailpit. */
import { expect, type Page } from '@playwright/test'

const MAILPIT_URL = process.env.MAILPIT_URL ?? 'http://localhost:8025'
export const PASSWORD = 'Sup3rSecretPass'

export const newEmail = (name: string) => `e2e-${name}-${Date.now().toString(36)}@example.com`

interface Mail {
  subject: string
  code: string
}

export const latestMail = async (email: string): Promise<Mail> => {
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

export const signUp = async (page: Page, email: string, path = '/sign-up') => {
  await page.goto(path)
  await page.locator('input[name="email"]').fill(email)
  const passwords = page.locator('input[type="password"]')
  await passwords.nth(0).fill(PASSWORD)
  await passwords.nth(1).fill(PASSWORD)
  await page.getByRole('checkbox').click()
  await page.getByRole('button', { name: /Створити акаунт|Create Account/ }).click()
}

export const enterCode = async (page: Page, code: string) => {
  const input = page.locator('input[data-input-otp]')
  // The OTP field keeps a slot selected, so clear it before typing another code
  await input.fill('')
  await input.fill(code)
  await page.getByRole('button', { name: /Підтвердити|Verify/ }).click()
}
