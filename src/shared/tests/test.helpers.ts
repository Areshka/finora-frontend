import * as navigation from 'next/navigation'
import { vi } from 'vitest'

export const getError = async <TError>(call: () => unknown): Promise<TError> => {
  try {
    await call()

    throw new Error('no intended error')
  } catch (error: unknown) {
    return error as TError
  }
}

export const spyRouter = () => {
  const pushMock = vi.fn()
  const backMock = vi.fn()
  const refreshMock = vi.fn()
  const replaceMock = vi.fn()

  vi.spyOn(navigation, 'useRouter').mockImplementation(() => ({
    push: pushMock,
    replace: replaceMock,
    back: backMock,
    refresh: refreshMock,
    prefetch: vi.fn(),
    forward: vi.fn(),
    bfcacheId: '',
  }))

  return { pushMock, backMock, refreshMock, replaceMock }
}
