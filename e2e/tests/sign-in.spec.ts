/**
 * Sign-in, session renewal and sign-out in the browser.
 * Needs the API (`../finora-backend`: docker:deps, db:migrate, start) and `pnpm dev` or `start`
 * with the `NEXTAUTH_SECRET` from `.env`.
 */
import { expect, test } from '@playwright/test'

import {
  confirm,
  expireAccessToken,
  hasSession,
  newEmail,
  PASSWORD,
  readSession,
  register,
  signIn,
  signOut,
} from '../helpers/auth'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000'

const renewStatus = async (refreshToken: unknown): Promise<number> =>
  (
    await fetch(`${API_URL}/api/v1/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    })
  ).status

test('signs in, and sign-out ends the session on the server (REQ-11, 16)', async ({
  page,
  context,
}) => {
  const email = newEmail('return')
  await register(page, email)
  await confirm(page, email)
  await signOut(page)

  await signIn(page, email.toUpperCase())
  await expect(page).toHaveURL(/localhost:\d+\/dashboard$/)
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

  // Leave the app first: a late answer about the session would put the old cookie back
  await page.goto('about:blank')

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
