/**
 * Calls that NextAuth makes on the server. The shared `client` answers a 401 by signing
 * the person out, which is what NextAuth is deciding here.
 */
import { sessionClient } from '@/shared/services/api'

export type RenewResult =
  | { status: 'renewed'; accessToken: string; refreshToken: string }
  | { status: 'ended' }
  | { status: 'unavailable' }

export const renewSession = async (refreshToken: string): Promise<RenewResult> => {
  try {
    const { data, response } = await sessionClient.POST('/api/v1/auth/refresh', {
      body: { refreshToken },
    })

    if (data) return { status: 'renewed', ...data }

    // Only the API's refusal ends a session; a restart or a rate limit must not
    return { status: response.status === 401 ? 'ended' : 'unavailable' }
  } catch {
    return { status: 'unavailable' }
  }
}

export type GoogleSignInResult =
  | { status: 'signed-in'; accessToken: string; refreshToken: string }
  | { status: 'new'; ticket: string; email: string }
  | { status: 'refused' }
  | { status: 'unavailable' }

export const signInWithGoogle = async (idToken: string): Promise<GoogleSignInResult> => {
  try {
    const { data, response } = await sessionClient.POST('/api/v1/auth/google', {
      body: { idToken },
    })

    if (data?.tokens) return { status: 'signed-in', ...data.tokens }
    if (data?.signUp) return { status: 'new', ...data.signUp }

    return { status: response.status === 401 ? 'refused' : 'unavailable' }
  } catch {
    return { status: 'unavailable' }
  }
}

export const endSession = async (refreshToken: string): Promise<void> => {
  // The person is signed out of the web app either way; a session left open expires when idle
  const failed = () => console.error('Could not end the session on the server')

  try {
    const { response } = await sessionClient.POST('/api/v1/auth/sign-out', {
      body: { refreshToken },
    })

    if (!response.ok) failed()
  } catch {
    failed()
  }
}
