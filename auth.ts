import { jwtDecode } from 'jwt-decode'
import { NextAuthOptions, type User } from 'next-auth'
import { JWT } from 'next-auth/jwt'
import CredentialsProvider from 'next-auth/providers/credentials'
import GoogleProvider from 'next-auth/providers/google'
import { cookies } from 'next/headers'
import { z } from 'zod'

import {
  type AccessTokenData,
  endSession,
  GOOGLE_SIGN_UP_COOKIE,
  GOOGLE_SIGN_UP_SECONDS,
  isExpiredToken,
  renewSession,
  signInWithGoogle,
  type UpdateAuthSession,
} from '@/entities/auth'

import { env, googleKeys } from '@/shared/env'

/**
 * Type definitions for NextAuth.js
 */
declare module 'next-auth' {
  interface Session {
    accessToken: string
    accessTokenData: AccessTokenData
    error?: string
  }
  interface User {
    id?: string
    accessToken: string
    accessTokenData: AccessTokenData
    refreshToken?: string
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    accessToken: string
    accessTokenData: AccessTokenData
    refreshToken?: string
    error?: string
  }
}

/**
 * Utils for NextAuth.js
 */
const normalizeJwtToken = (token: string, refreshToken?: string) => {
  const tokenValues = jwtDecode<AccessTokenData>(token)

  return {
    accessToken: token,
    accessTokenData: tokenValues,
    ...(refreshToken ? { refreshToken } : {}),
  }
}

// Longer than the pause between the session polls, so the token is renewed before it expires
const RENEW_AHEAD_SECONDS = 5 * 60

const sessionOver = (token: JWT): JWT => ({ ...token, error: 'ExpiredAccessToken' })

const renewIfDue = async (token: JWT): Promise<JWT> => {
  const exp = token.accessTokenData?.exp

  if (!exp || token.error || !isExpiredToken(exp - RENEW_AHEAD_SECONDS)) return token

  if (!token.refreshToken) {
    return isExpiredToken(exp) ? sessionOver(token) : token
  }

  const result = await renewSession(token.refreshToken)

  if (result.status === 'renewed') {
    return { ...token, ...normalizeJwtToken(result.accessToken, result.refreshToken) }
  }

  // When the API cannot be reached the token stays as it is and the next poll tries again
  return result.status === 'ended' ? sessionOver(token) : token
}

/**
 * NextAuth has checked the answer of Google; the API decides what it means. Returns `true`
 * with the API's tokens put on `user`, or the address to go to without a session.
 */
const enterWithGoogle = async (user: User, idToken: string): Promise<true | string> => {
  const result = await signInWithGoogle(idToken)

  if (result.status === 'refused') return '/sign-in?error=GoogleFailed'
  if (result.status === 'unavailable') return '/sign-in?error=GoogleUnavailable'

  if (result.status === 'new') {
    // A cookie, so that only the browser that went to Google can finish: a ticket taken from
    // the address would let a link sign a person into someone else's account
    ;(await cookies()).set(
      GOOGLE_SIGN_UP_COOKIE,
      JSON.stringify({ ticket: result.ticket, email: result.email }),
      {
        path: '/',
        sameSite: 'lax',
        maxAge: GOOGLE_SIGN_UP_SECONDS,
        secure: env.APP_URL.startsWith('https://'),
      },
    )

    return '/sign-up/google'
  }

  const token = normalizeJwtToken(result.accessToken, result.refreshToken)
  Object.assign(user, token, { id: token.accessTokenData.id })

  return true
}

const google = googleKeys()

/**
 * Config for NextAuth.js
 */
export const authConfig = {
  // No fallback: without the variable a production build refuses to sign sessions
  secret: env.NEXTAUTH_SECRET,
  session: {
    strategy: 'jwt',
  },
  // Where NextAuth sends a person who cancelled at Google or whose answer did not check out
  pages: {
    signIn: '/sign-in',
    error: '/sign-in',
  },
  providers: [
    ...(google
      ? [
          GoogleProvider({
            ...google,
            wellKnown: `${env.GOOGLE_ISSUER}/.well-known/openid-configuration`,
          }),
        ]
      : []),
    CredentialsProvider({
      name: 'Credentials',
      type: 'credentials',
      credentials: {
        token: {},
        refreshToken: {},
      },
      authorize: (credentials) => {
        if (typeof credentials === 'undefined') {
          return null
        }

        const { error, data } = z
          .object({ token: z.string(), refreshToken: z.string().optional() })
          .safeParse(credentials)

        if (error) throw error

        const token = normalizeJwtToken(data.token, data.refreshToken)

        return {
          id: token.accessTokenData.id,
          ...token,
        }
      },
    }),
  ],
  callbacks: {
    signIn: ({ user, account }) => {
      if (account?.provider !== 'google') return true
      if (!account.id_token) return '/sign-in?error=GoogleFailed'

      return enterWithGoogle(user, account.id_token)
    },
    jwt: async ({ token, user, trigger, session }) => {
      let newToken = { ...token }

      // Executed when the update method is called
      if (trigger === 'update') {
        const newSession = session as UpdateAuthSession

        if (newSession.accessToken) {
          newToken = {
            ...newToken,
            ...normalizeJwtToken(newSession.accessToken, newSession.refreshToken),
            error: undefined,
          }
        }
      }

      // Executed when the signIn method is called and after the authorize callback returns successfully
      if (user) {
        newToken = {
          ...newToken,
          accessToken: user.accessToken,
          accessTokenData: user.accessTokenData,
          refreshToken: user.refreshToken,
          error: undefined,
        }
      }

      return renewIfDue(newToken)
    },
    session: ({ session, token }) => {
      session.accessToken = token.accessToken
      session.accessTokenData = token.accessTokenData
      session.error = token.error

      return session
    },
  },
  events: {
    // Runs on the server for every way of signing out
    signOut: async ({ token }) => {
      if (token?.refreshToken) {
        await endSession(token.refreshToken)
      }
    },
  },
} satisfies NextAuthOptions
