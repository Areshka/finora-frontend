/**
 * Sign-in, session renewal and sign-out in the browser.
 * Needs the API (`../finora-backend`: docker:deps, db:migrate, start) and `pnpm dev` or `start`
 * with the `NEXTAUTH_SECRET` from `.env`.
 */
import { existsSync } from 'fs'

import { expect, test, type BrowserContext, type Page } from '@playwright/test'
import { decode, encode, type JWT } from 'next-auth/jwt'

import { enterCode, latestMail, newEmail, PASSWORD, signUp } from '../helpers/auth'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000'
const COOKIE = 'next-auth.session-token'
// Run from the repository root, as `pnpm e2e` does
if (existsSync('.env')) process.loadEnvFile('.env')

const secret = process.env.NEXTAUTH_SECRET ?? ''

/** The web app keeps both tokens in its encrypted cookie. */
const readSession = async (context: BrowserContext): Promise<JWT> => {
  const cookie = (await context.cookies()).find(({ name }) => name === COOKIE)

  return (await decode({ token: cookie?.value, secret }))!
}

const writeSession = async (context: BrowserContext, session: JWT) => {
  const cookie = (await context.cookies()).find(({ name }) => name === COOKIE)!
  await context.addCookies([{ ...cookie, value: await encode({ token: session, secret }) }])
}

/** As if the 15 minutes of the access token had passed. */
const expireAccessToken = async (context: BrowserContext, refreshToken?: string) => {
  const session = await readSession(context)
  const data = session.accessTokenData as { exp: number }

  await writeSession(context, {
    ...session,
    accessTokenData: { ...data, exp: Math.floor(Date.now() / 1000) - 60 },
    ...(refreshToken ? { refreshToken } : {}),
  })
}

const renewStatus = async (refreshToken: unknown): Promise<number> =>
  (
    await fetch(`${API_URL}/api/v1/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    })
  ).status

const register = async (page: Page, email: string) => {
  await signUp(page, email)
  await expect(page).toHaveURL(/verify-email/)
}

const confirm = async (page: Page, email: string) => {
  await enterCode(page, (await latestMail(email)).code)
  await expect(page).toHaveURL(/\/sign-up\/success$/)
}

const signOut = async (page: Page) => {
  await page.goto('/account/my-account')
  await page.getByRole('navigation').getByRole('button', { name: 'Вийти' }).click()
  await expect(page).toHaveURL(/\/sign-in/)
}

const signIn = async (page: Page, email: string, password = PASSWORD, path = '/sign-in') => {
  await page.goto(path)
  await page.locator('input[name="email"]').fill(email)
  await page.locator('input[name="password"]').fill(password)
  await page.getByRole('button', { name: /^(Увійти|Sign in)$/ }).click()
}

const hasSession = async (page: Page) => {
  await page.goto('/account/my-account')
  await expect(page).toHaveURL(/\/account\/my-account$/)
  await expect(page.getByRole('heading', { name: 'Мій профіль' })).toBeVisible()
}

test('signs in, and sign-out ends the session on the server (REQ-11, 16)', async ({
  page,
  context,
}) => {
  const email = newEmail('return')
  await register(page, email)
  await confirm(page, email)
  await signOut(page)

  await signIn(page, email.toUpperCase())
  await expect(page).toHaveURL(/localhost:\d+\/$/)
  await hasSession(page)

  const { refreshToken } = await readSession(context)
  expect(await renewStatus(refreshToken)).toBe(200)

  await signOut(page)
  await expect.poll(() => renewStatus(refreshToken)).toBe(401)
  await page.goto('/account/my-account')
  await expect(page).toHaveURL(/\/sign-in/)
})

test('renews an expired access token without asking, and asks when it cannot (REQ-14, 15)', async ({
  page,
  context,
}) => {
  const email = newEmail('renew')
  await register(page, email)
  await confirm(page, email)

  await expireAccessToken(context)
  await hasSession(page)
  await expect
    .poll(async () => ((await readSession(context)).accessTokenData as { exp: number }).exp)
    .toBeGreaterThan(Date.now() / 1000 + 10 * 60)

  // A session the API no longer knows, as after 30 idle days
  await expireAccessToken(context, 'gone')
  await page.goto('/account/my-account')
  await expect(page).toHaveURL(/\/(session-is-over|sign-in)$/)
  await expect(page).toHaveURL(/\/sign-in$/, { timeout: 10_000 })
})

test('takes an unconfirmed person to email confirmation with a new code (D-1)', async ({
  page,
  context,
}) => {
  const email = newEmail('pending')
  await register(page, email)
  await context.clearCookies()

  await signIn(page, email)

  await expect(page).toHaveURL(/\/sign-up\/verify-email$/)
  await confirm(page, email)
})

for (const { path, title, error } of [
  { path: '/sign-in', title: /Вхід/, error: 'Неправильна ел. пошта або пароль' },
  { path: '/en/sign-in', title: /Sign In/, error: 'Wrong email or password' },
]) {
  test(`reports wrong credentials on ${path} and stays there (REQ-12, INV-2)`, async ({ page }) => {
    await signIn(page, newEmail('nobody'), PASSWORD, path)

    await expect(page.getByText(error)).toBeVisible()
    await expect(page).toHaveURL(new RegExp(`${path}$`))
    await expect(page).toHaveTitle(title)
  })
}
