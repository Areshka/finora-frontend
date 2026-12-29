/**
 * Accounts for the browser tests, made through the API, or through the screens where the screens
 * are what is tested. Emails are read from Mailpit.
 */
import { randomUUID } from 'crypto'
import { existsSync } from 'fs'

import { expect, type BrowserContext, type Locator, type Page } from '@playwright/test'
import { decode, encode, type JWT } from 'next-auth/jwt'

const MAILPIT_URL = process.env.MAILPIT_URL ?? 'http://localhost:8025'
export const PASSWORD = 'Sup3rSecretPass'

// The random part keeps apart tests that start in the same millisecond
export const newEmail = (name: string) =>
  `e2e-${name}-${Date.now().toString(36)}-${randomUUID().slice(0, 8)}@example.com`

interface Mail {
  subject: string
  code: string
}

/** The newest email to the address, waiting for one with this subject when given. */
export const latestMail = async (email: string, subject?: string): Promise<Mail> => {
  const search = subject ? `to:"${email}" subject:"${subject}"` : `to:"${email}"`
  const query = encodeURIComponent(search)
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

/**
 * Opens a form that signs in. Two first requests for the session may each set their own CSRF
 * cookie, and a form sent between their answers is turned away, so wait for both.
 */
const openForm = (page: Page, path: string) => page.goto(path, { waitUntil: 'networkidle' })

export const signUp = async (page: Page, email: string, path = '/sign-up') => {
  await openForm(page, path)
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

const COOKIE = 'next-auth.session-token'
// Run from the repository root, as `pnpm e2e` does
if (existsSync('.env')) process.loadEnvFile('.env')

const secret = process.env.NEXTAUTH_SECRET ?? ''
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000'

interface Tokens {
  accessToken: string
  refreshToken: string
}

const callAuth = async (path: string, body: object, accessToken?: string): Promise<Tokens> => {
  const response = await fetch(`${API_URL}/api/v1/auth/${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    body: JSON.stringify(body),
  })
  expect(response.ok, `${path}: ${response.status}`).toBe(true)

  return (await response.json()) as Tokens
}

/** A new account with `PASSWORD`, made without opening a screen. No browser is signed in. */
export const createAccount = async (email: string, { confirmed = true } = {}) => {
  const tokens = await callAuth('sign-up', {
    email,
    password: PASSWORD,
    confirmPassword: PASSWORD,
    terms: true,
  })
  if (!confirmed) return tokens

  return callAuth('verify-email', { code: (await latestMail(email)).code }, tokens.accessToken)
}

/** Creates an account and signs the browser in to it, the way the web app does after sign-up. */
export const signedIn = async (page: Page, name: string, options?: { confirmed?: boolean }) => {
  const email = newEmail(name)
  const { accessToken, refreshToken } = await createAccount(email, options)
  // The request context of the browser, so the cookie of the session lands in the browser
  const { request } = page.context()
  const { csrfToken } = (await (await request.get('/api/auth/csrf')).json()) as {
    csrfToken: string
  }
  await request.post('/api/auth/callback/credentials', {
    form: { csrfToken, token: accessToken, refreshToken, json: 'true' },
  })

  return email
}

/** The web app keeps both tokens in its encrypted cookie. */
export const readSession = async (context: BrowserContext): Promise<JWT> => {
  const cookie = (await context.cookies()).find(({ name }) => name === COOKIE)

  return (await decode({ token: cookie?.value, secret }))!
}

const writeSession = async (context: BrowserContext, session: JWT) => {
  const cookie = (await context.cookies()).find(({ name }) => name === COOKIE)!
  await context.addCookies([{ ...cookie, value: await encode({ token: session, secret }) }])
}

/** As if the 15 minutes of the access token had passed. */
export const expireAccessToken = async (context: BrowserContext, refreshToken?: string) => {
  const session = await readSession(context)
  const data = session.accessTokenData as { exp: number }

  await writeSession(context, {
    ...session,
    accessTokenData: { ...data, exp: Math.floor(Date.now() / 1000) - 60 },
    ...(refreshToken ? { refreshToken } : {}),
  })
}

export const register = async (page: Page, email: string) => {
  await signUp(page, email)
  await expect(page).toHaveURL(/verify-email/)
}

export const confirm = async (page: Page, email: string) => {
  await enterCode(page, (await latestMail(email)).code)
  await expect(page).toHaveURL(/\/sign-up\/success$/)
}

/** Where the header keeps its links and actions: the bar, or the menu of a narrow screen. */
export const headerActions = async (page: Page): Promise<Locator> => {
  // The `md` breakpoint of the header
  if ((page.viewportSize()?.width ?? 0) >= 768) return page.getByRole('banner')

  const menu = page.getByRole('dialog')
  // A click before the page is interactive does nothing, so try until the menu is there
  await expect(async () => {
    if (!(await menu.isVisible())) {
      await page.getByRole('button', { name: /^(Відкрити меню|Open menu)$/ }).click()
    }
    await expect(menu).toBeVisible({ timeout: 1000 })
  }).toPass()

  return menu
}

export const signOut = async (page: Page) => {
  await page.goto('/account/my-account')
  await (await headerActions(page)).getByRole('button', { name: 'Вийти' }).click()
  await expect(page).toHaveURL(/\/sign-in/)
}

export const signIn = async (page: Page, email: string, password = PASSWORD, path = '/sign-in') => {
  await openForm(page, path)
  await page.locator('input[name="email"]').fill(email)
  await page.locator('input[name="password"]').fill(password)
  await page.getByRole('button', { name: /^(Увійти|Sign in)$/ }).click()
}

export const hasSession = async (page: Page) => {
  await page.goto('/account/my-account')
  await expect(page).toHaveURL(/\/account\/my-account$/)
  await expect(page.getByRole('heading', { name: 'Мій профіль' })).toBeVisible()
}
