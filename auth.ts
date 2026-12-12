import { jwtDecode } from 'jwt-decode'
import { NextAuthOptions } from 'next-auth'
import { JWT } from 'next-auth/jwt'
import CredentialsProvider from 'next-auth/providers/credentials'
import { z } from 'zod'

import {
  type AccessTokenData,
  endSession,
  isExpiredToken,
  renewSession,
  type UpdateAuthSession,
} from '@/entities/auth'

import { env } from '@/shared/env'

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
 * Config for NextAuth.js
 */
export const authConfig = {
  // No fallback: without the variable a production build refuses to sign sessions
  secret: env.NEXTAUTH_SECRET,
  session: {
    strategy: 'jwt',
  },
  providers: [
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
