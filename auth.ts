import { jwtDecode } from 'jwt-decode'
import { NextAuthOptions } from 'next-auth'
import { JWT } from 'next-auth/jwt'
import CredentialsProvider from 'next-auth/providers/credentials'
import { z } from 'zod'

import type { AccessTokenData, UpdateAuthSession } from '@/entities/auth'
import { isExpiredToken } from '@/entities/auth/lib/utils'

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

const refreshJWTToken = async (token: JWT): Promise<JWT> => {
  try {
    // TODO: connect to API

    const { data } = await new Promise<{
      // eslint-disable-next-line @typescript-eslint/naming-convention
      data: { access_token: string; refresh_token: string }
    }>((resolve, reject) => {
      reject(new Error('Not implemented'))
      // resolve({ data: { access_token: 'new_access_token', refresh_token: 'new_refresh_token' } })
    })

    return {
      ...token,
      ...normalizeJwtToken(data.access_token, data.refresh_token),
    }
  } catch (error) {
    console.error(error)
    return {
      ...token,
      error: 'ExpiredAccessToken',
    }
  }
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
    jwt: ({ token, user, trigger, session }) => {
      let newToken = { ...token }

      // Executed when the update method is called
      if (trigger === 'update') {
        const newSession = session as UpdateAuthSession

        if (newSession.accessToken) {
          newToken = {
            ...newToken,
            ...normalizeJwtToken(newSession.accessToken, newSession.refreshToken),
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
        }
      }

      // Check if session token is expired
      if (newToken.accessTokenData) {
        const expirationTimestamp = newToken.accessTokenData.exp

        if (isExpiredToken(expirationTimestamp)) {
          if (newToken.refreshToken) {
            return refreshJWTToken(newToken)
          }

          return {
            ...token,
            error: 'ExpiredAccessToken',
          }
        }
      }

      return newToken
    },
    session: ({ session, token }) => {
      session.accessToken = token.accessToken
      session.accessTokenData = token.accessTokenData

      return session
    },
  },
} satisfies NextAuthOptions
