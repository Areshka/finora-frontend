import { beforeEach, describe, expect, it, vi } from 'vitest'

import { getFailureReason } from '../error/get-failure-reason'

import { ApiError } from './error'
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

describe('a refused request', () => {
  /** What the client throws for this response of the API. */
  const failed = async (status: number, body: string): Promise<unknown> => {
    const request = { headers: new Headers() }
    const response = new Response(body, { status })

    try {
      return await middleware.onResponse!({ request, response } as never)
    } catch (error) {
      return error
    }
  }

  it.each([404, 422, 429, 500])('keeps the status %i', async (status) => {
    const error = await failed(status, JSON.stringify({ error: 'Any text' }))

    expect(error).toBeInstanceOf(ApiError)
    expect(error).toMatchObject({ status, error: 'Any text', operations: undefined })
  })

  it('keeps the number of operations of a category', async () => {
    const error = await failed(409, JSON.stringify({ error: 'Any text', operations: 3 }))

    expect(error).toMatchObject({ status: 409, error: 'Any text', operations: 3 })
  })

  it('keeps the messages of the fields', async () => {
    const errors = { moveTo: ['Any text'] }

    expect(await failed(422, JSON.stringify({ errors }))).toMatchObject({
      status: 422,
      error: { errors },
    })
  })

  it('takes a response that is not JSON for a failure', async () => {
    const error = await failed(500, '<html></html>')

    expect(error).not.toBeInstanceOf(ApiError)
    expect(getFailureReason(error)).toBe('failure')
  })
})
