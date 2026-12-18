import { act, renderHook } from '@testing-library/react'
import { useSession } from 'next-auth/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { dropRouterCache } from '@/entities/auth'

import { useVerifyEmail } from './use-verify-email'

const push = vi.fn()

vi.mock('next-auth/react', () => ({ useSession: vi.fn() }))
vi.mock('next/navigation', () => ({ useRouter: () => ({ push }) }))
vi.mock('@/entities/auth', () => ({ dropRouterCache: vi.fn() }))

describe('confirming the email', () => {
  const update = vi.fn()

  beforeEach(() => {
    update.mockResolvedValue(null)
    vi.mocked(dropRouterCache).mockResolvedValue(undefined)
    vi.mocked(useSession).mockReturnValue({
      data: { accessToken: 'old' },
      update,
    } as unknown as ReturnType<typeof useSession>)
  })

  afterEach(() => vi.clearAllMocks())

  it('renews the session, drops the prefetched pages, then opens the success page', async () => {
    const { result } = renderHook(() => useVerifyEmail())

    await act(() => result.current.handleSuccess({ accessToken: 'new', refreshToken: 'renew' }))

    expect(update).toHaveBeenCalledWith({ accessToken: 'new', refreshToken: 'renew' })
    expect(push).toHaveBeenCalledWith('/sign-up/success')

    const order = [update, dropRouterCache, push].map(
      (fn) => vi.mocked(fn).mock.invocationCallOrder[0] ?? 0,
    )
    expect(order).toEqual([...order].sort((a, b) => a - b))
    expect(order.every(Boolean)).toBe(true)
  })
})
