import { beforeEach, describe, expect, it, vi } from 'vitest'

import { middleware } from './middleware'

const { signOut } = vi.hoisted(() => ({ signOut: vi.fn() }))

vi.mock('next-auth/react', () => ({
  getSession: vi.fn(),
  signOut: (options: unknown) => signOut(options),
}))
vi.mock('next/navigation', () => ({ redirect: vi.fn() }))
vi.mock('@/shared/env', () => ({ env: { IS_BROWSER: true } }))

const inSeconds = (seconds: number) => Math.floor(Date.now() / 1000) + seconds

const tokenExpiring = (exp: number) =>
  `header.${Buffer.from(JSON.stringify({ exp })).toString('base64url')}.signature`

/** What the client does with the API's 401 to a request with this header. */
const refused = async (authorization?: string) => {
  const request = { headers: new Headers(authorization ? { Authorization: authorization } : {}) }
  const response = { ok: false, status: 401, json: async () => ({ error: 'Unauthorized' }) }

  await expect(middleware.onResponse!({ request, response } as never)).rejects.toThrow()
}

describe('401 from the API', () => {
  beforeEach(() => signOut.mockClear())

  it('ends the session for a call made with a current token', async () => {
    await refused(`Bearer ${tokenExpiring(inSeconds(600))}`)

    expect(signOut).toHaveBeenCalled()
  })

  it('keeps the session when the token had expired and could not be renewed', async () => {
    await refused(`Bearer ${tokenExpiring(inSeconds(-60))}`)

    expect(signOut).not.toHaveBeenCalled()
  })

  it('keeps the session for a call made without a token, such as a wrong password', async () => {
    await refused()

    expect(signOut).not.toHaveBeenCalled()
  })
})
